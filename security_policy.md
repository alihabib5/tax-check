# SECURITY_POLICY.md — TaxCheck PK (Team A²)

## 1. Security Posture (Client-Side Only)
**TaxCheck PK** is a 100% client-side web application built for the Banao Express 72-Hour Buildathon (**Thu Dec 17, 10:00 PM – Sun Dec 20, 2026, 10:00 PM PKT**).

- **No Backend or Database:** All tax calculations, wealth reconciliation checks, and checklists execute locally in the user's browser. No financial figures, salary inputs, or net worth entries are transmitted to a backend server or stored in an external database.
- **No External AI or Third-Party API Keys:** The app requires zero API keys and makes no external API calls for core calculations. Keep secrets, tokens, or `.env` credentials out of the repository.
- **No User Accounts or Authentication:** There are no login walls, passwords, or session cookies to manage.

## 2. Input Handling & Export Safety
- **Numeric & Input Bounds:** Clamp negative or non-finite numeric inputs to `0` (`Number.isFinite` and `Math.max(0, value)`) inside `src/utils/fbrCalculator.ts`, `src/utils/accountingEngine.ts`, and `src/utils/formatCurrency.ts` before performing math or rendering values.
- **XSS & Markup Hygiene:** Render user-entered numbers and labels as standard React text nodes—never use `dangerouslySetInnerHTML`, `eval`, or `new Function`.
- **Client-Side PNG Export (`html-to-image`):** Export runs locally on the summary card DOM element. Ensure no sensitive personal data beyond what the user actively enters on screen is rendered inside the exported card.
- **Dependency & Build Hygiene:** Keep dependencies minimal and pinned cleanly in `package.json`, and run `npm run build` before deployment to catch type or build issues.

## 3. Data & Legal Boundaries
- Tax figures are estimates based on **Pakistan Finance Act 2026 (TY 2026–27)** FBR/IRIS concepts for educational purposes—not formal tax, legal, or accounting advice. Do not enter real CNICs, NTNs, bank passwords, or confidential client records into sample or test inputs.

## 4. Reporting Security Issues
If you find a security bug or vulnerability in the code or build setup during or after the buildathon, please open a private/direct report with **Team A²** (via the project repository or Banao Discord) with steps to reproduce and affected files before publishing details publicly.