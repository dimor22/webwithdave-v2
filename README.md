# Web With Dave 2.0

An English-first, mobile-first developer portfolio for David Lopez Gamez, built as an Astro static site.

- **Live site:** https://webwithdave.com/ (still the existing WordPress site; this project has not been deployed)
- **Status:** Milestone 1 fixes verified locally. Hosting and release preflight remain open. See [project status](docs/STATUS.md).
- **Stack:** Astro, TypeScript, Tailwind CSS, Playwright
- **Author:** David Lopez Gamez

## Development setup

Use the Node version pinned in `.nvmrc` (Node 22.24.0) and npm:

```sh
npm ci
npm run dev
```

The static output, Astro/TypeScript diagnostics, and browser smoke tests use:

```sh
npm run check
npm run build
npx playwright install chromium
npm run test:e2e
```

`npm run test:e2e` starts Astro Preview on `127.0.0.1:4322` and tests the existing `dist/` output, so build first. GitHub Actions performs `npm ci`, installs Chromium, then runs diagnostics, build, and the same tests in one job.

## Architecture

- Astro renders the English homepage at `/` as static HTML. There is no client UI framework, database, CMS, contact form backend, or deployment automation.
- Tailwind CSS 4 is integrated through Vite. Semantic CSS variables provide the approved light and dark color tokens.
- `src/content/locales/en.ts` holds the typed English content separately from Astro components. Astro i18n registers `en` as the default and `es` as a planned locale; no Spanish page, translation, or selector is published.
- Small TypeScript modules support a system-default, persistent theme toggle and an accessible responsive menu.
- The approved Space Grotesk, Inter, and JetBrains Mono Latin WOFF2 fonts are self-hosted under `public/fonts/`, with their OFL license files.
- `PUBLIC_SITE_URL` is intentionally unset until the canonical static host is confirmed. Supplying a verified HTTPS URL adds canonical metadata and the Astro sitemap. No `robots.txt` or sitemap URL is emitted before that decision.

## Factual and release gates

Project cards use only supplied project names and statuses; stack tags appear only for this portfolio's verified implementation. Unverified career, education, contact, profile, and project-detail claims are omitted. No public portrait or project screenshots were supplied, so none are fabricated. David approved the résumé entries and an email-only contact path. Both contact links open a mail client. No phone number, résumé file or form is included.

No production deployment, DNS change, WordPress modification, or backup/rollback verification has been performed. The live WordPress site remains untouched. Do not treat the current build as release-ready until canonical host, hosting access, and rollback preflight are verified.

## Project documentation

- [Project brief](docs/PROJECT_BRIEF.md)
- [Approved designs](docs/DESIGN.md)
- [Implementation plan](docs/IMPLEMENTATION_PLAN.md)
- [AI-assisted work log](docs/AI_WORKFLOW.md)
- [Baseline and case study](docs/CASE_STUDY.md)
- [Release checklist](docs/RELEASE_CHECKLIST.md)
