# TaxCheck PK (Team A²)

A zero-jargon Pakistani tax reality checker that calculates exact FBR take-home pay, catches the salaried side-hustle tax trap, and shows how much money you lose as a Non-Filer in 10 seconds.

Built for the **Banao Express 72-Hour Buildathon** (**Thu Dec 17, 10:00 PM – Sun Dec 20, 2026, 10:00 PM PKT**).

## Key Features (Zero API Keys, Zero Login)
- **Salary & 75% Side-Hustle Trap:** Computes progressive Tax Year 2026–27 (Finance Act 2026) salaried tax and flags when non-salary income pushes salary share to 75% or lower (switching taxable income to non-salaried slabs).
- **Filer vs. Non-Filer Loss Calculator:** Compares withholding and transaction costs (daily cash withdrawals over Rs 50,000, bank profit, dividends, electricity bills >= Rs 25,000/month, and property transfers).
- **IRIS Wealth Reconciliation & Filing Check:** Reconciles opening net worth, net inflows, estimated personal expenses, and closing net worth (`unreconciledDelta`) alongside a filing document checklist.
- **1-Click Judge Demo & PNG Export:** Includes **Try Sample Profile**, **Reset**, and **Download Summary Card** (`html-to-image`).

## Tech Stack
- **Next.js 16.5** (App Router, TypeScript) + **Tailwind CSS v4.3** + `lucide-react` + `html-to-image`
- **Design & Engineering Workflow:** Hallmark, Watermelon UI (`ui.watermelon.sh`), Impeccable, Ponytail, and Karpathy guidelines
- **Hosting:** Vercel

## Disclaimer
Educational & estimation tool based on Pakistan Finance Act 2026 (TY 2026–27) FBR/IRIS rules; not formal tax, legal, or accounting advice.