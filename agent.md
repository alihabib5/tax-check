# Agent Guide — TaxCheck PK

Read first: CLAUDE.md (rules) and agent_blueprint.md (full tax playbook and verification checks).
Source of truth: rates live only in `src/data/taxRules2026.ts`; logic is pure in `src/utils/`.
Constraints: no APIs, keys, backend, database or login; smallest complete code; surgical edits; `// shortcut: <limit>, <when to upgrade>` for shortcuts.
Done means: verification cases in system_design.md pass and `npm run build` is clean.
Known doc conflicts to resolve before coding: see report.md.
