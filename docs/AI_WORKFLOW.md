# AI-assisted engineering workflow

David approved the design, provided the portrait and career content, selected email contact, and deployed the build to staging. Codex assisted with planning, implementation, browser checks, and evidence collection. David retains production release authority.

## Roles

| Role | Responsibility | Human validation |
|---|---|---|
| Architect | Scope, architecture, requirements, risks | Review and approve the implementation plan before coding |
| Designer | Stitch concept and shared dark/light design system | David approved the four English-first MVP screens |
| Developer | Astro components, themes, content, and essential tests | Implemented the M1 application and ran local checks; final human content/release review remains pending |
| Reviewer | QA, accessibility, SEO, performance | WordPress baseline and staging Chromium checks complete. Screen reader testing and post-launch measurements remain open. |

## Initial planning decisions

See the [decision log](DECISIONS.md) for subsequent approvals.

| Decision | Rationale | Status |
|---|---|---|
| Single-page MVP | Timeboxed recruiter-facing release | Approved scope |
| Astro static output, TypeScript, Tailwind CSS | Content-led site with low runtime/backend complexity | Implemented for M1; static output contains no server runtime |
| English at `/`, Spanish later at `/es/` | Launch language and future localization plan | Approved requirement; Spanish translation not in MVP |
| Shared light/dark theme tokens | Consistent components and user theme preference | Implemented with system default, saved preference, and an early theme bootstrap |
| Clearly marked project status and factual safeguards | Accuracy and credibility | Approved requirement |
| Preserve production WordPress during build/staging | Protect live site and provide rollback | Required; no production changes made |
| Omit unverified copy and contact routes | Avoid fabricated public claims or dead links | Initially missing. David later supplied email, career details, and canonical host. Rollback remains unverified. |

## Work log

| Step | Date | Tool/agent | Actual output | Human review / evidence |
|---|---|---|---|---|
| Planning and baseline | 2026-12-26 | Repository documentation and browser baseline recorded in `CASE_STUDY.md` | Read project scope and qualitative legacy-site observations | Performance, indexing, and conversion metrics remain unverified |
| Design | 2026-12-26 | Google Stitch MCP V2 | Created and updated shared design system in project `11096062695745982591`; generated English-first mobile/desktop dark/light MVP screens. Earlier Spanish-first concepts remain preserved as references. | David approved the four MVP screens. Exact approved IDs are in `DESIGN.md`; older nodes are explicitly superseded. |
| Architecture review | 2026-12-26 | Copilot SDK in VS Code, workspace read-only inspection, GitKraken MCP, Google Stitch MCP | Read README and all five project docs; inspected the docs-only repository and confirmed `main` was clean/up-to-date before documentation edits; retrieved Stitch project/design system and verified approved vs. superseded node IDs; revised `IMPLEMENTATION_PLAN.md` into the approved 2–3 hour production-MVP milestone and a post-launch enhancements milestone. Current worktree changes are limited to the requested documentation files. | Planning only. No application code, dependencies, migrations, production WordPress changes, tests, or deployment performed. Architecture and milestone approach approved; Developer handoff is limited to Milestone 1. Implementation has not started. |
| Implementation | 2026-12-26 | Copilot Developer, Google Stitch MCP V2, npm, local Chromium/Playwright | Built the static Astro/TypeScript/Tailwind homepage with centralized English content, the approved responsive structure and tokens, self-hosted licensed fonts, light/dark preference, accessible menu, metadata, seven smoke tests, and a single-job CI workflow. Public links, unverified biography/education details, and unsupported project claims were intentionally omitted. | Implemented only within David's M1 handoff. Reviewed the four source HTML files and design system; visually inspected local light-mode captures at 390px and 1440px during implementation. Contact/content/canonical-host gates remain unresolved; no production or staging deployment. |
| Essential validation | 2026-12-26 | Local npm, Astro, Playwright, Git | `npm install` and then clean `npm ci` succeeded; `npm run check` reported 0 errors, 0 warnings, 0 hints across 18 files; `npm run build` produced one static `/index.html`; `npm run test:e2e` passed all 7 tests, including 320/390/768/1440px overflow checks, menu/keyboard, system/manual theme persistence, metadata/fonts, reduced motion, project status, and contact-route withholding. `git diff --check` passed. `npm audit --omit=dev` found 0 vulnerabilities because the static site has no runtime dependencies. | Intermediate runs caught and fixed a 768px portrait-frame overflow and a dynamic mobile-menu locator issue. The first preview attempt collided with port 4321 already used by another local project; tests now use a strict dedicated port. GitHub Actions was added but not executed on GitHub. |
| Dependency audit | 2026-12-26 | npm audit | Full `npm audit` reports 5 transitive findings (3 moderate, 2 high) through Astro's SVG optimizer dependencies (`css-select`, `css-what`, and `domutils`); the runtime-only audit is clear. | Did not force npm's suggested downgrade to Astro 5.15.9; that version has additional Astro advisories. This static build does not process user-supplied SVGs and the generated site has no Node runtime, but the build-tool alerts remain unresolved and need review before release. |
| Time spent | 2026-12-26 | Local implementation session | Approximately 1 hour 2 minutes elapsed from the logged implementation start (20:49:53 CST) through final local validation and code commit (21:52:07 CST). | The 2–3 hour target was not treated as a release deadline because verified contact, biography/education facts, host access, and rollback preflight were not ready. |
| Release QA | Pending | Not performed | No staging or production build has been tested with a confirmed canonical host; no sitemap/robots URL or contact route is emitted without verified inputs. | Keyboard/focus and reduced motion received essential browser coverage, but independent accessibility review, full manual assistive-technology QA, Lighthouse, backup/rollback, hosting, and production verification remain outstanding. |

## Architecture plan

The approved architecture and revised two-milestone sequence are documented in [IMPLEMENTATION_PLAN.md](IMPLEMENTATION_PLAN.md). Milestone 1 application code and local checks are complete, but this is not yet a production-ready release: verified contact details, career/education facts, a canonical host, hosting access, and a confirmed WordPress backup/rollback path are missing. Architecture approval does not authorize production deployment or changes to WordPress/DNS.

## Evidence and reporting rules

- Do not claim a build, type-check, Playwright test, accessibility audit, Lighthouse score, performance improvement, contact submission, or deployment unless it was actually run and recorded.
- Do not publish unverified employment dates/titles/contributions, credential names, metrics, testimonials, contact URLs, private client details, or fabricated assets.
- Keep deployment and any action affecting the existing WordPress site behind explicit approval; preserve backups and rollback options.

## QA recovery — December 26, 2026

Codex used `project-resume` to reconcile the local implementation with the merged workflow documents. The [checkpoint](STATUS.md) records the comparison and release gates. No application changes were made during recovery.

The repository marker showed a failed run with no failed test IDs. In an isolated copy, `npm run test:e2e` exited 1 during preview startup. After verifying that the preview on port 14322 served the built homepage, `npm run test:e2e -- --config recovery.config.ts` exited 0 with all seven tests passing. The temporary configuration changed the port and allowed reuse of the running preview. Additional Chromium and axe checks identified mobile text resizing and theme labeling issues.

Recovered Lighthouse 13.8.0 mobile and desktop JSON reports in `/private/tmp/wwd.3Gurda/` measured localhost only. Both scored 100 performance, 100 accessibility, 96 best practices and 100 SEO. Fresh 390px and 1440px captures in both themes remain in `/private/tmp/wwd-recovery.jDDaZC/`. These temporary files need review before publication. No legacy comparison or production performance claim is supported.

## Audit-only review — December 26, 2026

Codex applied `project-qa` to the unchanged build at `a5bde72`. Reused successful CI and prior measurements. Focused Chromium, keyboard, axe, contrast and layout checks uncovered a tablet hero failure missed by page-width assertions. Reviewed and copied the local evidence from temporary storage into the repository. The [QA report](QA_REPORT.md) records limitations and proposed corrective scope. David's approval is pending. No application changes or external publication.

## Approved accessibility remediation

David approved H-01 through H-03 and regression coverage. Codex used `project-develop` to reproduce the failures, allow the header and tablet hero to reflow, and give the theme toggle a localized stable name with a separate pressed state. The [QA report](QA_REPORT.md) records the local checks and reviewed retest captures. No public content, deployment or CI configuration changes were made.

## Public content and contact remediation

Codex used `project-develop` to compare the developer résumé entries and implement David's explicit email-only and publication choices. The contact and employment tests now verify the approved destinations, roles, dates and credential statuses. No résumé files or phone numbers were added. The [QA report](QA_REPORT.md) records local results and limits.

On December 28, Codex revised the English hero headline and summary at David’s request and checked the generated homepage.

December 28 — Codex integrated David’s supplied PNG using Astro Image and removed the placeholder styles and locale field.

December 28 — Codex created favicon variants and rendered a typographic sharing card with local Chromium. Added conditional social metadata and checked both build modes. No publication.

December 28 — Codex applied David’s apex domain choice, prepared www redirection and verified generated SEO files and browser regressions locally.

December 28 — Codex captured the public WordPress baseline with curl, Playwright and Lighthouse, excluded browser-check responses and warm-cache runs, and documented eight public routes. Raw images and reports remain local pending David’s review. No production changes.

Codex checked David’s Hostinger staging upload on December 28 using public HTTPS reads and the existing Chromium suite. No hosting settings changed.

Codex refreshed the repository README and release records for the verified staging checkpoint, separated historical findings from current results, and checked local Markdown links against tracked files.

David confirmed both completed projects. Codex checked the Versalo README and public destinations, updated the cards and tests, and verified the local build.

David supplied his LinkedIn profile. Codex added the inline logo, hover and focus effects, reduced-motion behavior and Chromium coverage.

David supplied the replacement portrait. Codex updated the Astro image widths and narrow-screen crop and verified the build with Chromium.

David approved GitHub Actions publishing. Codex extended validation to publish the tested static files to deploy with a separate write-enabled job.
