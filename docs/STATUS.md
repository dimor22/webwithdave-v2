# Project status

## Milestone 1 — QA and release preparation

Recovered December 26, 2026. Release remains blocked. The working tree was clean at the start of recovery. Local `main` and `origin/main` matched at `a5bde72` after the push. The backup branch preserves `cbea6b7`.

## Before remediation at a5bde72

- `git diff --exit-code cbea6b7 HEAD -- src public tests package.json package-lock.json .github astro.config.mjs playwright.config.ts` and `diff -qr dist /private/tmp/wwd-recovery.jDDaZC/dist` both exited 0. The workflow documentation merge preserved the tested implementation and the current build matches the recovered output.
- Previous local `npm run check` and `npm run build` exited 0. Standard Playwright preview startup failed during recovery. The isolated rerun with server reuse passed 7/7. See [the work log](AI_WORKFLOW.md) for the command and limitations.
- Verified locally at normal text size across 320, 390, 768 and 1440px in both themes. English root, project labels, navigation, theme persistence, skip-link focus and reduced motion have browser coverage. The contact test verifies absence of a contact route.
- [GitHub Actions run 1](https://github.com/dimor22/webwithdave-v2/actions/runs/52064317136) passed on `a5bde72`, including clean install, Chromium setup, diagnostics, build and the standard `npm run test:e2e` command.

## Current local checkpoint

H-01 through H-05 are resolved locally. David approved email-only contact and five roles plus four education and certification entries. See [decisions D08–D09](DECISIONS.md) and the [QA report](QA_REPORT.md). Changes are uncommitted.

- `npm run check`, `npm run build` and `npm run test:e2e -- --config /private/tmp/wwd-fix.LtLzfA/preview.cjs` exited 0. All 13 tests passed on the running preview. Both mailto destinations were checked without sending email.
- Chromium and axe covered both themes, four widths and two text sizes. CI and archived Lighthouse reports cover the prior build.

Hero copy revised December 28. `npm run check` and `npm run build` exited 0. Review headline wrapping during visual QA.

December 28 — David’s supplied portrait replaces the hero placeholder. `npm run check`, `npm run build` and a targeted Chromium check exited 0. Review the crop during visual QA.

## Next decision

Review remaining visual differences and the favicon, then confirm hosting and canonical URL. Legacy baseline, staging, SEO checks, backup and rollback verification remain open. Follow the [release checklist](RELEASE_CHECKLIST.md) before any separately authorized deployment.
