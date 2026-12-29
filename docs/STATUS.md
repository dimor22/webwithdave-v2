# Project status

## Milestone 1 — QA and release preparation

Recovered December 26, 2026. Release remains blocked. The working tree was clean at the start of recovery. Local `main` and `origin/main` matched at `a5bde72` after the push. The backup branch preserves `cbea6b7`.

## Before remediation at a5bde72

- `git diff --exit-code cbea6b7 HEAD -- src public tests package.json package-lock.json .github astro.config.mjs playwright.config.ts` and `diff -qr dist /private/tmp/wwd-recovery.jDDaZC/dist` both exited 0. The workflow documentation merge preserved the tested implementation and the current build matches the recovered output.
- Previous local `npm run check` and `npm run build` exited 0. Standard Playwright preview startup failed during recovery. The isolated rerun with server reuse passed 7/7. See [the work log](AI_WORKFLOW.md) for the command and limitations.
- Verified locally at normal text size across 320, 390, 768 and 1440px in both themes. English root, project labels, navigation, theme persistence, skip-link focus and reduced motion have browser coverage. The contact test verifies absence of a contact route.
- [GitHub Actions run 1](https://github.com/dimor22/webwithdave-v2/actions/runs/52064317136) passed on `a5bde72`, including clean install, Chromium setup, diagnostics, build and the standard `npm run test:e2e` command.

## Current local checkpoint

H-01 through H-05 are resolved locally. David approved email-only contact and five roles plus four education and certification entries. See [decisions D08–D09](DECISIONS.md) and the [QA report](QA_REPORT.md). Remediation committed in 1b762f0.

- `npm run check`, `npm run build` and `npm run test:e2e -- --config /private/tmp/wwd-fix.LtLzfA/preview.cjs` exited 0. All 13 tests passed on the running preview. Both mailto destinations were checked without sending email.
- Chromium and axe covered both themes, four widths and two text sizes. CI and archived Lighthouse reports cover the prior build.

Hero copy revised December 28. `npm run check` and `npm run build` exited 0.

December 28 — David’s supplied portrait replaces the hero placeholder. `npm run check`, `npm run build` and a targeted Chromium check exited 0.

David accepted the homepage at c9ae1f8. Added favicon and sharing card locally. Check and both builds exited 0, with asset checks in QA_REPORT.md.

December 28 — Canonical and social URLs, sitemap, robots.txt and www redirect prepared locally. npm run check and npm run build exited 0. Standard Playwright startup failed, then 13/13 passed on an isolated static server.

December 28 — WordPress baseline captured. Public curl checks, visible Chrome screenshots and cache-cleared Lighthouse script exited 0. Headless audits failed (403). See [results](CASE_STUDY.md) and [URL inventory](evidence/before/README.md). Raw evidence is local only.

## Next action

Resolve legacy routes, especially /es/ and /30-second-pitch/, and verify indexing if Search Console access is available. Prepare protected staging, backup and rollback before cutover.
