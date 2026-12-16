# Progress — TaxCheck PK

Status 2026-12-16: documentation only; no source code in `src/` yet. Build window opens Thu Dec 17, 10:00 PM PKT.

## Done
- [x] CLAUDE.md saved
- [x] Doc set cross-validated (see report.md)

## Doc fixes (applied 2026-12-16)
- [x] Playbook split: CLAUDE.md = mission/structure + doc pointers; agent_blueprint.md = playbook/checks (no duplication)
- [x] Year added to date in CLAUDE.md
- [x] Wealth-delta sign fixed in blueprint check 3
- [x] `netInflows` unified; constants renamed `*_2026`
- [x] H1 titles match filenames
- [x] 182A / 4AB defined as informational only (system_design.md)
- [x] system_design.md verification cases marked canonical
- [ ] Verify rates against FBR / IRS sources

## Build (starts Dec 17)
- [ ] taxRules2026.ts, fbrCalculator.ts, accountingEngine.ts, irsReference.ts, formatCurrency.ts
- [ ] Tabs + Header + SummaryCard, PNG export
- [ ] `npm run build` clean; deploy to Vercel

## Suggestions
- [ ] 1. Verify slabs, rates and IRS figures against FBR/IRS sources; add a "last verified" comment in `taxRules2026.ts`
- [ ] 2. Show a rates-version label in the UI (e.g. "Rates: Finance Act 2026, verified <date>")
- [ ] 3. Confirm the legal definition of "salary share" for the 75% rule
- [ ] 4. Build Salary Trap + Non-Filer Loss tabs first; IRIS Wealth and IRS Guide are the cut line
- [ ] 5. Make the sample profile hit the 75% trap (Rs 200k/mo + Rs 800k side income)
- [ ] 6. Show the trap as a rupee cost ("side income costs you Rs X extra tax")
- [ ] 7. Plain headline per result and on the PNG card (e.g. "You lose Rs 84,000 a year as a Non-Filer")
- [ ] 8. Write a small assert script for the verification cases, incl. just under/over 75%
- [ ] 9. Confirm Next.js 16.5 / Tailwind 4.3 install cleanly before the build window
- [ ] 10. Test PNG export early; use system or self-hosted fonts inside the card
- [ ] 11. Make read_me.md the public face (live URL + screenshot)
- [ ] 12. Trim duplicate docs (agent.md vs CLAUDE.md pointers) once coding starts
- [ ] 13. Show a "Rs 50k vs Rs 100k vs Rs 200k" quick-compare so judges see slab effects instantly
- [ ] 14. Add a "How we calculated this" expander per result (slab rows used, in plain English)
- [ ] 15. Show filer-benefit total as an "annual savings if you file" figure with a call-to-action checklist
- [ ] 16. Persist inputs in `localStorage` (no backend) so a refresh doesn't wipe the demo; Reset clears it
- [ ] 17. Mobile-first layout; judges often open the link on a phone
- [ ] 18. Accessibility: label every input, 4.5:1 contrast, keyboard-reachable tabs, `aria-live` on results
- [ ] 19. Handle empty/zero/huge inputs with friendly messages instead of NaN or blank cards
- [ ] 20. Urdu/Roman-Urdu labels toggle (optional stretch) for the Problem & Market score
- [ ] 21. Add share-ready PNG sizes (square and story) and a watermark with the app URL
- [ ] 22. Record a 60-second demo video and keep a screenshot in read_me.md as a fallback if Vercel is down
- [ ] 23. Add a "Rates may change" banner and a link to the FBR page for each rate
- [ ] 24. Pitch line for judges: "Rs X lost to the 75% trap and Rs Y lost as a Non-Filer, in 10 seconds"

## Confirmed Requirements (added to PRD / system_design)
- [ ] "Rates may change" banner with per-rate FBR links (`sourceUrl`, `lastVerified` in data contract; fill deep links)
- [ ] Quick-compare Rs 50k / 100k / 200k side by side
- [ ] "How we calculated this" expander (slab rows used)
- [ ] "Savings if you file" figure + filing checklist
- [ ] Adaptive & responsive: 360px to desktop, no horizontal scroll, 44px touch targets

## More Suggestions
- [ ] 25. Take-home breakdown bar (gross, tax, take-home) on the Salary tab; a visual beats a table
- [ ] 26. "What if" slider for side income, with the 75% line marked and the trap flip animated
- [ ] 27. Salary-increase warning: show where a raise pushes you into a higher slab and the real take-home gain
- [ ] 28. Annual vs monthly toggle on every figure
- [ ] 29. Filer-status toggle (Filer / Non-Filer / Late-Filer) driving the whole app, not just one tab
- [ ] 30. Top 3 "money leaks" ranked list on the summary card, largest first
- [ ] 31. Copy-summary-as-text button for WhatsApp sharing, alongside the PNG
- [ ] 32. Dark mode via `prefers-color-scheme`; make sure the PNG card stays light for export
- [ ] 33. Lighthouse pass (performance, accessibility, SEO) before submission; add OG image and meta tags for link previews
- [ ] 34. Print stylesheet so the summary can be saved as PDF
- [ ] 35. Keep a short "Assumptions" panel (resident individual, no deductions or rebates, TY 2026-27) so results are not mistaken for advice
- [ ] 36. Submission checklist: live URL, README with screenshot, demo video, team name, one-liner, no console errors

## Confirmed Requirements, round 2 (PRD items 12-22, system_design 9-14)
- [ ] Take-home bar, What-if slider, Raise warning, Annual/Monthly toggle
- [ ] Filer-status toggle driving all tabs (Late-Filer deferred until rates are sourced)
- [ ] Assumptions panel, Top 3 money leaks, Copy as text
- [ ] Dark mode (PNG card stays light), OG/meta tags, print stylesheet, Lighthouse pass
- [ ] Safari check (macOS + iOS): PNG export double-call, 100dvh, clipboard gesture, 16px inputs

## Build Status (2026-12-16)
- [x] Scaffolded Next.js 16.5.2 + Tailwind 4.3.5 (versions pinned exact), TypeScript strict
- [x] taxRules2026.ts, fbrCalculator.ts, accountingEngine.ts, irsReference.ts, formatCurrency.ts, appState.ts
- [x] `npm run check` (scripts/check.ts): 15 assertions pass, incl. 75.0% boundary and bad inputs
- [x] All four tabs, Header, SummaryCard (PNG, copy text, print), rates banner, assumptions, quick-compare, raise warning, explainer, filer/period toggles, dark mode, localStorage
- [x] `npm run build` and `tsc` clean; no console errors; 360px has no horizontal overflow; PNG export produces an image
- [ ] Not yet tested: real Safari (macOS/iOS), Lighthouse, OG image, Vercel deploy
- [x] All Pakistani rates verified against the Finance Act 2026 and the Income Tax Ordinance (to 30 Jun 2026); see report.md. Electricity doubling resolved (Tenth Schedule r.10(i)). Open: per-rate FBR deep links (see report.md "Rate verification"); non-salaried slabs, 75% wording and electricity boundary still open; per-rate FBR deep links still base URL only
- [x] Late-Filer: not a category in FA 2026 (rule 1A omitted), nothing to build

## Polish + Pakistan-only (2026-12-16)
- [x] UI polish: compact mobile header, collapsible "Rates may change" note, themed slider/selection/scrollbar, drawn 75% tick and legend swatches, no nested cards, redesigned summary card, consistent controls
- [x] Pakistan-only: US IRS tab, `irsReference.ts`, IRS data and all IRS/W-8BEN/W-9 mentions removed from code and docs; disclaimer is now Pakistan-only
- Note: items 13-24 above that mention the IRS tab no longer apply

## Safari + Lighthouse (2026-12-16)
- [x] Lighthouse on the production build (Chrome, headless): mobile 99 / 100 / 96 / 100, desktop 100 / 100 / 96 / 100 (Performance / Accessibility / Best Practices / SEO). CLS 0, mobile LCP 0.8 s, TBT 130 ms. Only failure was a missing favicon (404); fixed with `src/app/icon.svg`.
- [x] OG preview image added (`src/app/opengraph-image.tsx`)
- [x] WebKit (Safari engine via Playwright, iPhone 13 profile and desktop): sample profile, trap, tab switching, no horizontal overflow, inputs 18px (no iOS zoom), all tap targets >= 43px, PNG export renders correctly, zero console errors
- [ ] NOT tested: real Safari on macOS or an iPhone (WebKit on Windows is a close proxy, not the same: iOS clipboard permission, dynamic toolbar, safe areas); Vercel deploy

## Bug-fix pass (2026-12-16)
- [x] Filer toggle now drives the summary card, copy-as-text and the Non-Filer tab message.
- [x] NumField keeps its own text: decimals, caret position and (Wealth tab) negative net worth now work.
- [x] No salary: business slabs, no "75% trap", no fake extra tax.
- [x] Raise warning uses side income, so it matches the take-home card; notes when a raise leaves the trap.
- [x] 75% wording: "75% or less" is the trap, "above the 75% line" is safe; ratio shown to 2 decimals.
- [x] Saved state is rebuilt field by field (`restoreState`), so corrupt storage cannot crash the page.
- [x] Checklist count ignores stale items. `npm run check`: 19 passed.
- Still open: slider rounds side income to Rs 10,000 on touch; tabs lack arrow-key navigation.

## UI redesign: bold fintech (2026-12-16)
- [x] Dark-green ledger band with one huge take-home figure (new `Hero.tsx`); lime = money kept, vermilion = money lost.
- [x] Header toggles and buttons are pills on the band; tabs are a floating segmented control.
- [x] Salary tab: take-home card replaced by the hero; the 75% verdict is its own panel. Non-Filer tab: big total plus per-item bars.
- [x] Bigger, bolder inputs; summary/export card restyled (always light). Dark mode kept (lime accents).
- [ ] Not re-run: Lighthouse, WebKit/Safari pass, real-device check after the redesign.

## Deductions, share link, extra tools, PWA (2026-12-16)
- [x] Deductions: zakat (allowance), donations and pension (credits); teacher rebate shown as ended. Hero and summary show the saving.
- [x] Share link in the URL hash (`#s=`), sanitised on load by `restoreState`; shared-scenario notice; hash removed after load.
- [x] Extra tools tab: gross-up (bisection, exact), bonus calculator, month-by-month slip (July to June).
- [x] How to become a Filer (4 steps, IRIS link), deadline countdown to 30 Sep 2027, .ics reminder download.
- [x] Three one-tap samples; "Nothing leaves your device" badge; footer feedback link (hidden until `FEEDBACK_EMAIL` is set in taxRules2026.ts).
- [x] PWA: manifest, icons 192/512, service worker (production only). Offline use verified in WebKit after a second visit.
- [x] `npm run check`: 29 passed.
- Open: set `FEEDBACK_EMAIL`; first visit is not available offline; real iPhone install test; Lighthouse and Safari re-run.

## Round 5 tools (2026-12-16)
- Added to Extra tools tab via `src/components/MoneyTools.tsx`: profit on savings, invoice helper, foreign remittance, provincial sales tax rate, expense tracker.
- Rates in `src/data/taxRules2026.ts` (SAVINGS_2026, SERVICE_WITHHOLDING_2026, REMITTANCE_LIMIT_2026, SERVICES_SALES_TAX_2026). Logic in `fbrCalculator.ts`. 33 checks pass.
- Open: confirm provincial sales tax rates and registration thresholds against PRA, SRB, KPRA and BRA notices before launch (marked as a shortcut).

## UI redesign 2 (2026-12-16)
- Style: dark green band and lime removed. Warm paper background, white cards, one green accent (green = kept, coral = lost). Dark mode kept, softer green.
- First screen: new `IncomePanel` (Filer/Monthly toggles, salary, side income, samples) beside the live `Hero` result card, so typing starts without scrolling.
- Navigation: five tabs, regrouped. Salary & 75% trap, Salary tools (gross-up, bonus, slip), Freelancers (invoice, sales tax, expenses), Non-Filer loss, Wealth & savings (wealth check, savings profit, remittance). `MoneyTools.tsx` now exports `FreelanceTools` and `SavingsTools`.
- Logic, rates and labels unchanged. Not re-run after this pass: Lighthouse, real Safari, PNG download.
- Colour pass: crisp white and blue. `--accent` blue for buttons, tabs, links, focus; `--tint` light blue result card; green (`--brand`) only on money kept; orange only on money lost. Icons, share image, manifest and exported card header moved to blue.

## Safari (WebKit) + PNG + Lighthouse on the emerald redesign (2026-12-17)
- [x] Lighthouse (production build, Chrome headless): desktop 100 / 100 / 100 / 100; mobile accessibility, best practices, SEO 100, performance 85-99 across runs (TBT noise while other tools ran; the quiet run matched the earlier 99).
- [x] WebKit (Safari engine via Playwright, iPhone 13 profile and desktop 1280): sample profile, all five tabs, no horizontal overflow, inputs 20px (no iOS zoom), blurred bottom tab bar applies, zero console errors, PNG export renders (iPhone 632x1144, desktop 1120x998) with the logo.
- [x] Fixed: Filer/Non-Filer and Monthly/Yearly toggles were 40px; now 44px.
- [ ] Still not tested: real Safari on a Mac or iPhone, Vercel deploy.

## Provincial sales tax on services, rates check (2026-12-17)
- [x] Punjab 16%: confirmed in KPMG "A Brief of Provincial Tax Laws 2026" (Punjab Finance Act 2026: "the standard tax rate of 16% will continue"; 5% concessions on hotels, restaurants, rent-a-car, accountants and others rose to 8%).
- [x] Sindh 15%: confirmed in the same brief (Sindh Finance Act 2026 removed some 8% concessions so 15% applies).
- [x] Khyber Pakhtunkhwa 15%: confirmed in the Act itself, s.9(1) proviso (kpra.gov.pk copy, updated 2024); no 2026 change reported.
- [x] Balochistan 15% (new, was blank): Second Schedule Part B of the 2015 Act; the 2026 brief lists only reduced-rate changes. Less certain: the Act copy is the 2015 text.
- [ ] Islamabad 15%: from secondary sources; the Finance Act 2026 text does not amend the ICT services Ordinance, but the Ordinance itself was not read.
- [ ] Not modelled: reduced rates for specific services (IT, accountants, restaurants), registration thresholds. The app now says so and shows each province's source.

## Where things stand (2026-12-17)
- Built and committed on `main` (latest `1981c2d`): emerald Pakistani redesign, logo, About section, privacy strip, dropdown cards, verified sales-tax rates. 33 checks pass; tsc and build clean.
- Done since the redesign: Lighthouse (desktop 100s, mobile 100/100/100, performance 85-99), WebKit and PNG check. The older "not re-run" notes above are now cleared.
- Open before launch: real Safari or iPhone test; Vercel deploy (needs the team's login); set `FEEDBACK_EMAIL` (never the private team email); reduced sales-tax rates and registration limits; Islamabad law text; tab arrow-key navigation; regenerate DESIGN.md for the logo, privacy strip and dropdown cards.
