# CLAUDE.md — TaxCheck PK (Team A²)

## 1. Mission, Build Window & Execution Rules
- **Project:** **TaxCheck PK** — Zero-Jargon Pakistani Tax & Accounting Reality Checker (Team **A²**)
- **Hackathon:** Banao Express 72-Hour Buildathon (**Thu Dec 17, 10:00 PM – Sun Dec 20, 2026, 10:00 PM PKT**)
- **Official One-Liner:** *"A zero-jargon Pakistani tax reality checker that calculates exact FBR take-home pay, catches the salaried side-hustle tax trap, and shows how much money you lose as a Non-Filer in 10 seconds."*
- **Judging Rubric (100 pts):** Execution (30), Problem & Market (20), Originality (20), Design (20), Potential (10).

### Karpathy + Ponytail Engineering Discipline
- **Think Before Coding:** Surface assumptions explicitly, present real ambiguities instead of guessing silently, and verify edge cases before writing UI code.
- **Simplicity First & Ponytail Scope:** Write the smallest complete code that works. **ZERO** external APIs, AI API keys, backend servers, databases, or login walls. No speculative abstractions, wrappers, or unrequested features.
- **Surgical Changes:** Modify only files needed for the task; keep `src/data/taxRules2026.ts` as the single source of truth for rates; clean up unused code you introduce; mark any necessary shortcut with `// shortcut: <limit>, <when to upgrade>`.

### Design Workflow (Hallmark + Watermelon UI + Impeccable)
- **Hallmark:** Plan layout rhythm and visual hierarchy first so pages avoid generic AI layouts.
- **Watermelon UI (`ui.watermelon.sh` / MCP):** Pull clean pre-built React + Tailwind UI blocks where helpful instead of hand-coding basic widgets from scratch.
- **Impeccable:** Audit spacing, contrast, responsive layout, and plain-language labels to strip clutter and AI clichés.

### 5-Second Judge Flow
- Open directly into the active calculator (no login wall).
- Top header includes **"Try Sample Profile"** and **"Reset"**.
- Result views include **"Download Summary Card"** to export a PNG snapshot via `html-to-image`.

---

## 2. Stack & File Structure
- **Tech Stack:** Next.js 16.5 (App Router, TypeScript `strict: true`) + Tailwind CSS v4.3 + `lucide-react` + `html-to-image`, deployed on Vercel (`vercel.app`).

```text
src/
├── app/
│   ├── layout.tsx              # Fonts, metadata, layout shell, mandatory disclaimer footer
│   ├── page.tsx                # Single-screen tabbed workspace + Sample Profile & Reset state
│   └── globals.css             # Tailwind v4.3 setup + export-safe card styles
├── components/
│   ├── Header.tsx              # App title, "Try Sample Profile", "Reset"
│   ├── SalaryTrapTab.tsx       # Monthly salary, side income, 75% rule bar, slab & credit math
│   ├── NonFilerLossTab.tsx     # Filer vs. Non-Filer withholding & transaction loss calculator
│   ├── IrisWealthTab.tsx       # IRIS wealth reconciliation, revenue vs. capital, doc checklist
│   └── SummaryCard.tsx         # Summary readout + PNG export via html-to-image
├── data/
│   └── taxRules2026.ts         # Single source of truth for Finance Act 2026 (TY 2026–27)
└── utils/
    ├── fbrCalculator.ts        # Pure slab, 75% rule, and withholding comparison helpers
    ├── accountingEngine.ts     # Revenue vs. capital, tax vs. credit vs. surcharge, wealth delta
    └── formatCurrency.ts       # Consistent PKR (`Rs ...`) and USD (`$...`) formatting
```

---

## 3. Related Docs
- `agent_blueprint.md` — FBR/IRIS playbook, slabs, benchmarks, disclaimer, verification checks.
- `system_design.md` — data contracts, calculation logic, verification cases (canonical).
- `product_requirements_document.md`, `architecture_guide.md`, `code_style_guide.md`, `security_policy.md`, `read_me.md`.
