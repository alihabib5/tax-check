---
name: release-review
description: Review TaxCheck PK before a merge or release. Use when asked to check, review or prepare a release. Runs the project's own checks, reviews the diff for the risks listed here, and stops before any deployment.
---

# Release review: TaxCheck PK

Input: a branch or commit to compare with (default `origin/main`).

## Steps

1. Run `git status --short` and `git diff <base>...HEAD`. Name any uncommitted files; they are not part of the release.
2. Run the checks:

   ```
   npm run verify
   ```

3. Review the diff for the risks below, and for secrets or personal data. Give a secret's file and line, never its value.
4. Report findings by severity with file and line, then each command with its real result. List skipped checks as not checked.

## Look closely at

- `src/data/taxRules2026.ts`: every changed rate or limit needs an official source and a check in `scripts/check.ts`.
- Exact boundaries: the 75% salary share, slab edges, and zero, empty or huge inputs.
- Shared links and saved state from older versions must still open (`src/utils/appState.ts`, `src/utils/shareLink.ts`).

## Limits

- Stop after the report. Pushing, deploying, migrations and messages each need the user's go-ahead.
- If a check fails, report the output. Do not skip the test or loosen it.
- To remove this skill, delete this folder. Nothing runs it automatically.
