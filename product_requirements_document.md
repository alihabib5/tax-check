# PRODUCT_REQUIREMENTS_DOCUMENT.md — TaxCheck PK (Team A²)

## 1. Overview
**TaxCheck PK** is a client-side web app built by **Team A²** for the **Banao Express 72-Hour Buildathon** (**Thu Dec 17, 10:00 PM – Sun Dec 20, 2026, 10:00 PM PKT**). It gives Pakistani earners, freelancers, students, and non-filers a fast, plain-English view of take-home pay, the 75% salaried side-hustle tax trap, non-filer withholding losses, IRIS wealth reconciliation.

## 2. Core Constraints
- **100% Client-Side & Zero API Keys:** No external APIs, AI model keys, backend servers, databases, or login walls.
- **Zero-Jargon UX:** Plain everyday language first, with concise FBR/IRIS context where helpful.
- **Immediate Judge Usability:** Works from a single live URL in seconds with no account creation.

## 3. Functional Requirements
1. **Header & Judge Controls:**
   - **Try Sample Profile:** Loads a realistic Pakistani earner/freelancer/wealth profile across tabs with one click.
   - **Reset:** Resets inputs back to clean defaults.
2. **Salary & 75% Side-Hustle Trap Tab:**
   - Inputs for monthly gross salary (PKR) and annual side/freelance/business income (PKR).
   - Calculates annual/monthly tax under **Tax Year 2026–27 (Finance Act 2026)** salaried slabs when salary share exceeds `75%` (or side income is `0`).
   - Flags the **75% Trap** when salary share is `75%` or less with positive side income, switching to non-salaried slabs across total income and displaying the safe side-income threshold.
3. **Filer vs. Non-Filer Loss Tab:**
   - Inputs/toggles for cash withdrawals over `Rs 50,000/day`, bank profit/savings return, dividends, electricity bills (`>= Rs 25,000/month`), and property purchase/sale.
   - Shows itemized and total estimated annual loss for a Non-Filer vs. Filer.
4. **IRIS Wealth Reconciliation & Filing Checklist Tab:**
   - Computes `expectedClosingNetWorth = openingNetWorth + netInflows - estimatedPersonalExpenses` and `unreconciledDelta = declaredClosingNetWorth - expectedClosingNetWorth`.
   - Provides an interactive document checklist for filing readiness.
5. **Summary Card & PNG Export:**
   - Exports a clean summary card as a PNG image using `html-to-image`.

7. **Quick-Compare (Salary tab):** Shows Rs 50,000, Rs 100,000 and Rs 200,000 monthly salary side by side (annual tax, monthly tax, take-home) so the slab effect is visible at once.
8. **"How we calculated this" Expander:** Under every result, lists the slab rows or rates used in plain English (e.g. "Rs 600,000 to Rs 1,200,000 taxed at 1%").
9. **"Savings if you file" Figure:** On the Non-Filer tab, shows total annual savings as a Filer with a short filing checklist.
10. **"Rates may change" Banner:** Visible on every tab; each rate links to its FBR source page.
11. **Adaptive & Responsive:** Mobile-first layout (360px up to desktop); tabs, quick-compare and summary card reflow without horizontal scroll; touch targets >= 44px.

12. **Take-Home Bar:** Salary tab bar splitting gross pay into tax and take-home.
13. **"What If" Slider:** Side-income slider with the 75% line marked; the trap flip is animated when crossed (respect `prefers-reduced-motion`).
14. **Raise Warning:** Shows the slab a raise moves you into and how much of the raise you keep after tax.
15. **Annual / Monthly Toggle:** On every figure.
16. **Filer-Status Toggle:** Filer / Non-Filer (no Late-Filer: that category no longer exists in Finance Act 2026) held in shared state in `page.tsx`, driving every tab.
17. **Assumptions Panel:** Resident individual, no deductions or rebates, TY 2026–27.
18. **Top 3 Money Leaks:** Ranked list, largest first, on the summary card.
19. **Copy as Text:** Button next to PNG export that copies the summary for WhatsApp.
20. **Dark Mode:** Follows `prefers-color-scheme`; the exported PNG card stays light.
21. **Link Preview & Print:** OG image and meta tags; print stylesheet so the summary saves as PDF; Lighthouse pass before submission.
22. **Browser Support:** Works in Safari (macOS and iOS), Chrome, Edge and Firefox.

## 4. Out of Scope (72-Hour Sprint)
- Anything outside Pakistan (this is a Pakistan-only tool: no US IRS or other countries' tax rules)
- Live FBR IRIS portal integration or e-filing submission
- User accounts, cloud storage, or backend databases
- Legal or formal tax advisory guarantees

## 5. Mandatory Disclaimer
Every view/footer must display:
> *"Educational & estimation tool based on Pakistan Finance Act 2026 (TY 2026–27) FBR/IRIS rules; not formal tax, legal, or accounting advice."*