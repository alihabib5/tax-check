# ARCHITECTURE_GUIDE.md — TaxCheck PK (Team A²)

## 1. Architectural Style
TaxCheck PK uses a **client-side layered architecture** with strict separation between tax/accounting rules, pure calculation functions, and UI components:

- **UI Layer (`src/app/`, `src/components/`):** Renders the tabbed single-page interface, header actions (`Try Sample Profile`, `Reset`), interactive controls, visual indicators, and `html-to-image` PNG export.
- **Calculation & Accounting Layer (`src/utils/`):** Pure TypeScript functions for progressive slab math, the 75% rule, filer vs. non-filer comparisons, IRIS wealth reconciliation.
- **Rules Data Layer (`src/data/taxRules2026.ts`):** Single source of truth for Finance Act 2026 (TY 2026–27) brackets, withholding rates, and reference constants.

## 2. Directory Map
```text
src/
├── app/
│   ├── layout.tsx
│   ├── page.tsx
│   └── globals.css
├── components/
│   ├── Header.tsx
│   ├── SalaryTrapTab.tsx
│   ├── NonFilerLossTab.tsx
│   ├── IrisWealthTab.tsx
│   └── SummaryCard.tsx
├── data/
│   └── taxRules2026.ts
└── utils/
    ├── fbrCalculator.ts
    ├── accountingEngine.ts
    └── formatCurrency.ts
```

## 3. Design & Engineering Workflow
- **Hallmark:** Plan layout rhythm and card hierarchy upfront before implementing components.
- **Watermelon UI (`ui.watermelon.sh`):** Use pre-built React + Tailwind primitives where helpful rather than hand-rolling basic controls.
- **Impeccable:** Keep spacing, contrast, mobile responsiveness, plain-English copy, and `tabular-nums` alignment consistent.
- **Ponytail & Karpathy:** Keep code minimal, surgical, and self-checking; avoid unrequested dependencies, backend infrastructure, or speculative abstractions.

## 4. Deployment & Runtime Flow
- All calculations run deterministically in the browser with zero external network calls required for core functionality.
- Built and deployed on **Vercel** (`npm run build` must succeed with zero TypeScript or ESLint errors).