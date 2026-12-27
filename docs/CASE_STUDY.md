# Case study — Web With Dave 2.0

## Baseline: December 26, 2026

URL: https://webwithdave.com/

The legacy homepage was successfully loaded in a remote Chrome browser on December 26. Its accessible content showed:
- Hero: "DAVID LOPEZ" and "Let's get your website up and running!"
- Skills sections (frontend, backend, design, project tools, WordPress plugins).
- Employment experience in a carousel, education, services, family/personal introduction.
- A contact form with name, email, and message fields; submission was not tested.
- WordPress-related markup, including a Contact Form 7 container and WordPress skip-link target.
- No dedicated AI development or selected project section was visible in the homepage content.

An earlier web retrieval tool could not retrieve the www/non-www URLs or robots.txt; that is not proof of downtime or search-engine exclusion. Remote browser access succeeded. Search Console, sitemap, indexing, and firewall behavior remain unverified.

This is a qualitative baseline, not a performance audit. Legacy page source, assets, visual screenshots and Lighthouse reports have not yet been archived in this repository.

## Problem

The existing site describes general web development services and experience. The proposed redesign prioritizes proof of current engineering capabilities and a clear recruiter path.

## Solution

An English-first Astro static implementation now uses shared light/dark tokens, a centralized typed content module, responsive sections, an AI-assisted engineering workflow with a human review gate, project status badges, and accessible navigation. The local build includes five approved roles, four education and certification entries, and a direct email contact link. See the [QA report](QA_REPORT.md) for current checks and historical local evidence.

The local build and essential Playwright checks are recorded in [AI_WORKFLOW.md](AI_WORKFLOW.md). The implementation has not been deployed; production WordPress and DNS remain untouched.

## Evidence

Add real screenshots and lighthouse reports under the evidence directories. Use identical URLs/conditions (production where possible), viewports and measurement methods for both versions.

| Metric | Legacy | Redesign | Delta |
|---|---|---|---|
| Mobile performance | Pending | Pending | Pending |
| Desktop performance | Pending | Pending | Pending |
| Mobile accessibility (Lighthouse) | Pending | Pending | Pending |
| Mobile best practices | Pending | Pending | Pending |
| Mobile SEO | Pending | Pending | Pending |
| LCP (lab, ms) | Pending | Pending | Pending |
| CLS (lab) | Pending | Pending | Pending |
| TBT (lab, ms) | Pending | Pending | Pending |
| Transfer size (KB, same conditions) | Pending | Pending | Pending |

Lighthouse lab results vary by environment and are not real-user field data. Accessibility scores are not a substitute for keyboard and assistive-technology testing. Conversion impact requires real usage data and cannot be inferred from this comparison.

### Screenshots (pending)

- Before: desktop and mobile, entire page.
- After: desktop and mobile in both light and dark modes.
- Store screenshots in matching directories and insert Markdown images here after they exist.
- Review all images before public publication; exclude any private or unapproved content.

## Outcome and lessons

Local preview measurements predate the content updates. Production deployment, matched before/after measurements and email delivery remain unverified. No performance, accessibility-score, or conversion improvement is claimed. Record release evidence and any later measurements only after they are actually collected; see [AI_WORKFLOW.md](AI_WORKFLOW.md) for the current checks and blockers.
