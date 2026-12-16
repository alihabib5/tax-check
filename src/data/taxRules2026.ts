// Single source of truth for rates. Pakistan Finance Act 2026 (TY 2026-27).
// Verified 2026-12-16 against the official texts: Finance Act 2026 (Gazette Extra 26 Jun 2026) and the
// Income Tax Ordinance 2001 amended up to 30 Jun 2026 (both from download1.fbr.gov.pk).
// - Salaried slabs: First Schedule Part I Div I cl.(2) as substituted by FA 2026. No 9% surcharge (s.4AB proviso).
// - Non-salaried slabs: Div I cl.(1) table. 75% rule: salary must EXCEED 75% of taxable income (exactly 75% = non-salaried table).
// - Non-filer = "not on the Active Taxpayers List"; Tenth Schedule r.1 doubles withholding rates (dividend 15->30, bank profit 20->40).
// - Cash: s.231AB, 0.8% on non-ATL persons, withdrawals over Rs 50,000/day in aggregate.
// - Property: 236C filer 2.75% / non-filer 11.5%; 236K filer 1.25% / non-filer 10.5% (<=50M), 14.5% (50-100M), 18.5% (>100M) of whole FMV.
// - Electricity (s.235): domestic bill Rs 25,000 or more, 7.5%; filers on the ATL are exempt. Tenth Schedule r.10(i) excludes s.235, so no doubling.
// - Zakat: s.60 deductible allowance (taken off income before tax; not refundable or carried forward).
// - Donations: s.61 tax credit = (tax / taxable income) x lesser of the donation or 30% of taxable income (15% if given to an associate, not modelled). Cash counts only if paid by crossed cheque.
// - Pension: s.63 tax credit, same formula, lesser of the contribution or 20% of taxable income (Voluntary Pension System; the age top-ups expired 30 Jun 2019).
// - Teacher/researcher 25% rebate: Second Schedule Part III cl.(3A) "shall cease to have effect after tax year 2025"; the Finance Act 2026 does not extend it, so it is NOT applied.
// - Return due date: s.118(2)(b), 30 September after the tax year ends. Tax year 2027 (1 Jul 2026 - 30 Jun 2027) is due 30 Sep 2027.
// - Late-Filer category: Tenth Schedule rule 1A was omitted by FA 2026, so only Filer / Non-Filer exist.

// Round 5 (verified 2026-12-16, same sources):
// - Profit on savings: s.7B final tax on individuals, First Schedule Part I Div IIIA (FA 2025): 20% on bank deposits, 15% on other profit
//   on debt (National Savings certificates, Behbood and similar). It does not apply to profit above Rs 5 million (s.7B(3)(b)), which is taxed on the slabs.
//   Non-filers: Tenth Schedule r.1 adds 100% to every withholding rate, so 40% and 30% (the old 35% non-filer row was omitted by FA 2025).
// - Services withholding: s.153(1)(b) + First Schedule Part III Div III cl.(2) as amended by FA 2026: 4% IT and IT-enabled services,
//   7% for the listed services (transport, courier, engineering, advertising other than media, training and so on), 15% independent professionals
//   (doctors, lawyers, architects, accountants, software engineers or developers working independently), 14% any other service. Non-filers pay double (r.1).
//   The tax is MINIMUM tax (s.153(6) proviso), so it is credited against the real bill. Nothing is deducted if payments are under Rs 30,000 a year (s.153(1)(b)).
//   Payers who must deduct: government, companies, AOPs, non-profits, and individuals with turnover of Rs 50 million or more (s.153(9)).
//   Export proceeds fall under s.154A and are not modelled.
// - Foreign remittance: s.111(4), up to Rs 5 million a tax year sent through banks, exchange companies or money transfer operators, encashed into rupees by a
//   scheduled bank with a bank certificate, is not treated as unexplained income. Above that, the extra needs proof of source.
// - Provincial sales tax on services: NOT in the Ordinance or the Act. The rates below come from secondary sources (KPMG, EY, tax guides, June to August 2026);
//   Balochistan's 2026-27 rate and every registration threshold could not be confirmed, so the app shows neither.

export interface TaxSlab {
  min: number;
  max: number | null;
  baseTax: number;
  rate: number;
}

export const FBR_SOURCE_URL = "https://www.fbr.gov.pk"; // shortcut: base site only, replace per-rate with exact FBR deep links when verified
export const RATES_LAST_VERIFIED = "16 Dec 2026 against the Finance Act 2026 and the Income Tax Ordinance (amended to 30 Jun 2026)";
export const RATES_LABEL = "Finance Act 2026 (TY 2026–27)";

export const SALARIED_SLABS_2026: TaxSlab[] = [
  { min: 0, max: 600_000, baseTax: 0, rate: 0 },
  { min: 600_000, max: 1_200_000, baseTax: 0, rate: 0.01 },
  { min: 1_200_000, max: 2_200_000, baseTax: 6_000, rate: 0.11 },
  { min: 2_200_000, max: 3_200_000, baseTax: 116_000, rate: 0.2 },
  { min: 3_200_000, max: 4_100_000, baseTax: 316_000, rate: 0.25 },
  { min: 4_100_000, max: 5_600_000, baseTax: 541_000, rate: 0.29 },
  { min: 5_600_000, max: 7_000_000, baseTax: 976_000, rate: 0.32 },
  { min: 7_000_000, max: null, baseTax: 1_424_000, rate: 0.35 },
];

export const NON_SALARIED_SLABS_2026: TaxSlab[] = [
  { min: 0, max: 600_000, baseTax: 0, rate: 0 },
  { min: 600_000, max: 1_200_000, baseTax: 0, rate: 0.15 },
  { min: 1_200_000, max: 1_600_000, baseTax: 90_000, rate: 0.2 },
  { min: 1_600_000, max: 3_200_000, baseTax: 170_000, rate: 0.3 },
  { min: 3_200_000, max: 5_600_000, baseTax: 650_000, rate: 0.4 },
  { min: 5_600_000, max: null, baseTax: 1_610_000, rate: 0.45 },
];

export const SALARY_SHARE_THRESHOLD = 0.75;

export const ADJUSTMENT_RULES_2026 = {
  donationCapShare: 0.3, // s.61(2) component C(b)(i)
  pensionCapShare: 0.2, // s.63(2) component C(ii)
  teacherRebateEndedAfterTaxYear: 2025, // Second Schedule Part III cl.(3A)
};

export const FILING_2026 = {
  taxYear: 2027,
  periodLabel: "1 Jul 2026 to 30 Jun 2027",
  dueDate: "2027-09-30", // s.118(2)(b); FBR may extend, so users are told to check
  dueLabel: "30 September 2027",
  irisUrl: "https://iris.fbr.gov.pk",
};

export const SAVINGS_2026 = {
  bank: { filer: 0.2, nonFiler: 0.4 },
  certificates: { filer: 0.15, nonFiler: 0.3 },
  finalTaxLimit: 5_000_000, // s.7B(3)(b): profit above this is taxed on the slabs instead
};

export type ServiceKind = "it" | "listed" | "professional" | "other";
export const SERVICE_WITHHOLDING_2026: Record<ServiceKind, { label: string; filer: number }> = {
  it: { label: "IT and IT-enabled services", filer: 0.04 },
  listed: { label: "Transport, courier, engineering, training, telecom and other listed services", filer: 0.07 },
  professional: { label: "Independent professional (doctor, lawyer, architect, accountant, software developer)", filer: 0.15 },
  other: { label: "Any other service", filer: 0.14 },
};
export const SERVICE_MIN_PAYMENT = 30_000; // s.153(1)(b): no deduction below this in a financial year
export const NON_FILER_MULTIPLIER = 2; // Tenth Schedule r.1: rate increased by 100%

export const REMITTANCE_LIMIT_2026 = 5_000_000; // s.111(4)

// Standard (general) rate of provincial sales tax on services, checked 17 Dec 2026:
// - Punjab 16%: KPMG "A Brief of Provincial Tax Laws 2026" (Punjab Finance Act 2026): "the standard tax rate of 16% will continue".
// - Sindh 15%: same brief (Sindh Finance Act 2026): removed some 8% concessions so "Sindh sales tax @ 15%" applies.
// - KP 15%: KP Sales Tax on Services Act 2022, s.9(1) proviso (kpra.gov.pk copy, updated 2024); the 2026 brief reports no change to it.
// - Balochistan 15%: Second Schedule Part B of the 2015 Act (telecom 19.5%); the 2026 brief lists only reduced-rate changes (food services 4%, and so on).
// - Islamabad 15%: ICT (Tax on Services) Ordinance via secondary sources (PwC, press); the Finance Act 2026 text does not amend that Ordinance.
// Reduced rates for specific services (IT, accountants, restaurants and more) and registration limits are NOT modelled.
// shortcut: Balochistan and Islamabad rest on older or secondary text; confirm with BRA and FBR notices before relying on them.
export const SERVICES_SALES_TAX_2026: { id: string; label: string; rate: number | null; authority: string; source: string }[] = [
  { id: "punjab", label: "Punjab", rate: 0.16, authority: "Punjab Revenue Authority", source: "Checked against a KPMG summary of the Punjab Finance Act 2026, which says the 16% standard rate continues." },
  { id: "sindh", label: "Sindh", rate: 0.15, authority: "Sindh Revenue Board", source: "Checked against a KPMG summary of the Sindh Finance Act 2026, which applies the 15% standard rate." },
  { id: "kp", label: "Khyber Pakhtunkhwa", rate: 0.15, authority: "KP Revenue Authority", source: "From section 9 of the KP Sales Tax on Services Act (updated 2024). The 2026 summary reports no change." },
  { id: "balochistan", label: "Balochistan", rate: 0.15, authority: "Balochistan Revenue Authority", source: "From the Act's own schedule (2015 text). The 2026 summary reports no change to the general rate, but we could not see a current copy of the Act." },
  { id: "ict", label: "Islamabad", rate: 0.15, authority: "FBR (Islamabad Capital Territory)", source: "From press and tax-guide reports of the Islamabad services law. The Finance Act 2026 does not change it, but we did not read the law itself." },
];

/** Set to an address you read to show the "Was this accurate?" link in the footer; empty hides it. */
export const FEEDBACK_EMAIL = ""; // shortcut: empty until the team picks an inbox, set before launch

export interface Benchmark {
  id: "cash" | "bank" | "dividend" | "propertyBuy" | "propertySell" | "electricity";
  label: string;
  filerRate: number;
  nonFilerRate: number;
  threshold?: number;
  nonFilerBands?: { upTo: number | null; rate: number }[]; // rate by value of the whole transaction
  sourceUrl: string;
}

export const NON_FILER_BENCHMARKS_2026: Benchmark[] = [
  { id: "cash", label: "Cash withdrawals over Rs 50,000/day", filerRate: 0, nonFilerRate: 0.008, threshold: 50_000, sourceUrl: FBR_SOURCE_URL },
  { id: "bank", label: "Bank profit", filerRate: 0.2, nonFilerRate: 0.4, sourceUrl: FBR_SOURCE_URL },
  { id: "dividend", label: "Dividends", filerRate: 0.15, nonFilerRate: 0.3, sourceUrl: FBR_SOURCE_URL },
  { id: "propertyBuy", label: "Property purchase", filerRate: 0.0125, nonFilerRate: 0.105, nonFilerBands: [{ upTo: 50_000_000, rate: 0.105 }, { upTo: 100_000_000, rate: 0.145 }, { upTo: null, rate: 0.185 }], sourceUrl: FBR_SOURCE_URL },
  { id: "propertySell", label: "Property sale", filerRate: 0.0275, nonFilerRate: 0.115, sourceUrl: FBR_SOURCE_URL },
  { id: "electricity", label: "Electricity bill of Rs 25,000/month or more", filerRate: 0, nonFilerRate: 0.075, threshold: 25_000, sourceUrl: FBR_SOURCE_URL },
];

export const DISCLAIMER =
  "Educational & estimation tool based on Pakistan Finance Act 2026 (TY 2026–27) FBR/IRIS rules; not formal tax, legal, or accounting advice.";
