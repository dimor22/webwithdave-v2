# Project brief

## Objective

Ship a credible, recruiter-friendly portfolio in a three-hour target timebox, demonstrating how an experienced developer uses AI-assisted design, architecture, implementation, and quality assurance without sacrificing human judgment.

## Scope

Build a single-page responsive portfolio using Astro, TypeScript, Tailwind CSS, and shared light/dark design tokens. Default to the system theme; retain an explicit user preference. Favor premium tech minimalism: strong typography, midnight navy/off-white surfaces, restrained blue/teal accents, and subtle motion with reduced-motion support.

### Mobile-first and multilingual requirements

- Design for smartphones first, starting with the dark 390px mobile concept, then light mobile, desktop dark, and desktop light. Support widths from 320px upward, with comfortable touch targets (44px where practical), clear hierarchy, fast loading, no horizontal overflow and no hover-only interactions.
- Launch in English at `/`. Plan Spanish at `/es/` for a later release using Astro internationalization, shared components, centralized translation dictionaries/localized content, and localized metadata/canonical and hreflang when both languages are live.
- Design layouts to accommodate longer translated text without clipping or fixed-height constraints. Reserve space for a future language selector; do not show a nonfunctional selector at launch.
- Prior Spanish-first Stitch concepts are references only, not approved implementation designs. Preserve them rather than deleting them. The authoritative English-first screens and design system must be approved before implementation.

### Homepage

1. Hero: David Lopez, full-stack developer who uses AI-powered engineering workflows, primary contact and work links.
2. AI & development: concrete tools and workflows (AI agents, MCP, AI-assisted planning, testing and review).
3. Technical strengths: WordPress, Laravel, APIs, modern frontend, SEO/analytics and accessibility.
4. Selected work: Versalo (completed), WP Agency Blocks and Daily Stars (in development); confidential client experience described at a non-sensitive level.
5. Professional experience: dates and titles verified against the current resume; no conflicting dates guessed.
6. Education/certifications: verify exact credentials and their status.
7. About: a concise personal introduction.
8. Contact: visible email and LinkedIn; retain working contact functionality or explicitly use an email link. Do not silently ship a form with no backend.

## Non-goals

CMS, blog, full project case-study pages, custom animations, databases, completing other projects, Spanish translations for the initial release, or inventing metrics.

## Acceptance criteria

- [ ] One semantic H1, logical headings, descriptive page title and metadata.
- [ ] Mobile-first responsive layout verified at 320px, 390px, 768px and desktop; no horizontal overflow; key touch targets and interactions work without hover.
- [ ] English launch at `/`; reusable components and localized content structure ready for future Spanish at `/es/`; no inactive language selector.
- [ ] Both themes work; system preference and manual preference persistence are verified.
- [ ] Keyboard navigation and visible focus; sufficient contrast in both themes; reduced motion respected.
- [ ] Projects clearly distinguish completed and in-development work.
- [ ] Contact path and links actually work; PDF resume only if supplied and reviewed for publication.
- [ ] Production build passes; type checks and available smoke tests pass.
- [ ] Before/after screenshots captured at matching viewports using consistent conditions.
- [ ] Before/after Lighthouse metrics recorded under comparable conditions; failures disclosed.
- [ ] Deployment verified at production URL; rollback/backup plan ready.
- [ ] README includes exact local setup and test commands, architecture rationale and case-study link.
- [ ] No secrets or confidential content in Git history.

## Timebox (target, not achievement)

| Work | Minutes |
|---|---:|
| Visual direction and design tokens | 30 |
| Astro setup and layout/theme toggle | 40 |
| Content sections | 60 |
| Responsive, SEO and testing | 30 |
| Deployment and verification | 20 |

If the target slips, defer optional animations and secondary content, not truthful project labels, contact functionality or essential testing.

## Recommended Git history

- docs: record legacy baseline and project scope
- chore: scaffold Astro portfolio
- feat: build responsive layout and theme preference
- feat: add career, AI workflow and selected work content
- test: validate accessibility and navigation
- docs: record before and after evidence and release notes

Commit only actions actually completed; use as many commits as necessary.
