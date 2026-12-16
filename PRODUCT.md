# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Repository-derived (CLAUDE.md, product_requirements_document.md), not re-confirmed in the interview:
- Pakistani salaried employees, including those with side income who risk the 75% rule.
- Freelancers and small earners dealing with withholding, invoices and expenses.
- People not on the Active Taxpayers List who want to see what that costs them.
- Hackathon judges (Banao Express 72-Hour Buildathon), who must see the value in about 5 seconds on a laptop or phone.

## Product Purpose

TaxCheck PK is a zero-jargon Pakistani tax and money reality checker. It shows exact FBR take-home pay, catches the salaried side-hustle tax trap (the 75% rule), shows what a Non-Filer loses in withholding, and now also covers salary tools, freelancer invoices, savings profit, foreign remittance and expenses. Success: a person understands what they really keep, and why, in seconds.

## Positioning

Plain-English answers from the Finance Act 2026 (TY 2026-27) with every step shown, no login, no server, no API keys: nothing leaves the device. It models the 75% trap and Non-Filer loss, which generic tax calculators do not.

## Operating Context

Used on phones and laptops, often with a payslip or invoice in hand. Runs fully in the browser (Next.js, deployed on Vercel). Pakistan only, PKR only. State is kept in the browser and can be shared as a link in the URL hash. Installable as a PWA, works offline after one visit.

## Capabilities and Constraints

- Tabs: Salary & 75% trap, Salary tools (gross-up, bonus, slip), Freelancers (invoice, sales tax, expenses), Non-Filer loss, Wealth & savings.
- Rates live only in `src/data/taxRules2026.ts`, verified against the Finance Act 2026 and the Income Tax Ordinance. Provincial sales tax rates and thresholds are unverified and marked as such.
- Header must keep "Try Sample Profile" and "Reset"; results must keep "Download Summary Card" (PNG via html-to-image).
- No external APIs, backend, database, login or AI keys.
- Mandatory disclaimer footer. Educational estimate, not tax advice.
- Open: the feedback email is intentionally empty; the app name is intentionally unchanged (TaxCheck PK).

## Brand Commitments

Name stays TaxCheck PK. Copy stays plain, zero-jargon English. Team A2.

## Evidence on Hand

Verified rate tables and source notes in `report.md` and `src/data/taxRules2026.ts`. Three synthetic sample profiles (labelled as samples). No real user data, testimonials or usage numbers exist; none may be invented.

## Product Principles

1. The answer first: the number the person cares about is visible before any explanation.
2. Plain words over tax jargon, and every figure shows how it was reached.
3. Calm, not alarming: tax is a normal thing to understand, not a threat.
4. Private by design: nothing is sent anywhere, and the interface says so.
5. Honest about limits: unverified rates are labelled, never presented as fact.

## Accessibility & Inclusion

Phone-first legibility: inputs at 18px (iOS does not zoom), touch targets of at least 44px, readable contrast in light and dark. Not interview-confirmed beyond the user's own request that it not be hard to read on a phone.

The user said a polished result would feel wrong if it looks like a bank or a template, or is too busy or dense.
