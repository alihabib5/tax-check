# Validation Report — TaxCheck PK doc set (2026-12-16)

Files checked: CLAUDE.md, agent_blueprint.md, product_requirements_document.md, architecture_guide.md, system_design.md, code_style_guide.md, security_policy.md, read_me.md.

## Consistent across all files
- Directory tree: identical in CLAUDE.md, agent_blueprint.md, architecture_guide.md.
- Salaried slabs (8) and non-salaried slabs (6): agent_blueprint.md and system_design.md match. Cumulative base taxes recomputed by hand and correct (6,000 / 116,000 / 316,000 / 541,000 / 976,000 / 1,424,000; 90,000 / 170,000 / 650,000 / 1,610,000).
- Non-filer rates match: cash 0.8% vs 0%, bank profit 40% vs 20%, dividends 30% vs 15%, property buy 10.5% vs 1.25%, sale 11.5% vs 2.75%, electricity 7.5% vs 0%.
- 75% rule: salary share > 0.75 (or side income 0) -> salaried slabs; <= 0.75 with side income -> trap + non-salaried slabs. Same in blueprint, PRD, system_design.
- Verification cases recomputed: 50k/mo = 0; 100k/mo = 6,000/yr; 200k/mo = 156,000/yr; 2.4M + 800k side = exactly 75.0% -> trap. maxSafeSideIncome = salary/3 - 1 is correct.
- Disclaimer text identical in blueprint, PRD, read_me; security_policy paraphrases it.
- Rules-in-one-file, pure utils, no backend/API/login, tabular-nums, formatCurrency: consistent in all.

## Conflicts / gaps (fix these)
1. **CLAUDE.md is a truncated copy of agent_blueprint.md.** It has sections 1-2 only; sections 3 (accounting/FBR/IRS playbook) and 4 (disclaimer, verification checks) exist only in agent_blueprint.md. agent_blueprint.md's H1 is also "CLAUDE.md".
2. **Date mismatch:** CLAUDE.md says "Sun Dec 20, 10:00 PM PKT" (no year); all others say "Dec 20, 2026". (Dec 17 2026 is a Thursday, Dec 20 a Sunday, so 2026 is right.)
3. **Wealth delta sign:** blueprint verification check 3 uses `opening + inflows - expenses - closing` (= expected - declared). Every other file defines `unreconciledDelta = declaredClosing - expectedClosing`. Opposite sign.
4. **Variable name:** `totalNetInflows` (blueprint) vs `netInflows` (PRD, system_design).
5. **Constant naming:** file is `taxRules2026.ts` but constants are `SALARIED_SLABS_2027`, `NON_SALARIED_SLABS_2027`, `NON_FILER_BENCHMARKS_2027`.
6. **H1 titles vs filenames:** PRD.md / ARCHITECTURE.md / SYSTEM_DESIGN.md / CODE_STYLE.md / SECURITY.md headings do not match actual filenames.
7. **Surcharge logic undefined in system_design.md:** blueprint mentions Section 182A (ATL) and Section 4AB surcharges; system_design has no data contract or formula for them.
8. **Tooling gap:** the "Verification Checks" are listed twice (blueprint, system_design) with different counts, and no test runner is specified.

## Cannot be validated from these files
- The Finance Act 2026 slab values and withholding rates, Section numbers (236K, 236C, 182A, 4AB), and US IRS 2026 figures (Rev. Proc. 2025-32) are internally consistent but were not checked against FBR/IRS sources. Verify before the demo.

## Rate verification (2026-12-16, secondary sources only)
FBR's Finance Act 2026 PDF (download1.fbr.gov.pk/Docs/20266291261044366FinanceAct2026.pdf) is over the fetch tool's 10 MB limit, so nothing below was checked against the Act text.

| Item | Result |
|---|---|
| Salaried slabs (8 bands, no surcharge) | Match: pakistantaxes.com, taxfiler.ai, qaaf.com.pk |
| Cash withdrawal 0% / 0.8% over Rs 50,000/day | Match on 4 sites |
| Bank profit 20% / 40% | 3 sites agree; aiksol360.com says 15% / 30% |
| Dividends 15% / 30% | Match on 4 sites |
| Property buy 1.25% filer | Match. Non-filer is banded: 10.5% up to Rs 50M, 14.5% Rs 50-100M, 18.5% above |
| Property sale 2.75% / 11.5% | Match (one site says "~11.5%") |
| Electricity Rs 25,000, 0% / 7.5% | 2 sites agree on rates |
| US IRS 2026 (deduction, rates, top-bracket thresholds) | Match IRS coverage of Rev. Proc. 2025-32 |

Open items:
1. **Non-salaried slabs: no source found.** Our table (15/20/30/40/45%) is unconfirmed.
2. **75% rule boundary:** taxfiler.ai says "at least 75%"; qaaf.com.pk says "more than 75%". We use "more than" (exactly 75% = trap).
3. **Electricity boundary:** one site says "over Rs 25,000", another "Rs 25,000 or more". We use "or more".
4. **Property buy above Rs 50M** non-filer rates are higher than we apply (app caps at the 10.5% band).
5. One site says the Late-Filer category was abolished (single source), so deferring it looks right.

## Rate verification, round 2: Finance Act 2026 text (downloaded 2026-12-16)
Source: FBR Finance Act 2026 PDF (Gazette Extra, 26 Jun 2026), 42 MB, saved at `_source/FinanceAct2026.pdf` (text in `_source/act.txt`, git-ignored).

| Item | Result from the Act text |
|---|---|
| Salaried slabs | **Confirmed exactly** (First Schedule Part I, Division I, clause 2: 0 / 1% / 6,000+11% / 116,000+20% / 316,000+25% / 541,000+29% / 976,000+32% / 1,424,000+35%) |
| Salaried surcharge | **Confirmed removed** (s.4AB proviso now says "no surcharge shall be payable") |
| Property sale 236C filer | **Confirmed** 2.75% of gross consideration |
| Property purchase 236K filer | **Confirmed** 1.25% of fair market value |
| Non-salaried slabs | Act amends only clause 2, so the existing table stays; secondary sites agree with our table. Not seen in primary text |
| 75% rule wording | Not in the Act (Ordinance). Still "at least" vs "more than" |
| Cash 0.8%, bank profit, dividends, electricity | Not in the Act text; secondary sources only |
| Non-filer property 10.5% / 11.5% | **Not found in the Act.** Divisions X and XVIII now state one rate each; the non-filer differential is not visible in this text. Treat as unconfirmed |

Remaining risk: the non-filer property figures. If you want them verified, the Income Tax Ordinance Tenth Schedule (current text) is needed.

## Rate verification, round 3: Income Tax Ordinance 2001 (amended up to 30 Jun 2026)
Source: FBR PDF, 7.9 MB, saved at `_source/IncomeTaxOrdinance2001.pdf` (text in `_source/ito.txt`, git-ignored). Together with the Finance Act 2026 text this closes every open item.

| Item | Result |
|---|---|
| Non-salaried slabs | **Confirmed** exactly (First Schedule Part I Div I cl.1: 0 / 15% / 90,000+20% / 170,000+30% / 650,000+40% / 1,610,000+45%) |
| 75% rule | **Confirmed "exceeds 75%"** (more than). Exactly 75% = non-salaried table, which is what the app does |
| Cash withdrawal | **Confirmed** s.231AB: 0.8% on persons not on the Active Taxpayers List, withdrawals over Rs 50,000/day (aggregate). Filer 0% |
| Bank profit | **Confirmed** filer 20% (s.7B, Div IIIA); non-filer 40% (Tenth Schedule rule 1 doubles; the old 35% entry was omitted by FA 2025). aiksol360's 15%/30% is wrong |
| Dividends | **Confirmed** filer 15% (Div III), non-filer 30% (doubling) |
| Property sale 236C | **Confirmed** 2.75% / 11.5% (Tenth Schedule table) |
| Property purchase 236K | **Confirmed** 1.25% filer; non-filer 10.5% / 14.5% / 18.5% by FMV band. **App fixed**: it now applies the right band instead of always 10.5% |
| Electricity | **Confirmed** threshold "Rs 25,000 or more", 7.5%; filers on the ATL exempt (s.235 proviso). Doubling question **resolved**: Tenth Schedule rule 10(i) excludes tax under s.235, so the rate stays 7.5% |
| Late-Filer | **Confirmed abolished**: Tenth Schedule rule 1A omitted by FA 2026 |

All Pakistani rates now rest on the official texts. Only the electricity doubling question and the IRS figures (checked against IRS coverage, not the PDF) remain softer.

Update: the electricity doubling question is closed (Tenth Schedule rule 10(i) lists s.235 among the sections the Schedule does not apply to). Every Pakistani rate in the app now matches the official texts.

## Round 4: deductions, credits, deadline (verified 2026-12-16)
Source: Income Tax Ordinance 2001 amended to 30 Jun 2026 (`_source/ito.txt`); the Finance Act 2026 text has no change to any of these.
| Item | Rule | Status |
|---|---|---|
| Zakat | s.60 deductible allowance, off income before tax; not refundable or carried forward | Built |
| Donations | s.61 credit = (tax / taxable income) x lesser of the donation or 30% of taxable income (15% to an associate); cash only by crossed cheque | Built (associate cap not modelled) |
| Pension | s.63 credit, same formula, lesser of the contribution or 20% of taxable income (VPS; age top-ups ended 30 Jun 2019) | Built |
| Teacher/researcher 25% rebate | Second Schedule Part III cl.(3A): "shall cease to have effect after tax year 2025"; not extended by FA 2026 | NOT applied, shown as ended |
| Return due date | s.118(2)(b): 30 September after the tax year ends, so 30 Sep 2027 for tax year 2027 | Built; FBR may extend |
| 75% rule base | Salary is compared with taxable income, so zakat can change the trap result | Built |

## Round 5: savings, invoices, remittance, expenses (verified 2026-12-16)

| Item | Finding | Source |
|---|---|---|
| Profit on savings | Final tax on individuals: 20% bank deposits, 15% National Savings and other profit on debt. Non-Filer double (40% / 30%). Not final above Rs 5m profit. | s.7B, First Schedule Part I Div IIIA, Tenth Schedule r.1 |
| Services withholding | 4% IT, 7% listed services, 15% independent professionals, 14% other. Non-Filer double. Minimum tax, nothing under Rs 30,000 a year. Payer must be government, company, AOP, non-profit or turnover of Rs 50m or more. | s.153(1)(b), (6), (9); First Schedule Part III Div III cl.(2) as amended by FA 2026 |
| Foreign remittance | First Rs 5m a year through banks, exchange companies or operators, encashed by a scheduled bank with a certificate, is not questioned as unexplained income. | s.111(4) |
| Provincial sales tax on services (rechecked 2026-12-17) | Standard rate: Punjab 16% and Sindh 15% confirmed in the 2026 provincial Finance Act summaries; KP 15% from the Act, s.9(1) proviso; Balochistan 15% from the Act's Second Schedule Part B (2015 text, less certain); Islamabad 15% from secondary sources only. Reduced rates (IT, accountants, restaurants) and registration thresholds are NOT modelled or verified; the app says so. | KPMG "A Brief of Provincial Tax Laws 2026"; KP Sales Tax on Services Act 2022 (updated 2024); Balochistan Sales Tax on Services Act 2015 |
| Expense tracker | No new rate. Uses the existing slab engine (including the 75% rule), stored in the browser only. | n/a |
