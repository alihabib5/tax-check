# TaxCheck PK (Team A²)

A zero-jargon Pakistani tax reality checker. It works out your exact FBR take-home pay, catches the salaried side-hustle tax trap, and shows how much money you lose as a Non-Filer, in about 10 seconds.

Built for the **Banao Express 72-Hour Buildathon** (Thu Dec 17, 10:00 PM to Sun Dec 20, 2026, 10:00 PM PKT).

**No login. No backend. No database. No API keys. Your numbers never leave your device.**

> Educational estimate based on the Finance Act 2026 (Tax Year 2026-27) and the Income Tax Ordinance 2001. Not formal tax, legal or accounting advice.

---

## Contents

1. [What it does](#what-it-does)
2. [Try it in 5 seconds](#try-it-in-5-seconds)
3. [Quick start](#quick-start)
4. [Architecture](#architecture)
5. [Project structure](#project-structure)
6. [Tax rules and where they live](#tax-rules-and-where-they-live)
7. [How the key calculations work](#how-the-key-calculations-work)
8. [State, sharing and privacy](#state-sharing-and-privacy)
9. [Design system](#design-system)
10. [Testing and quality](#testing-and-quality)
11. [Deploying](#deploying)
12. [Known limits and open items](#known-limits-and-open-items)
13. [Project docs](#project-docs)
14. [Engineering rules](#engineering-rules)

---

## What it does

The app opens straight into a calculator. A live result card at the top (take-home per month, tax per month, the 75% trap cost, the Non-Filer loss) updates as you type. Five tool tabs sit below it.

| Tab | What you get |
|---|---|
| **Salary & 75% trap** | Salaried tax by slab, take-home per month, and a warning when side income pushes your salary to 75% of total income or less (the whole income is then taxed on the higher non-salaried slabs). Includes a "what if my side income was..." slider, a raise warning, and optional deductions (zakat, donations, pension). |
| **Salary tools** | Gross-up (what salary gives me a target take-home), bonus tax, and a month-by-month salary slip from July to June. |
| **Freelancers** | Invoice helper (tax withheld on services), provincial sales tax on services, and an expense tracker that shows tax saved. |
| **Non-Filer loss** | Filer versus Non-Filer cost on cash withdrawals, bank profit, dividends, electricity bills and property transactions, with per-item bars. |
| **Wealth & savings** | Wealth reconciliation (opening net worth + inflows - expenses vs closing), a filing document checklist, profit on savings, and foreign remittance. |

Extras: a "How to become a Filer" guide, a countdown to the 30 September 2027 deadline with a downloadable `.ics` reminder, a shareable link, a downloadable PNG summary card, and an installable offline-capable PWA.

## Try it in 5 seconds

- Open the app. It starts on the calculator with no sign-in.
- Press **Try Sample Profile** in the header. It loads Rs 200,000/month salary plus Rs 800,000/year side income: take-home **Rs 212,500/month**, tax Rs 54,167/month, the 75% trap costs **Rs 334,000/year**, and filing saves **Rs 249,800/year** (switch to Non-Filer to see it as a loss).
- Press **Download Summary Card** on the result to export a PNG.
- Press **Reset** to clear everything.

## Quick start

Requirements: a current Node.js LTS and npm (Next.js 16 needs a recent Node).

```powershell
npm install
npm run dev
```

Open http://localhost:3000.

| Command | What it does |
|---|---|
| `npm run dev` | Start the dev server |
| `npm run build` | Production build |
| `npm start` | Serve the production build |
| `npm run typecheck` | `tsc --noEmit` (TypeScript strict) |
| `npm run check` | Run the 33 assert-based calculation checks in `scripts/check.ts` |

The service worker (offline mode) only registers in a production build.

## Architecture

TaxCheck PK is a single-page, fully client-side Next.js app. There is no server code, no network call and no database. The page is prerendered at build time and all calculation happens in the browser.

```text
                        +-----------------------------+
   src/data/            |  taxRules2026.ts            |   Every rate, slab, limit and
   (rates only)         |  single source of truth     |   disclaimer lives here
                        +--------------+--------------+
                                       |  imported by
                        +--------------v--------------+
   src/utils/           |  fbrCalculator.ts           |   Pure functions: slabs, 75% rule,
   (pure logic,         |  accountingEngine.ts        |   withholding, savings, wealth.
    no React)           |  appState.ts, shareLink.ts  |   No DOM, no state, easy to test.
                        |  formatCurrency.ts          |
                        +--------------+--------------+
                                       |  called by
                        +--------------v--------------+
   src/components/      |  Header, IncomePanel, Hero  |   UI only. Reads AppState, calls the
   (UI)                 |  5 tool tabs, SummaryCard   |   pure functions, renders results.
                        |  AboutCard, Field, ...      |
                        +--------------+--------------+
                                       |  composed by
                        +--------------v--------------+
   src/app/             |  page.tsx  (state + layout) |   Holds AppState, persists it to
                        |  layout.tsx, manifest.ts    |   localStorage, reads share links.
                        +-----------------------------+
```

**Layering rules**

- Rates and limits appear **only** in `src/data/taxRules2026.ts`. No component or util hard-codes a percentage.
- Everything in `src/utils` is a pure function over plain numbers. The UI never does tax maths itself.
- Components receive `AppState` and a `set` function; `page.tsx` owns the state.

**Data flow**

1. The user types in `IncomePanel` or a tab. `page.tsx` updates `AppState`.
2. `AppState` is saved to `localStorage` (`taxcheck-pk-v1`).
3. Components call the pure calculators with the state and render the results, including the live `Hero` card and the exportable `SummaryCard`.
4. On load, saved state or a `#s=` share link is passed through `restoreState`, which rebuilds the state field by field, so corrupt storage or a hand-edited link cannot crash the page.

### Tech stack

| Layer | Choice |
|---|---|
| Framework | Next.js 16.5 (App Router), React 19 |
| Language | TypeScript 7, `strict: true` |
| Styling | Tailwind CSS v4.3 with CSS design tokens in `globals.css` |
| Icons | `lucide-react` |
| Export | `html-to-image` (PNG summary card) |
| Fonts | System font stack only (no font downloads) |
| Hosting | Vercel (no custom server code) |
| Tests | `tsx` running assert-based checks (`scripts/check.ts`) |

## Project structure

```text
src/
├── app/
│   ├── layout.tsx             Metadata, theme colour, disclaimer footer
│   ├── page.tsx               Layout, tab bar, AppState, localStorage, share-link load
│   ├── globals.css            Tailwind v4 setup, design tokens, export-safe card styles
│   ├── manifest.ts            PWA manifest
│   ├── opengraph-image.tsx    Social share image
│   └── icon.svg, icon-*.png   Favicon and PWA icons
├── components/
│   ├── Header.tsx             Logo, title, "Try Sample Profile", "Reset"
│   ├── AboutCard.tsx          Privacy strip (DataFlowCard) and the About section
│   ├── IncomePanel.tsx        "Start here": Filer/Non-Filer, Monthly/Yearly, salary, side income
│   ├── Hero.tsx               Live result card: take-home figure, kept/tax donut, stat tiles
│   ├── SalaryTrapTab.tsx      75% rule, slab steps, raise warning, deductions
│   ├── ExtraToolsTab.tsx      Gross-up, bonus, salary slip
│   ├── MoneyTools.tsx         FreelanceTools (invoice, sales tax, expenses) and savings/remittance tools
│   ├── NonFilerLossTab.tsx    Filer vs Non-Filer comparison
│   ├── IrisWealthTab.tsx      Wealth reconciliation and filing checklist
│   ├── FilerGuide.tsx         How to become a Filer, deadline, .ics reminder
│   ├── SummaryCard.tsx        Summary readout and PNG export
│   ├── Field.tsx              Card, NumField, Disclosure (accessible dropdown)
│   ├── Logo.tsx               Inline SVG logo mark
│   └── RegisterSW.tsx         Registers the service worker (production only)
├── data/
│   └── taxRules2026.ts        Slabs, rates, limits, benchmarks, disclaimer
└── utils/
    ├── fbrCalculator.ts       Slabs, 75% rule, raise, bonus, slip, gross-up, Non-Filer, savings, invoice, remittance
    ├── accountingEngine.ts    Wealth reconciliation and filing checklist
    ├── appState.ts            AppState type, defaults, sample profiles, restoreState
    ├── shareLink.ts           Encode/decode the state in the URL hash
    ├── formatCurrency.ts      Rs and USD formatting
    └── pwaIcon.tsx            PWA icon renderer
public/sw.js                   Service worker (cache only, no network calls of its own)
scripts/check.ts               33 calculation checks
```

## Tax rules and where they live

All rules are in [`src/data/taxRules2026.ts`](src/data/taxRules2026.ts) for **Tax Year 2026-27** (1 Jul 2026 to 30 Jun 2027).

**Salaried slabs** (annual taxable income, Finance Act 2026)

| Income (Rs) | Tax |
|---|---|
| Up to 600,000 | 0 |
| 600,001 to 1,200,000 | 1% of the amount over 600,000 |
| 1,200,001 to 2,200,000 | Rs 6,000 + 11% over 1,200,000 |
| 2,200,001 to 3,200,000 | Rs 116,000 + 20% over 2,200,000 |
| 3,200,001 to 4,100,000 | Rs 316,000 + 25% over 3,200,000 |
| 4,100,001 to 5,600,000 | Rs 541,000 + 29% over 4,100,000 |
| 5,600,001 to 7,000,000 | Rs 976,000 + 32% over 5,600,000 |
| Over 7,000,000 | Rs 1,424,000 + 35% over 7,000,000 |

**Non-salaried (business) slabs** apply when salary is 75% or less of total income: 0% to 600,000, then 15%, 20%, 30%, 40% and 45% in bands up to 5,600,000+.

**Other rules in the data file**

- Deductions: zakat (allowance), donations (credit, capped at 30%), pension (credit, capped at 20%). The teacher rebate is shown as ended after tax year 2025.
- Savings profit: final tax 20% bank / 15% certificates for Filers, doubled for Non-Filers, final up to Rs 5 million.
- Services withholding: 4% IT, 7% listed services, 15% independent professionals, 14% other. Doubled for Non-Filers. Nothing is withheld under Rs 30,000 a year.
- Non-Filer rate multiplier: x2 (Tenth Schedule r.1). Benchmarks for cash, bank profit, dividends, electricity and property are in `NON_FILER_BENCHMARKS_2026`.
- Foreign remittance: first Rs 5 million a year through banking channels is not questioned as unexplained income (s.111(4)).
- Provincial sales tax on services: standard rates only (Punjab 16%; Sindh, KP, Balochistan and Islamabad 15%), each with the source it was checked against.
- Filing: due 30 September 2027 (the app tells users to check for FBR extensions).

Verification of every rate against the Act and the Ordinance is recorded in [`report.md`](report.md). Anything verified only from secondary sources is marked as a `// shortcut:` in the data file.

## How the key calculations work

**Salaried tax.** `calcSlabTax(income, slabs)` finds the slab, adds its base tax and applies the marginal rate to the excess. The result also returns per-slab rows, which the "How we calculated this" panel shows.

**The 75% side-hustle trap.** Total income is salary plus side income. If salary is **75% or less** of total income, the whole total is taxed on the non-salaried slabs; above 75%, salary is taxed on the salaried slabs. Because tax jumps when the share crosses the line, a small extra income can cost a lot, and the app shows the extra tax per year and the exact side income at which the trap triggers. The raise warning applies the same test to a salary raise, and reports when a raise actually lowers your tax.

**Deductions.** Zakat reduces taxable income; donations and pension become tax credits within their caps. Zakat can lift salary share just over the 75% line, which the app reflects.

**Gross-up.** `solveGross` finds the gross salary that gives a target take-home by bisection on the exact slab function, so the answer is exact rather than approximated.

**Non-Filer loss.** For each transaction type the app computes the Filer cost and the Non-Filer cost from the benchmark table and reports the difference. Property purchase uses value bands for Non-Filers.

**Wealth reconciliation.** `reconcileWealth` compares opening net worth plus inflows minus estimated expenses against closing net worth and reports the unreconciled difference an assessing officer could ask about.

## State, sharing and privacy

- **Storage:** the scenario is saved in `localStorage` under `taxcheck-pk-v1`; the expense tracker uses `taxcheck-pk-expenses-v1`. Nothing else is stored.
- **Share link:** the scenario is encoded into the URL hash (`#s=...`). Browsers never send the hash to a server, so sharing does not upload anything. On load the hash is validated by `restoreState`, a notice is shown, and the hash is removed from the address bar.
- **No network calls.** There is no `fetch`, analytics or third-party script. The service worker only caches the app's own files for offline use after a first visit.
- **No contact data.** The feedback link in the footer stays hidden until `FEEDBACK_EMAIL` is set in the data file. It is empty on purpose.

## Design system

Emerald, Pakistani-themed and Apple-style. Light theme only.

- **Colour:** ground `#f1f5f2`, white cards, ink `#0d1a13`, brand emerald `#047857`, hero gradient `#04472b` to `#0a6b41`, mint for money kept, coral for tax and loss, gold only in the logo crescent.
- **Type:** system font stack, heavy tabular numerals for money figures.
- **Layout:** header, a slim privacy strip, a full-width result hero, then a sticky inputs column beside the tools on large screens. On phones it is a single column with an iOS-style translucent bottom tab bar.
- **Interaction:** segmented controls, spring easing, 44px minimum tap targets, accessible dropdown cards (`aria-expanded`, `inert` when closed).

Design intent lives in [`PRODUCT.md`](PRODUCT.md) and [`DESIGN.md`](DESIGN.md).

## Testing and quality

- `npm run check` runs 33 assert-based checks on the calculators: slab edges, the 75% boundary, deductions, gross-up round trip, Non-Filer items, savings, invoices, remittance, share-link round trip and state restoration.
- `npm run typecheck` runs strict TypeScript.
- Checked on the emerald design: Lighthouse (production build) desktop 100/100/100/100, mobile accessibility, best practices and SEO 100, performance 85 to 99; WebKit (Safari engine) on iPhone 13 and desktop with no overflow and no console errors; PNG export verified.
- Not yet tested: a real Safari on a Mac or iPhone.

Progress and verification history are in [`progress.md`](progress.md).

## Deploying

The app has no environment variables and no server-side logic, so any Next.js host works. The target is Vercel.

```powershell
npm run build
```

Then import the repository in Vercel and deploy with the defaults. Before launch, set `FEEDBACK_EMAIL` in `src/data/taxRules2026.ts` to a public inbox (never a private address) or leave it empty.

## Known limits and open items

- Estimates only. Real tax depends on facts the app does not ask for (other income heads, other credits, withholding already deducted).
- **Provincial sales tax:** only the standard rate per province is shown. Reduced rates (IT, accountants, restaurants and others) and registration thresholds are not modelled. Balochistan rests on the 2015 Act text and Islamabad on secondary sources.
- Rates in `report.md` are verified as of 16 to 17 Dec 2026; the FBR may notify changes.
- The side-income slider rounds to Rs 10,000 on touch screens; the tab row lacks arrow-key navigation.
- First visit needs a connection; offline works from the second visit.
- Open launch items: real-device Safari test, Vercel deploy, `FEEDBACK_EMAIL`, regenerate `DESIGN.md` for the latest UI.

## Project docs

| File | Purpose |
|---|---|
| [`PRODUCT.md`](PRODUCT.md), [`DESIGN.md`](DESIGN.md) | Product intent and design system |
| [`report.md`](report.md) | Rate verification against the Finance Act 2026 and the Ordinance |
| [`progress.md`](progress.md) | Build log, checks run, open items |
| [`suggestions.md`](suggestions.md) | Feature backlog (nothing built unless marked) |
| [`system_design.md`](system_design.md), [`architecture_guide.md`](architecture_guide.md) | Data contracts and architecture notes |
| [`agent_blueprint.md`](agent_blueprint.md) | FBR/IRIS playbook and verification checks |
| [`product_requirements_document.md`](product_requirements_document.md) | Requirements |
| [`code_style_guide.md`](code_style_guide.md), [`security_policy.md`](security_policy.md) | Style and security rules |
| [`CLAUDE.md`](CLAUDE.md), [`AGENTS.md`](AGENTS.md) | Instructions for coding agents |

## Engineering rules

- **Simplicity first:** no external APIs, AI keys, backend, database or login. No speculative abstractions.
- **Single source of truth:** rates live only in `taxRules2026.ts`.
- **Shortcuts are labelled:** `// shortcut: <limit>, <when to upgrade>`.
- **Surgical changes:** touch only the files the task needs.
- **Verify before claiming:** every rate is checked against the Act or the Ordinance, or marked as unverified.

## Disclaimer

Educational and estimation tool based on the Pakistan Finance Act 2026 (TY 2026-27) FBR/IRIS rules. It is not formal tax, legal or accounting advice. Confirm important decisions with FBR, a provincial revenue authority or a qualified tax adviser.

Team A² · Banao Express 72-Hour Buildathon
