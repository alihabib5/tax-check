# SYSTEM_DESIGN.md — TaxCheck PK (Team A²)

## 1. Data Contracts (`src/data/taxRules2026.ts`)
- `TaxSlab`: `{ min: number; max: number | null; baseTax: number; rate: number }`
- `SALARIED_SLABS_2026`: Eight progressive slabs for Tax Year 2026–27 (`0` up to `600,000`; `1%` over `600,000` up to `1,200,000`; `6,000 + 11%` over `1,200,000` up to `2,200,000`; `116,000 + 20%` over `2,200,000` up to `3,200,000`; `316,000 + 25%` over `3,200,000` up to `4,100,000`; `541,000 + 29%` over `4,100,000` up to `5,600,000`; `976,000 + 32%` over `5,600,000` up to `7,000,000`; `1,424,000 + 35%` over `7,000,000`).
- `NON_SALARIED_SLABS_2026`: Progressive non-salaried/business slabs (`0` up to `600,000`; `15%` over `600,000` up to `1,200,000`; `90,000 + 20%` over `1,200,000` up to `1,600,000`; `170,000 + 30%` over `1,600,000` up to `3,200,000`; `650,000 + 40%` over `3,200,000` up to `5,600,000`; `1,610,000 + 45%` over `5,600,000`).
- `NON_FILER_BENCHMARKS_2026`: Rate definitions for daily cash withdrawals over `Rs 50,000` (`0.8%` vs. `0%` filer), bank profit (`40%` vs. `20%` filer on savings/NSS), dividends (`30%` vs. `15%` filer), property purchase (`1.25%` filer vs. non-filer `10.5%` up to Rs 50M, `14.5%` Rs 50-100M, `18.5%` above, applied to the whole value), property sale (`11.5%` vs. `2.75%` filer), and domestic electricity bills `>= Rs 25,000/month` (`7.5%` vs. `0%` filer).

- `sourceUrl: string` on every slab table and benchmark rate (FBR page, base `https://www.fbr.gov.pk`; fill the exact deep link when verifying each rate) plus `lastVerified: string`. The banner and per-rate links read these fields only.

## 2. Calculation & Reconciliation Logic
1. **Progressive Tax (`fbrCalculator.ts`):**
   - Clamp negative income to `0`.
   - Match the slab where `income >= slab.min` and (`slab.max === null` or `income <= slab.max`).
   - Compute `slab.baseTax + (income - slab.min) * slab.rate`.
2. **75% Salary Rule (`fbrCalculator.ts`):**
   - Compute `annualSalary = Math.max(0, monthlySalary) * 12` and `totalIncome = annualSalary + Math.max(0, annualSideIncome)`.
   - If `totalIncome === 0`, return zeroed results.
   - Compute `salaryRatio = annualSalary / totalIncome`.
   - Use `SALARIED_SLABS_2026` (`trapTriggered = false`) if `annualSideIncome === 0` or `salaryRatio > 0.75`; otherwise set `trapTriggered = true` and apply `NON_SALARIED_SLABS_2026` to `totalIncome`.
   - Surface `maxSafeSideIncome = Math.max(0, annualSalary / 3 - 1)` so users see the limit before `salaryRatio` drops to `<= 0.75`.
3. **Wealth Reconciliation (`accountingEngine.ts`):**
   - Separate recurring inflows/revenue from capital items and withholding credits.
   - Compute `expectedClosingNetWorth = openingNetWorth + netInflows - estimatedPersonalExpenses`.
   - Compute `unreconciledDelta = declaredClosingNetWorth - expectedClosingNetWorth`.
4. **PNG Card Export (`SummaryCard.tsx`):**
   - Capture the referenced summary container via `toPng(element, { cacheBust: true })` from `html-to-image` and trigger a PNG download.

5. **Quick-Compare (`fbrCalculator.ts`):** Call the existing salaried calculation for `[50000, 100000, 200000]` monthly (side income `0`); no new tax logic.
6. **Calculation Explainer:** The slab calculation also returns the rows used (`{ from, to, rate, taxInSlab }`) so the UI can print the plain-English breakdown.
7. **Savings if Filing:** `filerSavings = nonFilerTotal - filerTotal` from the same withholding comparison; render with the filing checklist.
8. **Responsive/Adaptive:** Tailwind mobile-first classes (`sm:`/`md:`/`lg:`); quick-compare is a stacked list on mobile and a 3-column grid from `md`; tabs scroll horizontally if needed; exported card keeps a fixed width.

9. **Filer Status:** One `filerStatus` value in `page.tsx` state, passed to all tabs; rates come from `NON_FILER_BENCHMARKS_2026`. Late-Filer does not exist in Finance Act 2026 (Tenth Schedule rule 1A omitted), so only Filer/Non-Filer.
10. **Raise Warning:** Calculate tax at current and raised salary with the existing slab function; report `slabChanged`, `extraTax`, `keptAmount = raise - extraTax`.
11. **Money Leaks:** Sort the Non-Filer line items and trap cost by amount, take the top 3 for the summary card.
12. **Copy as Text:** Build a plain-text string from the summary and use `navigator.clipboard.writeText`.
13. **Safari Compatibility:**
    - `html-to-image` can return blank fonts/images on the first Safari call: call `toPng` twice and discard the first result, and use system fonts inside the card.
    - Use `100dvh` (not `100vh`), `-webkit-` prefixes where Autoprefixer does not cover, and avoid regex lookbehind.
    - Clipboard needs a user gesture; call it directly in the click handler.
    - Test on iOS Safari: number inputs use `inputMode="decimal"`, 16px minimum input font to avoid zoom.
14. **Dark Mode & Print:** Tailwind `dark:` via `prefers-color-scheme`; the summary card sets light colors explicitly. `@media print` hides header/tabs and prints the card.

## 3. Surcharges (shortcut)
- Section 182A (ATL) and 4AB surcharges are informational notes only, not computed. // shortcut: no surcharge math, add `surcharges` rules to `taxRules2026.ts` if needed.

## 4. Verification Cases (canonical)
No test runner; check via a small script or console assertions, plus `npm run build`.
- `Rs 50,000/mo` salary (`Rs 0` side income) -> `Rs 0` annual tax.
- `Rs 100,000/mo` salary (`Rs 0` side income) -> `Rs 6,000` annual tax (`Rs 500/mo`).
- `Rs 200,000/mo` salary (`Rs 0` side income) -> `Rs 156,000` annual tax (`Rs 13,000/mo`).
- `Rs 200,000/mo` salary (`Rs 2,400,000/yr`) + `Rs 800,000/yr` side income (`75.0%` ratio) -> triggers `trapTriggered = true` and uses non-salaried slabs.
- `unreconciledDelta` equals `declaredClosingNetWorth - (openingNetWorth + netInflows - estimatedPersonalExpenses)`.