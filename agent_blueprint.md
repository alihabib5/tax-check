# AGENT_BLUEPRINT.md — TaxCheck PK (Team A²)

Tax, accounting and verification playbook. Mission, workflow and file structure live in CLAUDE.md.

## 1. Accounting & FBR/IRIS Playbook Rules

### A. Accounting & IRIS Reconciliation (`src/utils/accountingEngine.ts`)
- **Revenue vs. Capital Separation:** Keep recurring income (salary, freelance/business receipts, bank profit, dividends) distinct from capital movements (property/vehicle purchases or disposals, asset/liability balances).
- **Tax Payable vs. Credits vs. Compliance Charges:** Separate slab tax liability from advance/withholding tax credits and compliance charges (such as ATL restoration surcharges under Section 182A). Surcharges (182A, 4AB) are shown as informational notes only, not computed (see system_design.md).
- **IRIS Wealth Statement Reconciliation:** Compute `expectedClosingNetWorth = openingNetWorth + netInflows - estimatedPersonalExpenses` and compare against `declaredClosingNetWorth` (`unreconciledDelta = declaredClosingNetWorth - expectedClosingNetWorth`) so users catch gaps before IRIS filing.

### B. FBR Playbook — Finance Act 2026 (Tax Year 2026–27)
- **75% Salary Rule:** Compute `salaryShare = annualSalary / totalTaxableIncome` (when `totalTaxableIncome > 0`). If `salaryShare > 0.75` or side income is `0`, apply Salaried slabs; if `salaryShare <= 0.75` with non-salary income present, flag the **75% Trap** and apply Non-Salaried slabs to total income.
- **Salaried Individual Slabs (TY 2026–27; 9% salaried surcharge removed):**
  - Up to `Rs 600,000`: `0`
  - `Rs 600,001 – Rs 1,200,000`: `1%` of excess over `Rs 600,000`
  - `Rs 1,200,001 – Rs 2,200,000`: `Rs 6,000 + 11%` of excess over `Rs 1,200,000`
  - `Rs 2,200,001 – Rs 3,200,000`: `Rs 116,000 + 20%` of excess over `Rs 2,200,000`
  - `Rs 3,200,001 – Rs 4,100,000`: `Rs 316,000 + 25%` of excess over `Rs 3,200,000`
  - `Rs 4,100,001 – Rs 5,600,000`: `Rs 541,000 + 29%` of excess over `Rs 4,100,000`
  - `Rs 5,600,001 – Rs 7,000,000`: `Rs 976,000 + 32%` of excess over `Rs 5,600,000`
  - Above `Rs 7,000,000`: `Rs 1,424,000 + 35%` of excess over `Rs 7,000,000`
- **Non-Salaried Individual / AOP / Business Slabs (TY 2026–27):**
  - Up to `Rs 600,000`: `0`
  - `Rs 600,001 – Rs 1,200,000`: `15%` of excess over `Rs 600,000`
  - `Rs 1,200,001 – Rs 1,600,000`: `Rs 90,000 + 20%` of excess over `Rs 1,200,000`
  - `Rs 1,600,001 – Rs 3,200,000`: `Rs 170,000 + 30%` of excess over `Rs 1,600,000`
  - `Rs 3,200,001 – Rs 5,600,000`: `Rs 650,000 + 40%` of excess over `Rs 3,200,000`
  - Above `Rs 5,600,000`: `Rs 1,610,000 + 45%` of excess over `Rs 5,600,000` (plus Section 4AB surcharge where applicable).
- **Filer vs. Non-Filer Benchmarks (Finance Act 2026):**
  - Cash withdrawal > `Rs 50,000/day`: Filer `0%` vs. Non-Filer `0.8%`.
  - Bank profit: Filer `20%` vs. Non-Filer `40%` (configurable in `taxRules2026.ts`).
  - Dividends: Filer `15%` vs. Non-Filer `30%`.
  - Property purchase (Sec 236K, on whole FMV): `1.25%` filer vs. non-filer `10.5%` (up to Rs 50M), `14.5%` (Rs 50-100M), `18.5%` (over Rs 100M). Property sale (Sec 236C): `2.75%` filer vs. `11.5%` non-filer.
  - Domestic electricity bill >= `Rs 25,000/month` (Sec 235): filers on the Active Taxpayers List are exempt; non-filers `7.5%`.
  - Late-Filer is not a category in Finance Act 2026 (Tenth Schedule rule 1A omitted).

---

## 2. Plain-Language UX, Disclaimer & Verification
- Use clear plain English with concise FBR/IRIS labels and `tabular-nums` for currency figures.
- **Mandatory Footer:** *"Educational & estimation tool based on Pakistan Finance Act 2026 (TY 2026–27) FBR/IRIS rules; not formal tax, legal, or accounting advice."*
- **Verification Checks:**
  1. Salaried tax: `Rs 50k/mo` = `Rs 0`; `Rs 100k/mo` = `Rs 6,000/yr` (`Rs 500/mo`); `Rs 200k/mo` = `Rs 156,000/yr` (`Rs 13,000/mo`).
  2. `75.0%` salary share triggers Non-Salaried slabs; `> 75%` uses Salaried slabs.
  3. Wealth reconciliation delta (`unreconciledDelta = declaredClosingNetWorth - (openingNetWorth + netInflows - estimatedPersonalExpenses)`) renders cleanly.
  4. `"Try Sample Profile"`, `"Reset"`, PNG export, and `npm run build` pass with zero TypeScript/ESLint errors.