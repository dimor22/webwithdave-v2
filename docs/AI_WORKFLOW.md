# AI-assisted engineering workflow

The purpose of this log is to demonstrate an intentional, verifiable process—not to claim that AI did work it did not perform. Record actual tools, outputs, human review, and what was not tested.

## Roles

| Role | Responsibility | Human validation |
|---|---|---|
| Architect | Scope, architecture, requirements, risks | Review and approve the implementation plan before coding |
| Designer | Stitch concept and shared dark/light design system | David approved the four English-first MVP screens |
| Developer | Astro components, themes, tests | Not started; inspect changes, run checks, validate behavior |
| Reviewer | QA, accessibility, SEO, performance | Not started; inspect evidence and verify fixes |

## Decision log

| Decision | Rationale | Status |
|---|---|---|
| Single-page MVP | Timeboxed recruiter-facing release | Approved scope |
| Astro static output, TypeScript, Tailwind CSS | Content-led site with low runtime/backend complexity | Required by project brief; implementation pending |
| English at `/`, Spanish later at `/es/` | Launch language and future localization plan | Approved requirement; Spanish translation not in MVP |
| Shared light/dark theme tokens | Consistent components and user theme preference | Approved requirement; implementation pending |
| Clearly marked project status and factual safeguards | Accuracy and credibility | Approved requirement |
| Preserve production WordPress during build/staging | Protect live site and provide rollback | Required; no production changes made |

## Work log

| Step | Date | Tool/agent | Actual output | Human review / evidence |
|---|---|---|---|---|
| Planning and baseline | 2026-12-26 | Repository documentation and browser baseline recorded in `CASE_STUDY.md` | Read project scope and qualitative legacy-site observations | Performance, indexing, and conversion metrics remain unverified |
| Design | 2026-12-26 | Google Stitch MCP V2 | Created and updated shared design system in project `11096062695745982591`; generated English-first mobile/desktop dark/light MVP screens. Earlier Spanish-first concepts remain preserved as references. | David approved the four MVP screens. Exact approved IDs are in `DESIGN.md`; older nodes are explicitly superseded. |
| Architecture review | 2026-12-26 | Copilot SDK in VS Code, workspace read-only inspection, GitKraken MCP, Google Stitch MCP | Read README and all five project docs; inspected the docs-only repository and confirmed `main` was clean/up-to-date before documentation edits; retrieved Stitch project/design system and verified approved vs. superseded node IDs; revised `IMPLEMENTATION_PLAN.md` into the approved 2–3 hour production-MVP milestone and a post-launch enhancements milestone. Current worktree changes are limited to the requested documentation files. | Planning only. No application code, dependencies, migrations, production WordPress changes, tests, or deployment performed. Architecture and milestone approach approved; Developer handoff is limited to Milestone 1. Implementation has not started. |
| Implementation | Pending | Not started | No application files changed | Milestone 1 Developer handoff instructions prepared |
| QA and deployment | Pending | Not started | No build/test/deployment evidence exists | Record only after actual checks and explicit release approval |

## Architecture plan

The approved architecture and revised two-milestone sequence are documented in [IMPLEMENTATION_PLAN.md](IMPLEMENTATION_PLAN.md). The Developer handoff is scoped to the production-ready MVP; implementation has not started. Architecture approval does not authorize production deployment or changes to WordPress/DNS.

## Evidence and reporting rules

- Do not claim a build, type-check, Playwright test, accessibility audit, Lighthouse score, performance improvement, contact submission, or deployment unless it was actually run and recorded.
- Do not publish unverified employment dates/titles/contributions, credential names, metrics, testimonials, contact URLs, private client details, or fabricated assets.
- Keep deployment and any action affecting the existing WordPress site behind explicit approval; preserve backups and rollback options.
