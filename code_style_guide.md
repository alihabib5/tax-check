# CODE_STYLE_GUIDE.md — TaxCheck PK (Team A²)

## 1. TypeScript & Module Rules
- Use TypeScript with `strict: true` and explicit types/interfaces; avoid `any`.
- Keep tax formulas and accounting logic pure inside `src/utils/*.ts` with no React or DOM dependencies.
- Store all tax slabs, percentages, and reference numbers in `src/data/taxRules2026.ts`—never duplicate rates inside UI components.

## 2. Simplicity, Naming & Comments
- Follow **Ponytail** and **Karpathy** rules: write the smallest complete implementation, avoid speculative abstractions or unrequested features, and touch only files relevant to the task.
- Remove unused imports or variables introduced by your edits.
- Use clear, descriptive names (`monthlySalary`, `salaryRatio`, `trapTriggered`, `unreconciledDelta`).
- Add brief comments only to explain non-obvious business logic or shortcuts (`// shortcut: <limit>, <when to upgrade>`).

## 3. UI & Formatting Standards
- Use `tabular-nums` on all numeric/currency readouts so sliders and inputs do not cause layout shift.
- Format PKR and USD consistently through `src/utils/formatCurrency.ts`.
- Keep labels and explanations in plain, everyday English with concise tax context rather than dense jargon.
- Build mobile-first and adaptive (`sm:`/`md:`/`lg:`); test at 360px, 768px and 1280px; no horizontal scroll; touch targets >= 44px.
- Every rate shown in the UI must come with its `sourceUrl` link from `taxRules2026.ts`.
- Verify in Safari (macOS and iOS) as well as Chrome before each milestone; avoid APIs without Safari support.
