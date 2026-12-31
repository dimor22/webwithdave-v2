# Web With Dave 2.0

David Lopez Gamez’s developer portfolio and the migration of [webwithdave.com](https://webwithdave.com/) from WordPress to a static Astro site. The homepage brings selected projects, engineering practices, experience, and a direct email contact together on one page.

**Staging verified · December 28, 2026** — All 13 Chromium tests passed on [Hostinger staging](https://staging.webwithdave.com/). WordPress still serves production. The staging preview may become access-restricted during release preparation.

[Case study](docs/CASE_STUDY.md) · [QA results](docs/QA_REPORT.md) · [Release status](docs/STATUS.md) · [AI-assisted workflow](docs/AI_WORKFLOW.md)

## How it works

Astro 7 generates static HTML at build time. TypeScript checks the content structure, and Tailwind CSS 4 runs through Vite. The deployed site needs only a static file server.

- **Responsive layout** supports screens from 320px, keyboard navigation, reduced motion, and enlarged text.
- **Themes** follow the system preference until a visitor saves a light or dark preference.
- **Assets** include an optimized responsive portrait and self-hosted Space Grotesk, Inter, and JetBrains Mono fonts. Font licenses accompany the files in [public/fonts](public/fonts/).
- **Content** ships in English at `/`. Spanish is registered for future use. The existing WordPress `/es/` URL still needs a migration decision.
- **Contact** uses a visible email address, two mail links, and a LinkedIn profile link. Visitors can copy the address if they have no default mail client.

## Run locally

Use Node.js 22.24.0 as pinned in [.nvmrc](.nvmrc) and npm. From a terminal with Git installed, run the following commands.

```sh
git clone https://github.com/dimor22/webwithdave-v2.git
cd webwithdave-v2
npm ci
npm run dev
```

Open the URL printed by Astro, usually [localhost:4321](http://localhost:4321/). No credentials or environment file are required.

## Edit the site

| Task | Source |
|---|---|
| Update biography, projects, experience, or contact details | [English content](src/content/locales/en.ts) and [content types](src/i18n/types.ts) |
| Change sections and navigation | [Homepage](src/components/HomePage.astro) and [shared components](src/components/) |
| Adjust layout, typography, and theme tokens | [Global styles](src/styles/global.css) |
| Review keyboard and theme behavior | [Mobile navigation](src/scripts/mobile-navigation.ts) and [theme preferences](src/scripts/theme.ts) |
| Update search and sharing metadata | [Page layout](src/layouts/SiteLayout.astro), [Astro config](astro.config.mjs), and [robots endpoint](src/pages/robots.txt.ts) |

Edit source files and rebuild. Astro regenerates `dist/` on each build.

## Verify changes

```sh
npm run check
npm run build
npx playwright install chromium
npm run test:e2e
```

The [Playwright suite](tests/e2e/homepage.spec.ts) starts a preview of the built site on `127.0.0.1:4322`. Leave that port free. To inspect the build manually, run `npm run preview` and open the URL Astro prints.

[GitHub Actions](.github/workflows/ci.yml) validates pull requests and pushes to `main` with a clean install, Chromium, diagnostics, the static build, and browser tests. Deployment is manual.

## Migration and release

On pushes to `main`, GitHub Actions publishes the tested contents of `dist/` (including `.htaccess`) to `deploy`. A failed check leaves the previous build in place. In Hostinger Git, connect `dimor22/webwithdave-v2`, branch `deploy`, source `./`, to the confirmed staging document root. Keep WordPress separate. Verify the deployment history and served homepage after the first sync. Revert a faulty source change on `main` to rebuild the previous version.


The [WordPress baseline](docs/evidence/before/README.md) documents eight public URLs and how to repeat the measurements. The [case study](docs/CASE_STUDY.md) records the original Lighthouse scores. Production comparisons are pending.

Builds point canonical links, social images, and the sitemap to `https://webwithdave.com/`. Leave `PUBLIC_SITE_URL` unset or set it to that origin. The same build allows crawling on staging, so restrict access at the host. Follow the [release checklist](docs/RELEASE_CHECKLIST.md) before replacing WordPress.

## Project records

- [Project brief](docs/PROJECT_BRIEF.md) and [approved design references](docs/DESIGN.md)
- [Implementation plan](docs/IMPLEMENTATION_PLAN.md) and [decision log](docs/DECISIONS.md)
- [Engineering workflow](docs/AGENT_WORKFLOW.md) and [record of AI contributions and human review](docs/AI_WORKFLOW.md)
