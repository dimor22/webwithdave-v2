# Migrating Web With Dave from WordPress to Astro

**Staging verified, production comparison pending.** The new portfolio puts projects and experience ahead of the previous services pitch. The migration also changes how visitors make contact and leaves a Spanish homepage to account for before launch.

## Baseline: December 26, 2026

URL: https://webwithdave.com/

The legacy homepage was successfully loaded in a remote Chrome browser on December 26. Its accessible content showed:
- Hero: "DAVID LOPEZ" and "Let's get your website up and running!"
- Skills sections (frontend, backend, design, project tools, WordPress plugins).
- Employment experience in a carousel, education, services, family/personal introduction.
- A contact form with name, email, and message fields; submission was not tested.
- WordPress-related markup, including a Contact Form 7 container and WordPress skip-link target.
- No dedicated AI development or selected project section was visible in the homepage content.

The December 28 follow-up captured the rendered homepage and audited public routes. See the [URL inventory and measurement method](evidence/before/README.md). Search Console indexing remains unverified.

## Problem

The existing site describes general web development services and experience. The proposed redesign prioritizes proof of current engineering capabilities and a clear recruiter path.

## Solution

An English-first Astro static implementation now uses shared light/dark tokens, a centralized typed content module, responsive sections, an AI-assisted engineering workflow with a human review gate, project status badges, and accessible navigation. The local build includes five approved roles, four education and certification entries, and a direct email contact link. See the [QA report](QA_REPORT.md) for current checks and historical local evidence.

David deployed the build to Hostinger staging. All 13 [browser tests](QA_REPORT.md) passed there, including keyboard navigation, theme persistence, and contact destinations. WordPress remains in production.

## Evidence

December 28, 2026, around 19:04 Managua time. One cache-cleared Lighthouse run per profile after the browser check. Raw reports and screenshots are held locally pending privacy review.

| Metric | WordPress mobile | WordPress desktop | Astro mobile | Astro desktop |
|---|---:|---:|---:|---:|
| Performance | 72 | 71 | Pending | Pending |
| Accessibility | 97 | 97 | Pending | Pending |
| Best practices | 96 | 100 | Pending | Pending |
| SEO | 92 | 92 | Pending | Pending |
| LCP (ms) | 8544 | 2732 | Pending | Pending |
| CLS | 0 | 0.142 | Pending | Pending |
| TBT (ms) | 0 | 0 | Pending | Pending |
| Transfer (decimal KB) | 1394.6 | 1605.1 | Pending | Pending |
| Requests | 77 | 77 | Pending | Pending |

Lighthouse lab results vary by environment and are not real-user field data. Accessibility scores are not a substitute for keyboard and assistive-technology testing. Conversion impact requires real usage data and cannot be inferred from this comparison.

### Screenshots

- Full-page originals are in `docs/evidence/before/desktop.png` and `mobile.png`.
- After: desktop and mobile in both light and dark modes.
- Use the [same measurement procedure](evidence/before/README.md) after cutover.
- Review all images before public publication; exclude any private or unapproved content.

## Outcome and lessons

Local preview measurements predate the content updates. Production deployment, matched before/after measurements and email delivery remain unverified. No performance, accessibility-score, or conversion improvement is claimed. Record release evidence and any later measurements only after they are actually collected; see [AI_WORKFLOW.md](AI_WORKFLOW.md) for the current checks and blockers.
