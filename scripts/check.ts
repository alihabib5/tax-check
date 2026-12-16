import assert from "node:assert/strict";
import { calcBonus, calcSavings, calcInvoice, calcRemittance, calcExpenseSaving, calcNonFilerLoss, calcRaiseWarning, calcSalarySlip, calcSalaryTrap, solveGross, calcSlabTax, emptyNonFilerInputs, quickCompare } from "../src/utils/fbrCalculator";
import { reconcileWealth } from "../src/utils/accountingEngine";
import { SALARIED_SLABS_2026 } from "../src/data/taxRules2026";
import { SAMPLES, restoreState, defaultState } from "../src/utils/appState";
import { encodeState, readShareHash } from "../src/utils/shareLink";
import { formatPKR } from "../src/utils/formatCurrency";

let n = 0;
const t = (name: string, fn: () => void) => { fn(); n++; console.log("ok  ", name); };

t("50k/mo -> 0 tax", () => assert.equal(calcSalaryTrap(50_000, 0).tax, 0));
t("100k/mo -> 6,000/yr, 500/mo", () => { const r = calcSalaryTrap(100_000, 0); assert.equal(r.tax, 6_000); assert.equal(r.monthlyTax, 500); });
t("200k/mo -> 156,000/yr, 13,000/mo", () => { const r = calcSalaryTrap(200_000, 0); assert.equal(r.tax, 156_000); assert.equal(r.monthlyTax, 13_000); });
t("exactly 75.0% share triggers trap", () => { const r = calcSalaryTrap(200_000, 800_000); assert.equal(r.salaryRatio, 0.75); assert.equal(r.trapTriggered, true); });
t("side income 1 under limit keeps salaried slabs", () => {
  const r = calcSalaryTrap(200_000, 799_999); assert.equal(r.trapTriggered, false);
  assert.equal(calcSalaryTrap(200_000, 0).maxSafeSideIncome, 799_999);
});
t("trap uses non-salaried slabs and costs extra", () => {
  const r = calcSalaryTrap(200_000, 800_000);
  assert.equal(r.tax, 650_000); // 3.2M exactly -> base of slab 5 non-salaried
  assert.ok(r.trapExtraTax > 0);
});
t("zero / negative / NaN inputs are safe", () => {
  assert.equal(calcSalaryTrap(0, 0).tax, 0);
  assert.equal(calcSalaryTrap(-5, NaN).tax, 0);
  assert.equal(calcSlabTax(Infinity, SALARIED_SLABS_2026).tax, 0);
});
t("slab boundaries are continuous", () => {
  assert.equal(calcSlabTax(1_200_000, SALARIED_SLABS_2026).tax, 6_000);
  assert.equal(calcSlabTax(2_200_000, SALARIED_SLABS_2026).tax, 116_000);
  assert.equal(calcSlabTax(7_000_000, SALARIED_SLABS_2026).tax, 1_424_000);
});
t("quick compare", () => assert.deepEqual(quickCompare([50_000, 100_000, 200_000]).map((r) => r.annualTax), [0, 6_000, 156_000]));
t("raise warning: kept = raise - extra tax", () => {
  const w = calcRaiseWarning(100_000, 50_000);
  assert.equal(w.extraMonthlyTax, 150_000 * 12 > 0 ? w.newMonthlyTax - w.currentMonthlyTax : 0);
  assert.equal(w.keptMonthly, 50_000 - w.extraMonthlyTax);
  assert.equal(w.slabChanged, true);
});
t("non-filer: 1M bank profit costs 200k extra", () => {
  const r = calcNonFilerLoss({ ...emptyNonFilerInputs, bankProfit: 1_000_000 });
  assert.equal(r.nonFilerTotal, 400_000); assert.equal(r.filerTotal, 200_000); assert.equal(r.filerSavings, 200_000);
});
t("electricity below Rs 25k/mo is untaxed; at 25k it is taxed", () => {
  assert.equal(calcNonFilerLoss({ ...emptyNonFilerInputs, monthlyElectricityBill: 24_999 }).nonFilerTotal, 0);
  assert.equal(calcNonFilerLoss({ ...emptyNonFilerInputs, monthlyElectricityBill: 25_000 }).nonFilerTotal, 22_500);
});
t("non-filer property purchase rate rises with value (10.5 / 14.5 / 18.5%)", () => {
  const rate = (v: number) => calcNonFilerLoss({ ...emptyNonFilerInputs, propertyPurchase: v }).items.find((i) => i.id === "propertyBuy")!.nonFilerRate;
  assert.equal(rate(50_000_000), 0.105); assert.equal(rate(50_000_001), 0.145); assert.equal(rate(100_000_001), 0.185);
});
t("top leaks sorted, max 3", () => {
  const r = calcNonFilerLoss({ cashWithdrawnOverLimit: 1_000_000, bankProfit: 500_000, dividends: 100_000, propertyPurchase: 10_000_000, propertySale: 0, monthlyElectricityBill: 30_000 });
  assert.equal(r.topLeaks.length, 3);
  assert.ok(r.topLeaks[0].extra >= r.topLeaks[1].extra && r.topLeaks[1].extra >= r.topLeaks[2].extra);
});
t("wealth delta = declared - (opening + inflows - expenses)", () => {
  const r = reconcileWealth({ openingNetWorth: 5_000_000, revenueInflows: 3_000_000, capitalInflows: 500_000, estimatedPersonalExpenses: 1_500_000, declaredClosingNetWorth: 7_000_000 });
  assert.equal(r.expectedClosingNetWorth, 7_000_000 ); assert.equal(r.unreconciledDelta, 0); assert.equal(r.status, "balanced");
  assert.equal(reconcileWealth({ openingNetWorth: 0, revenueInflows: 100, capitalInflows: 0, estimatedPersonalExpenses: 0, declaredClosingNetWorth: 150 }).unreconciledDelta, 50);
});
t("no salary: business slabs, no trap, no fake extra tax", () => {
  const r = calcSalaryTrap(0, 1_000_000);
  assert.equal(r.trapTriggered, false); assert.equal(r.businessSlabs, true); assert.equal(r.trapExtraTax, 0);
  assert.equal(r.tax, 60_000); // (1,000,000 - 600,000) x 15%
});
t("raise warning uses side income so it matches the main card", () => {
  const w = calcRaiseWarning(200_000, 50_000, 800_000);
  assert.equal(w.currentMonthlyTax, calcSalaryTrap(200_000, 800_000).monthlyTax);
  assert.equal(w.leavesTrap, true);
});
t("restoreState survives corrupt storage", () => {
  assert.equal(restoreState(null).tab, "salary");
  const r = restoreState({ tab: "irs", nonFiler: null, checked: "x", wealth: { openingNetWorth: -5, bankProfit: "z" }, monthlySalary: "9" });
  assert.equal(r.tab, "salary"); assert.deepEqual(r.checked, []); assert.equal(r.wealth.openingNetWorth, -5); assert.equal(r.monthlySalary, 0);
});
t("zakat lowers taxable income: 1.2M salary, 100k zakat saves Rs 1,000", () => {
  const r = calcSalaryTrap(100_000, 0, { zakat: 100_000, donations: 0, pension: 0 });
  assert.equal(r.taxableIncome, 1_100_000); assert.equal(r.tax, 5_000); assert.equal(r.adjustmentSaving, 1_000);
});
t("pension credit = average rate x contribution (under the 20% cap)", () => {
  const r = calcSalaryTrap(300_000, 0, { zakat: 0, donations: 0, pension: 200_000 }); // 3.6M, tax 416,000
  assert.equal(r.taxBeforeCredits, 416_000);
  assert.ok(Math.abs(r.pensionCredit - (416_000 / 3_600_000) * 200_000) < 0.01);
});
t("donation credit is capped at 30% of taxable income", () => {
  const r = calcSalaryTrap(300_000, 0, { zakat: 0, donations: 2_000_000, pension: 0 });
  assert.ok(Math.abs(r.donationCredit - 416_000 * 0.3) < 0.01);
});
t("pension credit is capped at 20% of taxable income", () => {
  const r = calcSalaryTrap(300_000, 0, { zakat: 0, donations: 0, pension: 5_000_000 });
  assert.ok(Math.abs(r.pensionCredit - 416_000 * 0.2) < 0.01);
});
t("zakat can pull a trapped profile back above 75%", () => {
  const trapped = calcSalaryTrap(200_000, 800_000);
  assert.equal(trapped.trapTriggered, true);
  const safe = calcSalaryTrap(200_000, 800_000, { zakat: 100_000, donations: 0, pension: 0 }); // taxable 3.1M, so 2.4M / 3.1M = 77.4%
  assert.equal(safe.trapTriggered, false);
  assert.ok(safe.maxSafeSideIncome >= 800_000);
});
t("gross-up: result reaches the target and one rupee less does not", () => {
  for (const [target, side] of [[100_000, 0], [212_500, 0], [75_000, 400_000], [500_000, 0]] as const) {
    const g = solveGross(target, side)!;
    assert.ok(calcSalaryTrap(g.grossMonthly, side).monthlyTakeHome >= target);
    assert.ok(g.grossMonthly === 0 || calcSalaryTrap(g.grossMonthly - 1, side).monthlyTakeHome < target);
  }
  assert.equal(solveGross(0), null);
});
t("gross-up respects deductions (needs a lower gross)", () => {
  assert.ok(solveGross(150_000, 0, { zakat: 0, donations: 0, pension: 120_000 })!.grossMonthly < solveGross(150_000, 0)!.grossMonthly);
});
t("bonus: kept + extra tax = bonus; Rs 500k on 200k/month stays in the 20% slab", () => {
  const b = calcBonus(200_000, 500_000);
  assert.ok(Math.abs(b.kept + b.extraTax - 500_000) < 0.01); assert.ok(Math.abs(b.extraTax - 100_000) < 0.01); // 2.4M -> 2.9M, both in the 20% slab: 500,000 x 20%
});
t("salary slip: 12 months, bonus month carries the bonus tax, totals add up", () => {
  const slip = calcSalarySlip(200_000, 500_000, 5);
  assert.equal(slip.rows.length, 12);
  assert.ok(slip.rows[5].tax > slip.rows[4].tax); assert.equal(slip.rows[11].cumulativeTax, slip.withheldTotal);
  assert.ok(Math.abs(slip.withheldTotal - calcSalaryTrap(200_000 + 500_000 / 12, 0).tax) < 0.01);
});
t("share link round-trips every sample and rejects junk", () => {
  for (const { state } of Object.values(SAMPLES)) assert.deepEqual(readShareHash(encodeState(state)), state);
  assert.deepEqual(readShareHash(encodeState(defaultState)), defaultState);
  assert.equal(readShareHash("#s=%%%not-base64"), null); assert.equal(readShareHash("#other"), null);
  assert.ok(encodeState(SAMPLES.sideIncome.state).length < 1200);
});
t("savings: Rs 1m at 10% gives Rs 100k profit; bank 20/40%, certificates 15/30%", () => {
  assert.equal(calcSavings(1_000_000, 10, "bank", true).tax, 20_000); assert.equal(calcSavings(1_000_000, 10, "bank", false).tax, 40_000);
  assert.equal(calcSavings(1_000_000, 10, "certificates", true).tax, 15_000); assert.equal(calcSavings(1_000_000, 10, "certificates", false).afterTax, 70_000);
  assert.equal(calcSavings(60_000_000, 10, "bank", true).overLimit, true); assert.equal(calcSavings(1_000_000, 10, "bank", true).overLimit, false);
});
t("invoice: IT 4%, professional 15%, non-filer double, nothing under Rs 30,000 a year", () => {
  assert.equal(calcInvoice(100_000, "it", true).withheld, 4_000); assert.equal(calcInvoice(100_000, "it", false).withheld, 8_000);
  assert.equal(calcInvoice(100_000, "professional", true).received, 85_000); assert.ok(Math.abs(calcInvoice(100_000, "other", false).withheld - 28_000) < 0.01);
  assert.equal(calcInvoice(20_000, "it", true).withheld, 0); assert.equal(calcInvoice(20_000, "it", true, 15_000).withheld, 800);
});
t("remittance: first Rs 5m needs only the bank certificate", () => {
  assert.deepEqual(calcRemittance(7_000_000), { exempt: 5_000_000, needsProof: 2_000_000 }); assert.deepEqual(calcRemittance(-5), { exempt: 0, needsProof: 0 });
});
t("expenses: tax saved equals the difference, zero with no expenses, never negative income", () => {
  const e = calcExpenseSaving(0, 3_600_000, 600_000);
  assert.equal(e.netIncome, 3_000_000); assert.ok(e.taxSaved > 0);
  assert.ok(Math.abs(e.taxSaved - (calcSalaryTrap(0, 3_600_000).tax - calcSalaryTrap(0, 3_000_000).tax)) < 0.01);
  assert.equal(calcExpenseSaving(0, 3_600_000, 0).taxSaved, 0); assert.equal(calcExpenseSaving(0, 100_000, 900_000).netIncome, 0);
});
t("PKR format", () => assert.equal(formatPKR(1234567.4), "Rs 1,234,567"));
console.log(`\n${n} checks passed`);
