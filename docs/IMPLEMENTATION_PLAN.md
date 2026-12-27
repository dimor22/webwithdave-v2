# Web With Dave 2.0 — Implementation Plan

**Status:** Architecture approved; two-milestone plan revised for the launch objective. Milestone 1 is implemented and locally validated; David approved the public résumé entries and email-only contact route. See [STATUS.md](STATUS.md) for outstanding release checks.
**Original architecture-planning scope:** Documentation and read-only repository/design inspection only; no application implementation had been performed at that time. The current M1 implementation status is recorded below and in [AI_WORKFLOW.md](AI_WORKFLOW.md).

## Architecture overview

Build a single-page portfolio as an Astro static site with TypeScript and Tailwind CSS. Use semantic Astro components, a small typed English content module, CSS custom properties for shared light/dark tokens, and only small browser scripts for the theme preference and mobile navigation. Do not add a database, CMS, runtime UI framework, or server-side form endpoint.

English is served at `/`. Configure Astro's built-in i18n for English as the default locale and Spanish as a future locale at `/es/`, but do not add Spanish copy, Spanish pages, or a language selector in the MVP. Store localized content separately from reusable presentation components so future locale pages can use the same templates.

The approved Stitch screens and shared design system are the visual source of truth. Implement mobile first, preserving the approved 390px experience while supporting 320px, 768px, and desktop widths. Keep the legacy WordPress installation intact through staging and release.

### Approved Stitch references

Project: [Web With Dave 2.0](https://stitch.google.com/projects/11096062695745982591) (`11096062695745982591`). Approved implementation screens and the shared design system are recorded in [DESIGN.md](DESIGN.md). Older Spanish-first screens in the same project are explicitly marked as superseded references, not implementation specifications.

## Proposed directory structure

```text
.
├── .github/
│   └── workflows/ci.yml
├── public/
│   ├── favicon.svg
│   ├── robots.txt                 # Confirm production host before emitting sitemap URL
│   └── fonts/                     # Self-hosted WOFF2 if licensed/supplied
├── src/
│   ├── assets/                    # Real, approved portrait only when supplied
│   ├── components/
│   │   ├── HomePage.astro         # Shared page composition for locale routes
│   │   ├── sections/
│   │   │   ├── HeroSection.astro
│   │   │   ├── AIWorkflowSection.astro
│   │   │   ├── ExpertiseSection.astro
│   │   │   ├── ProjectsSection.astro
│   │   │   ├── ExperienceSection.astro
│   │   │   ├── EducationSection.astro
│   │   │   ├── AboutSection.astro
│   │   │   └── ContactSection.astro
│   │   └── ui/
│   │       ├── SiteHeader.astro
│   │       ├── SiteFooter.astro
│   │       ├── ThemeToggle.astro
│   │       ├── ProjectCard.astro
│   │       ├── StatusBadge.astro
│   │       ├── TechTag.astro
│   │       └── SectionHeading.astro
│   ├── content/
│   │   └── locales/
│   │       └── en.ts             # Typed MVP content; add es.ts in future release
│   ├── i18n/
│   │   ├── config.ts             # Locale types/default locale and helpers
│   │   └── types.ts              # Shared localized-content shape
│   ├── layouts/SiteLayout.astro
│   ├── pages/index.astro         # English root route
│   ├── pages/es/index.astro      # Future thin route; not implemented in MVP
│   ├── scripts/
│   │   ├── theme.ts
│   │   └── mobile-navigation.ts
│   └── styles/
│       ├── tokens.css
│       └── global.css
├── tests/
│   └── e2e/homepage.spec.ts
├── astro.config.mjs
├── playwright.config.ts
├── package.json
├── tsconfig.json
└── README.md
```

`src/pages/es/index.astro` is a future thin route that passes Spanish content into the same page composition; it is not part of this MVP. Keep the proposed structure small: combine simple section components if that reduces indirection without weakening reuse or testability.

## Reusable components and layouts

- **`SiteLayout.astro`:** document language, title/description, canonical and social metadata, global styles, theme bootstrap, skip link, shared header/footer and page shell.
- **`SiteHeader.astro`:** wordmark, desktop anchor links, mobile menu button/drawer, and theme control. Reserve room for future localization in layout without rendering a language selector now.
- **`ThemeToggle.astro`:** accessible button with an explicit state/label; communicates the current theme and supports keyboard use.
- **`HeroSection.astro`:** approved headline, verified experience statement, work/contact anchors, and CSS portrait placeholder until a real approved portrait is supplied.
- **`AIWorkflowSection.astro`:** six ordered lifecycle steps with human review/QA visibly distinguished as the quality gate.
- **`ExpertiseSection.astro`:** six content groups; canonical technology names kept in the content module.
- **`ProjectCard.astro` / `StatusBadge.astro` / `TechTag.astro`:** reusable typographic cards and accessible status/tags. No fabricated screenshots or project metrics.
- **`ExperienceSection.astro` / `EducationSection.astro`:** data-driven lists using only verified details; no guessed roles, dates, institutions, or credentials.
- **`AboutSection.astro` / `ContactSection.astro` / `SiteFooter.astro`:** concise personal copy, verified contact routes, and shared footer.

Keep the page server-rendered/static. Avoid client hydration frameworks and broad generic component APIs. Use plain Astro components and TypeScript data; add browser JavaScript only for the two controls that need it.

## Centralized content and internationalization

Create a typed content shape for site metadata, navigation, hero, AI lifecycle, expertise, projects, experience, education, about, and contact. Put current strings/content in `src/content/locales/en.ts`; keep this data independent of component markup. Do not introduce a CMS or Astro content collections solely for this small fixed portfolio.

Use Astro's built-in i18n configuration with `en` as `defaultLocale` and default-locale prefixes disabled so the English homepage is `/`. Register Spanish as the planned `es` locale, but do not create Spanish translations or expose `/es/` until those translations are reviewed and the route is implemented. In the future, a thin `/es/` route should pass `es` content to the same layout/components—never clone the website or maintain separate templates.

Localize document title/description and canonical URLs per route. Emit reciprocal `hreflang` alternates only when the corresponding locale is actually published. Do not show a nonfunctional language selector in the MVP. Flexible text containers, wrapping navigation/buttons, and no fixed-height copy regions are required for later translation expansion.

## Theme switching and first-paint behavior

Implement the approved semantic colors as CSS custom properties in `tokens.css`, scoped to the light and dark root states. Start with `prefers-color-scheme` when no saved preference exists. An early, small inline script in the document head should read the stored preference and set the root theme before paint to avoid a flash; use the system preference when storage is empty or unavailable. The toggle updates the root attribute/class and persists the explicit user choice. Keep the script defensive, synchronous only for the initial theme choice, and free of external dependencies. Test system-default behavior, explicit switching, persistence after reload, and initial render state.

## Responsive layout, fonts, and images

- Build base styles for 320px+ phones; verify 320px, 390px, 768px, and 1440px. Use flexible grids, fluid widths, `min-width: 0`, natural text height, and wrapping instead of fixed-height content or horizontal overflow.
- Keep mobile navigation one-handed and keyboard operable; controls should be at least 44px where practical. Do not hide required content behind hover.
- Preserve the approved mobile vertical workflow and stacked project cards; progressively enhance to the approved desktop grid.
- Prefer locally hosted, licensed WOFF2 font files for Space Grotesk, Inter, and JetBrains Mono; load only needed weights/subsets, use `font-display: swap`, and preload only the critical face(s). Do not rely on a remote font CDN for rendering.
- Do not invent a portrait or project imagery. Use the approved empty portrait frame until David supplies a real public-use image. If supplied, optimize with Astro's asset pipeline/build-time image processing, responsive dimensions, explicit width/height, useful alt text, and appropriate eager/lazy loading. Keep the LCP-critical portrait eager only if it is actually above the fold.
- Avoid heavy animation, third-party runtime scripts, and decorative effects that increase mobile cost. Respect `prefers-reduced-motion`.

## SEO, contact, and static output

Set Astro output to static. Set the production `site` URL only after confirming the canonical host for the replacement site; do not emit staging URLs as canonicals. Add descriptive title/description, canonical URL, Open Graph/Twitter metadata, and a sitemap via the official Astro sitemap integration. Add a crawlable `robots.txt` pointing at the production sitemap once the host is confirmed. Use a simple approved wordmark/brand asset for social preview only if one is supplied; do not invent a person or results image.

Contact must remain honest and functional. The approved design currently marks email/social details pending verification and shows `Let's talk` disabled. Before release, obtain a public email or another verified contact endpoint and make the CTA a real `mailto:` or HTTPS link. Do not ship a nonfunctional form, fake link, or backend. Resume download remains out until a verified public PDF is supplied.

### Deployment strategy (planning only)

Produce the static `dist/` artifact and validate it on a temporary preview deployment before any production cutover. Keep preview URLs out of canonical metadata and prevent staging from being indexed. No automatic production deployment is included. Before a separately approved launch, take and verify a hosting-provider backup of the current WordPress files and database, record the current origin/DNS settings, test the static build and rollback procedure, and retain the WordPress installation and backup as the recovery path. After explicit release approval, route the production domain to the static host using the provider's reversible cutover procedure; verify TLS, canonical URLs, redirects, robots/sitemap and contact links. Roll back by restoring the prior origin/routing if verification fails. Do not delete, migrate, or modify the WordPress database, files, plugins, or theme as part of this plan.

## Dependencies and rationale

| Dependency | Use | Rationale / constraint |
|---|---|---|
| `astro` | Static site framework | Static output and component model fit a content-led one-page site. |
| `typescript` | Typed content and scripts | Catch incorrect content shapes and theme/navigation script errors. |
| `tailwindcss` + supported Vite integration | Styling | Required utility workflow; select the supported integration/version during scaffold, avoid a second CSS framework. |
| `@astrojs/check` | Astro diagnostics | Run Astro/TypeScript diagnostics in local checks and CI. |
| `@astrojs/sitemap` | Sitemap generation | Small official integration for the requested sitemap. |
| `@playwright/test` (dev) | Browser E2E and viewport checks | Verify behavior, layout, navigation, themes, and metadata in a real browser. |

Use Astro's built-in i18n—no i18n package. Do not add a UI component library, icon library, analytics SDK, database, CMS, form service, image CDN, or deployment adapter unless a verified need and user approval justify it. Use small inline SVGs/CSS for a few interface icons. Pin a currently supported Node.js LTS version in the project after checking the implementation environment; do not guess a version in advance.

## SEO, accessibility, and privacy requirements

- One meaningful `h1`, ordered heading levels, landmarks, skip link, semantic links/buttons, descriptive accessible names, and keyboard-visible `:focus-visible` states.
- Contrast must meet WCAG AA for text in both themes; use the design system's contrast-safe teal pairings. Never rely on color alone for project status.
- Mobile menu uses a real button with `aria-expanded`/`aria-controls`; Escape closes it; focus remains predictable. Theme toggle is operable and announces its state.
- Respect reduced motion, browser zoom, text resizing, long localized strings, and 320px viewport width. Include useful alt text for real content images; decorative icons are hidden from assistive technology.
- No analytics/tracking added by default. If later requested, disclose it and review consent/privacy requirements before adding.
- Public static portfolio has no authentication or authorization layer and no private data store. Keep private client details out of centralized content and Git.

## Testing strategy by milestone

### Milestone 1: essential launch verification

- Run Astro/TypeScript diagnostics and a production static build.
- Use a compact Playwright smoke suite at 320px, 390px, 768px, and 1440px for overflow, section presence, primary navigation, mobile menu, contact link, and theme behavior.
- Verify theme follows the OS when no preference is saved, toggles manually, persists after reload, and initializes before first paint.
- Run a lightweight single-job GitHub Actions workflow for install, diagnostics, essential Playwright tests, and build. No deployment automation, browser matrix, or advanced CI orchestration in this milestone.
- Manually check keyboard/focus, reduced motion, both themes, touch usability, visual fidelity to the approved Stitch screens, working public contact links, and post-deploy availability.

### Milestone 2: expanded engineering assurance

- Expand Playwright regression coverage across browser engines, responsive states, content, metadata, keyboard flows, theme edge cases, and visual baselines; add axe or equivalent automated accessibility scanning.
- Expand CI with parallel jobs, browser matrices, artifacts/traces, caching, and additional quality gates as justified by Milestone 1 findings. Do not add production deployment automation without separate approval.
- Capture matched legacy/new screenshots and run repeatable Lighthouse/performance analysis. Record actual results and limitations in the case study; do not claim improvements before measuring them.
- Review whether further regression cases or performance work are warranted from real launch evidence. Spanish translations and `/es/` publishing remain a separate future release, not an automatic Milestone 2 deliverable.

## Manual and release checks

- Confirm keyboard-only navigation, visible focus, reduced-motion behavior, zoom/text resizing, 320px/390px touch usability, and light/dark parity.
- Validate all public content against verified resume/credential sources; verify contact endpoints and the approved portrait before publication.
- Compare rendered screens with the four approved Stitch nodes. Check staging and production URLs, canonical metadata, sitemap/robots, TLS, redirects, and contact links.
- Preserve the existing WordPress backup and documented rollback route. Record only checks actually performed.

## Milestones and implementation sequence

### Milestone 1 — Production-ready MVP (target: approximately 2–3 hours)

**Goal:** Faithfully implement and safely launch the four approved designs as a complete English-first Astro static portfolio. Essential usability, content accuracy, accessibility, contact, responsive/theme tests, and a production build are launch requirements—not items to cut for the timebox.

**Preflight before starting the timed work:** Have verified career/education facts, at least one approved working public contact endpoint, hosting access, canonical host decision, and a verified WordPress backup/rollback route ready. The approved portrait is optional; retain the designed empty portrait frame if no real approved photo is supplied. If a required fact/contact/access is missing, stop at that gate rather than publish placeholders or an inert CTA.

| Phase | Scope | Estimate | Dependencies |
|---|---|---:|---|
| 1. Static foundation | Astro static output, TypeScript, Tailwind, lockfile, shared layout/tokens, minimal diagnostics/build scripts; pin the supported Node LTS after checking the environment. | 20 min | None |
| 2. Approved homepage and responsive composition | Implement all nine regions and centralized English content; match the four approved screens; mobile first, then 768px/tablet and 1440px desktop. Reuse section/card/tag/status components without adding a CMS or generic framework. | 65 min | Phase 1 |
| 3. Theme, navigation, i18n readiness, SEO, accessibility, contact | System theme + saved preference with no first-paint flash; keyboard/touch mobile nav; English at `/` and Astro i18n structure for future `/es/` without Spanish pages/translations or a selector; essential metadata/canonical/Open Graph/sitemap/robots; verified direct contact link; focus/contrast/reduced motion. | 30 min | Phases 1–2 |
| 4. Essential tests and production build | Compact Playwright smoke tests at 320/390/768/1440, diagnostics, production build, and a single-job GitHub Actions validation workflow. | 25 min | Phases 1–3 |
| 5. Safe release and rollback verification | Preview/staging smoke check; take/verify WordPress backup; approved manual cutover; verify production routes, TLS, metadata, contact and responsive/theme basics; retain a reversible route back to WordPress. | 25 min | Phases 1–4, required access and explicit production-release approval |

**Estimated execution:** 165 minutes (about 2 hours 45 minutes), plus up to 15 minutes contingency, assuming preflight information/access is ready and no unexpected remediation is needed. This is a target, not a guarantee. Do not drop required tests, accessibility, content verification, visual fidelity, working contact, or rollback to hit it; extend the window if any of those fail.

#### Milestone 1 acceptance criteria

- The approved mobile-first layout is faithful at 390px and adapts without horizontal overflow at 320px, 768px, and 1440px; light/dark use the same content and component structure.
- All nine approved homepage regions are present; AI-assisted engineering and the human review/QA gate are prominent; the four projects have the correct `Completed` / `In Development` status.
- The site is static Astro + TypeScript + Tailwind, with content separated from reusable components, English at `/`, and no Spanish translations or visible language selector.
- System theme default, manual toggle, persistence, no visible theme flash, mobile navigation, visible keyboard focus, readable contrast, reduced motion, and practical 44px touch targets work.
- Only verified career/education/contact details are public. Use the empty portrait frame if no real portrait is approved. No fabricated results, testimonials, assets, or URLs; no dead contact link or fake form.
- Essential Playwright responsive/navigation/theme checks, Astro/TypeScript diagnostics, static production build, and the minimal CI job pass.
- Production is deployed only after approval; WordPress files/database remain intact and a tested rollback route is available.

### Milestone 2 — Portfolio engineering enhancements (post-launch)

**Goal:** Add deeper assurance and evidence after the MVP is live. These items are deliberately excluded from the initial 2–3 hour launch target and must not displace Milestone 1 essentials.

1. **Expanded regression coverage:** Broader browser/device matrix, component/content edge cases, visual baselines, accessibility automation (axe or equivalent), and more complete theme/navigation/SEO regressions.
2. **Advanced CI automation:** Parallel/matrix jobs, browser installation/caching, test reports/traces/artifacts, and optional preview checks. Production deployment automation remains separately opt-in and approval-gated.
3. **Comprehensive performance analysis:** Repeated matched Lighthouse runs and bundle/image/font review against the legacy baseline; publish only measured results and methodological limitations.
4. **Detailed case-study reporting:** Archive approved before/after evidence and document actual implementation decisions, time spent, QA outcomes, performance findings, limitations, and lessons in `CASE_STUDY.md`.

**Acceptance:** Each enhancement is justified by Milestone 1 results, has reproducible evidence, does not expose private information, and makes no unsupported performance or outcome claims. Estimate this milestone after launch based on actual findings. Spanish translations and production of `/es/` require a separate localization/content approval and are not assumed here.

## Database, authorization, and operational impact

- **Database changes:** None.
- **Authentication/authorization:** None; public read-only static content.
- **Contact:** External `mailto:`/verified profile link only; no stored submissions or personal data.
- **Hosting permissions:** CI needs read-only repository access. A future deploy job requires separate explicit approval and limited deployment credentials; no such job is planned here.
- **WordPress:** Keep production WordPress installation, database, backups, and recoverability intact. No migrations, plugin/theme changes, deletes, or DNS changes are authorized by this plan.

## Original risks and decisions at planning time

The current disposition of content and contact decisions is recorded in [DECISIONS.md](DECISIONS.md).

1. **Unverified biography:** Current docs do not provide confirmed job titles/dates/contributions, institution names, Social Media Marketing study status/details, or the exact Google Analytics credential title. Communications studies are described as in progress; verify institution and current status before publishing. Obtain evidence before publishing; do not infer.
2. **Contact routes:** Public email/LinkedIn/GitHub URLs are not in repository docs. Confirm what can be published. If no real route is supplied, block release or agree on another functional path; never leave a fake/inert CTA.
3. **Portrait/assets:** No approved public portrait or project screenshots are supplied. Keep the portrait placeholder; do not invent imagery.
4. **Hosting/canonical domain:** Confirm target static host and whether `webwithdave.com` is moved from WordPress or proxied. Keep WordPress as rollback until a separate launch decision.
5. **Node/Tailwind version:** Select versions supported by the actual implementation environment and pin them; this plan intentionally does not claim an unverified version.
6. **Timebox:** The 2–3 hour launch target assumes verified content, contact details, hosting access, and rollback preparation are ready before implementation starts. Unexpected remediation may extend the target; do not cut required content, accessibility, tests, visual fidelity, contact, or rollback.
7. **Browser support and JS fallback:** Test the small inline theme bootstrap and menu enhancement; content and navigation anchors must remain usable without JavaScript where practical.

### Decisions requiring user confirmation before release

- Verified professional history, education/certification facts, and what to omit if evidence is unavailable.
- Public contact email/profile endpoints and whether direct email is the primary CTA.
- Approved portrait and any shareable project assets.
- Static hosting provider, staging URL, canonical host, and timing/approval for any DNS or production cutover.

## Developer agent handoff

The Developer handoff is for **Milestone 1 only** unless David separately approves work on Milestone 2.

1. Read this plan and [PROJECT_BRIEF.md](PROJECT_BRIEF.md), [DESIGN.md](DESIGN.md), [CASE_STUDY.md](CASE_STUDY.md), [AI_WORKFLOW.md](AI_WORKFLOW.md), and [RELEASE_CHECKLIST.md](RELEASE_CHECKLIST.md).
2. Use only the four approved English MVP Stitch screens listed in `DESIGN.md` as visual specifications. The Spanish-first nodes are preserved historical references, not approved implementation designs.
3. Work in Milestone 1 order and keep the total target to approximately 2–3 hours only when the preflight conditions are met. Do not trade away accurate content, accessibility, essential tests, approved visual fidelity, working contact, or safe rollback to meet the estimate.
4. Confirm missing public details and contact routes with David. Do not ship unverified roles, dates, institutions, credential names, dead links, or bracketed placeholders as finished public content.
5. Run the required responsive/theme/navigation Playwright smoke tests, diagnostics, and production build; report exact commands/results. Do not claim a test, metric, content verification, or deployment passed without evidence.
6. No database or authorization changes are expected. Do not add Spanish translations, CMS/database, unsupported form/backend, or unrelated features.
7. Do not change production WordPress, DNS, run migrations, commit/push application code, or deploy without the separately required explicit approval. Production release and WordPress cutover require a verified backup and rollback plan.
8. Leave Milestone 2 enhancements deferred until the MVP is launched and its evidence reviewed.

**Implementation gate:** The architecture and design are approved, and this handoff defines Milestone 1 scope for the Developer. Milestone 1 code and local checks are complete, but the site is not release-ready until host/backup/rollback preflight and final review are complete. Production deployment, WordPress/DNS changes, and Milestone 2 work require their applicable explicit authorization.

