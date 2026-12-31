# Project status

December 31 automation — Added publication to deploy after main passes CI. An isolated Git index listed only the 19 built files including .htaccess. Verify the first Actions run and Hostinger staging connection before relying on automatic updates.

December 31 local update — Replaced the hero portrait and used a square crop on narrow layouts. `npm run check` and `npm run build` exited 0. Default preview failed (port 4322 occupied). `npm run test:e2e -- --config playwright.photo.config.ts` exited 0 with 14/14 passing using a temporary static server on 4397. Refresh staging from the latest dist.

**December 28, 2026 · Milestone 1 verified on staging. Production cutover pending.**

David uploaded the Astro build to [Hostinger staging](https://staging.webwithdave.com/). The served homepage matched local build output at the `b6fc5cf` checkpoint. [Production](https://webwithdave.com/) still runs WordPress.

**Local update after staging** — David confirmed Web With Dave 2.0 and Versalo are complete. Both cards now describe the projects and stacks. Versalo links to the verified demo and repository. Diagnostics, build and 13 browser tests passed locally. Refresh staging with the new build before release.

Local contact update — Added LinkedIn alongside email. Diagnostics and build exited 0 and 14/14 local Chromium tests passed. Staging still needs the updated build.

## Verified

- David approved the homepage visuals, résumé entries, email contact, and production domain. See [decisions D08–D11](DECISIONS.md).
- `npm run check` and `npm run build` exited 0. The standard local Playwright preview encountered a port conflict. An isolated static server and the later Hostinger staging run each passed 13/13 Chromium tests. See [QA results](QA_REPORT.md).
- The [WordPress baseline](CASE_STUDY.md) includes mobile and desktop Lighthouse results. Original captures remain local pending privacy review.

Documentation review — The local Markdown link check verified 77 references against tracked paths and headings. It and `git diff --check` exited 0. No application code changed.

## Next actions

1. Restrict staging access. The December 28 check found public access and crawlable output.
2. Review the [legacy routes](evidence/before/README.md), especially `/es/` and `/30-second-pitch/`. Check Search Console if available.
3. Verify the WordPress backup and restoration procedure, review host redirects, and obtain David’s approval before cutover. Track these steps in the [release checklist](RELEASE_CHECKLIST.md).

Earlier recovery, remediation, and test details are in the [work log](AI_WORKFLOW.md).
