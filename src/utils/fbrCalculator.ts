import {
  ADJUSTMENT_RULES_2026,
  NON_FILER_BENCHMARKS_2026,
  NON_FILER_MULTIPLIER,
  NON_SALARIED_SLABS_2026,
  REMITTANCE_LIMIT_2026,
  SALARIED_SLABS_2026,
  SAVINGS_2026,
  SERVICE_MIN_PAYMENT,
  SERVICE_WITHHOLDING_2026,
  type ServiceKind,
  SALARY_SHARE_THRESHOLD,
  type Benchmark,
  type TaxSlab,
} from "@/data/taxRules2026";

/** Clamp negative / non-finite input to 0 before any math. */
export const num = (v: number): number => (Number.isFinite(v) && v > 0 ? v : 0);

export interface SlabRow {
  from: number;
  to: number;
  rate: number;
  taxInSlab: number;
}

export interface SlabResult {
  tax: number;
  rows: SlabRow[];
}

/** Progressive tax. Rows list the slabs the income actually reaches. */
export function calcSlabTax(income: number, slabs: TaxSlab[]): SlabResult {
  const amount = num(income);
  const slab = [...slabs].reverse().find((s) => amount > s.min);
  if (!slab) return { tax: 0, rows: [] };
  const tax = slab.baseTax + (amount - slab.min) * slab.rate;
  const rows: SlabRow[] = slabs
    .filter((s) => amount > s.min)
    .map((s) => {
      const to = s.max === null ? amount : Math.min(amount, s.max);
      return { from: s.min, to, rate: s.rate, taxInSlab: (to - s.min) * s.rate };
    });
  return { tax, rows };
}

/** Yearly amounts the person paid. Zakat is an allowance; donations and pension are tax credits. */
export interface Adjustments {
  zakat: number;
  donations: number;
  pension: number;
}
export const noAdjustments: Adjustments = { zakat: 0, donations: 0, pension: 0 };

interface TaxOutcome {
  before: SlabResult;
  donationCredit: number;
  pensionCredit: number;
  tax: number;
}

/** Slab tax on taxable income, then the s.61 and s.63 credits: (tax / taxable income) x capped amount. */
function taxOn(taxable: number, slabs: TaxSlab[], adj: Adjustments): TaxOutcome {
  const before = calcSlabTax(taxable, slabs);
  const avgRate = taxable > 0 ? before.tax / taxable : 0;
  // shortcut: donations assumed to non-associates (30% cap); the 15% associate cap is not modelled
  const donationCredit = avgRate * Math.min(num(adj.donations), ADJUSTMENT_RULES_2026.donationCapShare * taxable);
  const pensionCredit = avgRate * Math.min(num(adj.pension), ADJUSTMENT_RULES_2026.pensionCapShare * taxable);
  return { before, donationCredit, pensionCredit, tax: Math.max(0, before.tax - donationCredit - pensionCredit) };
}

export interface SalaryTrapResult {
  annualSalary: number;
  annualSideIncome: number;
  totalIncome: number;
  taxableIncome: number; // total income less the zakat allowance
  salaryRatio: number; // salary as a share of taxable income, capped at 1
  trapTriggered: boolean;
  businessSlabs: boolean; // true when the non-salaried table was used (trap, or no salary at all)
  zakatAllowance: number;
  donationCredit: number;
  pensionCredit: number;
  taxBeforeCredits: number;
  adjustmentSaving: number; // tax saved by zakat, donations and pension together
  tax: number;
  monthlyTax: number;
  annualTakeHome: number;
  monthlyTakeHome: number;
  taxIfSalaried: number;
  trapExtraTax: number;
  maxSafeSideIncome: number;
  rows: SlabRow[];
}

export function calcSalaryTrap(monthlySalary: number, annualSideIncome: number, adj: Adjustments = noAdjustments): SalaryTrapResult {
  const annualSalary = num(monthlySalary) * 12;
  const side = num(annualSideIncome);
  const totalIncome = annualSalary + side;
  const empty: SalaryTrapResult = {
    annualSalary, annualSideIncome: side, totalIncome, taxableIncome: 0, salaryRatio: 0, trapTriggered: false, businessSlabs: false,
    zakatAllowance: 0, donationCredit: 0, pensionCredit: 0, taxBeforeCredits: 0, adjustmentSaving: 0,
    tax: 0, monthlyTax: 0, annualTakeHome: 0, monthlyTakeHome: 0, taxIfSalaried: 0,
    trapExtraTax: 0, maxSafeSideIncome: 0, rows: [],
  };
  if (totalIncome === 0) return empty;

  const zakatAllowance = Math.min(num(adj.zakat), totalIncome);
  const taxableIncome = totalIncome - zakatAllowance;
  // The rule compares salary with taxable income (verified against the Ordinance).
  const ratio = taxableIncome > 0 ? annualSalary / taxableIncome : 1;
  // The trap only exists for someone who has a salary; with no salary all income is business income.
  const trapTriggered = annualSalary > 0 && side > 0 && taxableIncome > 0 && ratio <= SALARY_SHARE_THRESHOLD;
  const businessSlabs = trapTriggered || annualSalary === 0;
  const salaried = taxOn(taxableIncome, SALARIED_SLABS_2026, adj);
  const result = businessSlabs ? taxOn(taxableIncome, NON_SALARIED_SLABS_2026, adj) : salaried;
  const hasAdj = zakatAllowance + num(adj.donations) + num(adj.pension) > 0;
  const taxWithoutAdj = hasAdj ? calcSalaryTrap(monthlySalary, annualSideIncome).tax : result.tax;
  const annualTakeHome = totalIncome - result.tax; // zakat is a payment you make, not tax, so it is not subtracted here
  return {
    annualSalary,
    annualSideIncome: side,
    totalIncome,
    taxableIncome,
    salaryRatio: Math.min(1, ratio),
    trapTriggered,
    businessSlabs,
    zakatAllowance,
    donationCredit: result.donationCredit,
    pensionCredit: result.pensionCredit,
    taxBeforeCredits: result.before.tax,
    adjustmentSaving: Math.max(0, taxWithoutAdj - result.tax),
    tax: result.tax,
    monthlyTax: result.tax / 12,
    annualTakeHome,
    monthlyTakeHome: annualTakeHome / 12,
    taxIfSalaried: salaried.tax,
    trapExtraTax: trapTriggered ? result.tax - salaried.tax : 0,
    // ratio > 0.75 <=> side < salary/3 + zakat; stay 1 rupee under
    maxSafeSideIncome: Math.max(0, Math.floor(annualSalary / 3 + zakatAllowance) - 1),
    rows: result.before.rows,
  };
}

export interface QuickCompareRow {
  monthlySalary: number;
  annualTax: number;
  monthlyTax: number;
  monthlyTakeHome: number;
}

export function quickCompare(salaries: number[]): QuickCompareRow[] {
  return salaries.map((m) => {
    const r = calcSalaryTrap(m, 0);
    return { monthlySalary: m, annualTax: r.tax, monthlyTax: r.monthlyTax, monthlyTakeHome: r.monthlyTakeHome };
  });
}

export interface RaiseWarning {
  currentMonthlyTax: number;
  newMonthlyTax: number;
  extraMonthlyTax: number;
  keptMonthly: number;
  slabChanged: boolean;
  leavesTrap: boolean; // the raise lifts salary back above 75% of income
  newMarginalRate: number;
}

/** Uses the same side income and deductions as the main calculator so both cards agree. */
export function calcRaiseWarning(monthlySalary: number, monthlyRaise: number, annualSideIncome = 0, adj: Adjustments = noAdjustments): RaiseWarning {
  const cur = calcSalaryTrap(monthlySalary, annualSideIncome, adj);
  const next = calcSalaryTrap(num(monthlySalary) + num(monthlyRaise), annualSideIncome, adj);
  const marginal = (rows: SlabRow[]) => (rows.length ? rows[rows.length - 1].rate : 0);
  const extra = next.monthlyTax - cur.monthlyTax;
  return {
    currentMonthlyTax: cur.monthlyTax,
    newMonthlyTax: next.monthlyTax,
    extraMonthlyTax: extra,
    keptMonthly: num(monthlyRaise) - extra,
    slabChanged: marginal(cur.rows) !== marginal(next.rows),
    leavesTrap: cur.trapTriggered && !next.trapTriggered,
    newMarginalRate: marginal(next.rows),
  };
}

export interface BonusResult {
  bonus: number;
  extraTax: number;
  kept: number;
  effectiveRate: number;
  leavesTrap: boolean;
}

/** A bonus is salary: it is added to the year's salary and the extra tax is the difference. */
export function calcBonus(monthlySalary: number, bonus: number, annualSideIncome = 0, adj: Adjustments = noAdjustments): BonusResult {
  const b = num(bonus);
  const cur = calcSalaryTrap(monthlySalary, annualSideIncome, adj);
  const next = calcSalaryTrap(num(monthlySalary) + b / 12, annualSideIncome, adj);
  const extraTax = next.tax - cur.tax;
  return { bonus: b, extraTax, kept: b - extraTax, effectiveRate: b > 0 ? extraTax / b : 0, leavesTrap: cur.trapTriggered && !next.trapTriggered };
}

export const FISCAL_MONTHS = ["Jul", "Aug", "Sep", "Oct", "Nov", "Dec", "Jan", "Feb", "Mar", "Apr", "May", "Jun"];

export interface SlipRow {
  month: string;
  gross: number;
  tax: number;
  takeHome: number;
  cumulativeTax: number;
}

export interface SalarySlip {
  rows: SlipRow[];
  withheldTotal: number;
  settledAtFiling: number; // extra tax from side income, paid when you file
}

/** What the employer withholds month by month (tax spread evenly; a bonus adds its extra tax in its own month). */
// shortcut: even spreading, no mid-year raises or arrears; upgrade if payslip-exact withholding is needed
export function calcSalarySlip(monthlySalary: number, bonus: number, bonusMonth: number, annualSideIncome = 0, adj: Adjustments = noAdjustments): SalarySlip {
  const salary = num(monthlySalary);
  const base = calcSalaryTrap(salary, 0, adj);
  const bonusExtra = calcBonus(salary, bonus, 0, adj);
  let cumulativeTax = 0;
  const rows = FISCAL_MONTHS.map((month, i) => {
    const hasBonus = i === bonusMonth && bonusExtra.bonus > 0;
    const gross = salary + (hasBonus ? bonusExtra.bonus : 0);
    const tax = base.monthlyTax + (hasBonus ? bonusExtra.extraTax : 0);
    cumulativeTax += tax;
    return { month, gross, tax, takeHome: gross - tax, cumulativeTax };
  });
  const withheldTotal = cumulativeTax;
  const full = calcSalaryTrap(salary + bonusExtra.bonus / 12, annualSideIncome, adj);
  return { rows, withheldTotal, settledAtFiling: Math.max(0, full.tax - withheldTotal) };
}

export interface GrossUpResult {
  grossMonthly: number;
  monthlyTax: number;
  monthlyTakeHome: number;
  trapped: boolean;
  coveredBySideIncome: boolean;
}

/**
 * Reverse calculator: the smallest whole-rupee monthly gross salary whose take-home reaches the target.
 * Take-home never falls as salary rises (marginal rates are below 100% and leaving the 75% trap only lowers tax),
 * so bisection is exact.
 */
export function solveGross(targetMonthlyTakeHome: number, annualSideIncome = 0, adj: Adjustments = noAdjustments): GrossUpResult | null {
  const target = num(targetMonthlyTakeHome);
  if (target === 0) return null;
  const at = (g: number) => calcSalaryTrap(g, annualSideIncome, adj);
  if (at(0).monthlyTakeHome >= target) {
    const r = at(0);
    return { grossMonthly: 0, monthlyTax: r.monthlyTax, monthlyTakeHome: r.monthlyTakeHome, trapped: false, coveredBySideIncome: true };
  }
  let lo = 0;
  let hi = Math.max(target * 2, 1);
  while (at(hi).monthlyTakeHome < target) hi *= 2; // top marginal rate is 45%, so this ends within a few doublings
  for (let i = 0; i < 80; i++) {
    const mid = (lo + hi) / 2;
    if (at(mid).monthlyTakeHome >= target) hi = mid;
    else lo = mid;
  }
  const grossMonthly = Math.ceil(hi);
  const r = at(grossMonthly);
  return { grossMonthly, monthlyTax: r.monthlyTax, monthlyTakeHome: r.monthlyTakeHome, trapped: r.trapTriggered, coveredBySideIncome: false };
}

export interface NonFilerInputs {
  cashWithdrawnOverLimit: number; // yearly total of withdrawals made on days above Rs 50,000
  bankProfit: number;
  dividends: number;
  propertyPurchase: number;
  propertySale: number;
  monthlyElectricityBill: number;
}

export interface LossItem {
  id: Benchmark["id"];
  label: string;
  base: number;
  filerTax: number;
  nonFilerTax: number;
  filerRate: number;
  nonFilerRate: number;
  extra: number;
  sourceUrl: string;
}

export interface NonFilerResult {
  items: LossItem[];
  filerTotal: number;
  nonFilerTotal: number;
  filerSavings: number;
  topLeaks: LossItem[];
}

export const emptyNonFilerInputs: NonFilerInputs = {
  cashWithdrawnOverLimit: 0, bankProfit: 0, dividends: 0, propertyPurchase: 0, propertySale: 0, monthlyElectricityBill: 0,
};

export function calcNonFilerLoss(input: NonFilerInputs): NonFilerResult {
  const bases: Record<Benchmark["id"], number> = {
    cash: num(input.cashWithdrawnOverLimit),
    bank: num(input.bankProfit),
    dividend: num(input.dividends),
    propertyBuy: num(input.propertyPurchase),
    propertySell: num(input.propertySale),
    // shortcut: bill tax applies only at Rs 25,000+/month and is taken on the full bill, upgrade for tariff tiers
    electricity: num(input.monthlyElectricityBill) >= 25_000 ? num(input.monthlyElectricityBill) * 12 : 0,
  };
  const items: LossItem[] = NON_FILER_BENCHMARKS_2026.map((b) => {
    const base = bases[b.id];
    const nonFilerRate = b.nonFilerBands ? (b.nonFilerBands.find((x) => x.upTo === null || base <= x.upTo) ?? b.nonFilerBands[0]).rate : b.nonFilerRate;
    const filerTax = base * b.filerRate;
    const nonFilerTax = base * nonFilerRate;
    return { id: b.id, label: b.label, base, filerTax, nonFilerTax, filerRate: b.filerRate, nonFilerRate, extra: nonFilerTax - filerTax, sourceUrl: b.sourceUrl };
  });
  const filerTotal = items.reduce((s, i) => s + i.filerTax, 0);
  const nonFilerTotal = items.reduce((s, i) => s + i.nonFilerTax, 0);
  return {
    items,
    filerTotal,
    nonFilerTotal,
    filerSavings: nonFilerTotal - filerTotal,
    topLeaks: [...items].filter((i) => i.extra > 0).sort((a, b) => b.extra - a.extra).slice(0, 3),
  };
}

// ---- Round 5 tools: savings, invoices, remittance, expenses (rates in taxRules2026.ts) ----

export type SavingsKind = "bank" | "certificates";
export interface SavingsResult { profit: number; rate: number; tax: number; afterTax: number; overLimit: boolean }

/** Yearly profit after the final tax. Above the Rs 5m limit the tax is not final, so we flag it rather than guess the slab tax. */
export function calcSavings(deposit: number, annualRatePct: number, kind: SavingsKind, filer: boolean): SavingsResult {
  const profit = num(deposit) * (num(annualRatePct) / 100);
  const r = SAVINGS_2026[kind];
  const rate = filer ? r.filer : r.nonFiler;
  const tax = profit * rate;
  return { profit, rate, tax, afterTax: profit - tax, overLimit: profit > SAVINGS_2026.finalTaxLimit };
}

export interface InvoiceResult { rate: number; withheld: number; received: number; belowLimit: boolean }

/** Tax a client withholds from a service invoice. Minimum tax: credited against your yearly bill, not extra. */
export function calcInvoice(invoice: number, kind: ServiceKind, filer: boolean, paidThisYear = 0): InvoiceResult {
  const amount = num(invoice);
  const rate = SERVICE_WITHHOLDING_2026[kind].filer * (filer ? 1 : NON_FILER_MULTIPLIER);
  const belowLimit = num(paidThisYear) + amount < SERVICE_MIN_PAYMENT; // s.153(1)(b): no deduction under Rs 30,000 a year in total
  const withheld = belowLimit ? 0 : amount * rate;
  return { rate, withheld, received: amount - withheld, belowLimit };
}

export interface RemittanceResult { exempt: number; needsProof: number }

/** Remitted money up to the s.111(4) limit needs only the bank certificate; the rest needs proof of where it came from. */
export function calcRemittance(received: number): RemittanceResult {
  const r = num(received);
  return { exempt: Math.min(r, REMITTANCE_LIMIT_2026), needsProof: Math.max(0, r - REMITTANCE_LIMIT_2026) };
}

export interface ExpenseResult { netIncome: number; taxSaved: number; taxAfter: number }

/** What business expenses save, using the same engine as the Salary tab so the 75% rule still applies. */
export function calcExpenseSaving(monthlySalary: number, annualSide: number, expenses: number, adj: Adjustments = noAdjustments): ExpenseResult {
  const netIncome = Math.max(0, num(annualSide) - num(expenses));
  const before = calcSalaryTrap(monthlySalary, num(annualSide), adj).tax;
  const taxAfter = calcSalaryTrap(monthlySalary, netIncome, adj).tax;
  return { netIncome, taxSaved: before - taxAfter, taxAfter };
}
