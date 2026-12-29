# Milestone 1 QA report

## December 28 Hostinger staging

Public HTTPS GETs at staging.webwithdave.com returned 200. Homepage HTML, robots.txt, both sitemap files and favicons matched local dist byte for byte. The social card differed in encoding but decoded to identical 1200×630 RGBA pixels. The canonical points to production. Staging allows crawling with no observed robots meta or X-Robots-Tag exclusion. Restrict staging separately.

`npm run test:e2e -- --config playwright.staging-review.config.ts --max-failures=1` exited 0 (13/13). Temporary config used the project settings with staging baseURL and no local webServer. No mail sent. Production redirects, backup and restore remain unverified.

All five high findings were resolved before staging. David accepted the homepage visuals and the favicon now loads. See the [release checklist](RELEASE_CHECKLIST.md) for remaining checks.

## Historical audit and remediation

The original December 26 audit covered local build `a5bde72`. Findings and screenshots below describe the builds tested at the time.

## Latest local retest — H-04 and H-05

**All five high findings are resolved in the local working tree.** Release preflight is still open. Earlier results below refer to their original builds.

- **H-04** — David approved email only. The hero reaches Contact, and both the visible address and “Let’s talk” target the approved mailto URI. Playwright checked both destinations at all four required widths without sending mail. Mail client configuration and delivery remain untested.
- **H-05** — Compared two developer résumés and used David's approved entries. Checked the five roles and dates, two completed credentials, an in-progress degree and an expected certificate. No independent issuer verification was performed. Project descriptions remain limited to verified material.
- **Verification** — `npm run check` (zero diagnostics), `npm run build` (one static page), `npm run test:e2e -- --config /private/tmp/wwd-fix.LtLzfA/preview.cjs` (13/13) and the temporary Chromium content probe all exited 0. Served HTML matched the build. Both themes at 320, 390, 768 and 1440px with 100% and 200% root text passed width checks and returned no axe violations. The temporary config reused the existing local preview. No new CI or Lighthouse run.
- The contact panel and credential lists supersede the missing sections in the original visual comparison. David subsequently accepted the homepage at `c9ae1f8`.

## Earlier local retest — H-01 through H-03

**H-01, H-02 and H-03 resolved locally. H-04 and H-05 still block release.** The original findings and captures below describe the previous build.

- **H-01** — The header wraps and the open menu can scroll within the available viewport. At 200% root text size the controls and last menu link were reachable, with no page overflow. [320px menu](evidence/local-retest/320-menu-text-200.png)
- **H-02** — Below 40rem of available tablet or desktop content width the hero stacks. At 768px the standard layout retained its columns. At 200% text both actions fit on one line each. [768px actions](evidence/local-retest/768-actions-text-200.png)
- **H-03** — The accessible name stays “Theme: dark mode” and the pressed state tracks dark mode. Keyboard activation and saved state after reload passed. Screen reader announcements remain unverified.

The five targeted Playwright cases failed on the old output (exit 1). After remediation, `npm run check` returned zero diagnostics and `npm run build` generated one page. Both exited 0. `npm run test:e2e -- --config /private/tmp/wwd-fix.LtLzfA/preview.cjs` exited 0 with 11/11 passing. The temporary config points at the running preview on 4322 and leaves the repository configuration unchanged. For a fresh run with that port free use the documented build and `npm run test:e2e` commands.

The temporary Chromium verification script exited 0 and confirmed the served HTML matched the build. At 320, 390, 768 and 1440px in light and dark with 100% and 200% root text, document width matched the viewport and axe reported no violations. This covers simulated text resizing, not native page zoom. No remote CI or Lighthouse rerun.

## Original prioritized findings

| ID | Severity | Reproduce and observe | Acceptance for retest |
|---|---|---|---|
| H-01 | High | At 320 or 390px, double root text size as described below. In both themes the header extends to 482px. The menu is offscreen and the theme control is partly clipped at 320px. [320px capture](evidence/local-a5bde72/320-text-200.png) | Both controls remain visible and usable without horizontal scrolling, including with the menu open. |
| H-02 | High | At 768px with the same setting, scroll to the hero actions. The desktop grid reserves 15rem for the portrait and 3rem for the gap. The primary link wraps almost one letter per line. Document width still passes. [768px capture](evidence/local-a5bde72/768-text-200.png) | Headline, actions and portrait reflow legibly without clipped or fragmented labels. Check content inside the grid as well as page width. |
| H-03 | High | At 768 and 1440px inspect the theme button in the accessibility tree, then toggle it. Visible “Theme” is missing from “Switch to dark mode” and “Switch to light mode”. axe reports `label-content-name-mismatch` in both themes. | Accessible name includes the visible label and communicates state consistently. Verify keyboard operation, announcements and persistence. Update affected test locators. |
| H-04 | High | Follow Contact at any width. The destination contains zero links or forms. The hero's second action goes to the workflow. The current smoke test explicitly expects no contact route. | Obtain a verified public endpoint, restore a usable contact action and test its actual destination. Keep unsupported forms out. |
| H-05 | High | Read Experience and Education at any width. Both show verification notes in place of career and credential entries. Three project cards show only names and statuses. | David verifies public facts and approves omissions. Use only substantiated details and remove internal verification copy before launch. |
| M-01 | Medium | Compare the four captures below with the approved English Stitch references. Hero weight, action layout, card detail, About composition, footer and contact panel differ. | Recheck all four after content approval. Resolve deviations or document David's acceptance. |
| M-02 | Medium | Request `/favicon.ico` from preview. HTTP 404 appears in both Lighthouse browser logs. | Approved icon loads successfully, with no favicon console error. |
| M-03 | Medium | Inspect `HomePage.astro`, `SiteLayout.astro`, header and control scripts. English content import, document language, control names and several messages are fixed in code. | Pass locale data through shared components and localize remaining strings before a second locale. Keep English only for MVP. |
| L-01 | Low | Measure header and footer wordmark links (28px and 22px high) and desktop nav (41px high). At 568×280 the open menu's last row extends to y=293. | Aim for the preferred 44px targets where practical and keep the menu reachable at short heights. These sizes alone do not establish a WCAG violation. |

### Reproducing the text resize findings

On the local preview, use the specified CSS viewport width and 844px height. In DevTools run the following, then inspect the header and scroll to the hero buttons. Reload to restore defaults. This simulates enlarged root text, distinct from browser page zoom.

```js
document.documentElement.style.fontSize = '200%'
console.log(document.documentElement.clientWidth, document.documentElement.scrollWidth)
```

## Checks and evidence

- **Reused verification.** [GitHub Actions run 1](https://github.com/dimor22/webwithdave-v2/actions/runs/52064317136) succeeded on this commit, including `npm ci`, Chromium installation, `npm run check`, `npm run build` and `npm run test:e2e`. Prior local check and build exited 0. During recovery, normal preview startup exited 1, then `npm run test:e2e -- --config recovery.config.ts` exited 0 with 7/7 on a verified temporary preview. Port 4322 is occupied by the current preview. No CI rerun or permanent harness change was needed.
- **Current audit.** Source comparison to `cbea6b7` and recursive comparison of `dist` to the recovered build exited 0. Preview HTML matched the built file. Temporary Node/Playwright probes (`node checks.cjs`, `node layout.cjs`, `node zoom.cjs`, `node tablet.cjs` in the audit scratch directory, invoked by absolute path from the repo) exited 0. These were observational probes, so a successful exit means collection completed. Chromium 161.0.8219.4 and existing axe-core 4.14.1 ran against localhost.
- **Layout and content.** Tested 320, 390, 768 and 1440px at normal size in light and dark. No page overflow. One H1, nine regions, six workflow steps and human review gate, four accurate project statuses. English root, title, description, OG basics and no inactive locale selector. Appending “additional text” to headings, tags and actions in memory caused no page overflow at the four widths or 1024px. This was a wrapping probe, not translation approval.
- **Interaction.** Tab order through closed navigation showed a visible 2px outline with unobscured control centers. Enter on the skip link followed by Tab reached the work link. All five navigation links reached visible headings at each required width. Menu opens to the first link, Escape returns focus, and its five rows are 44px tall. Tabbing beyond the last item leaves the menu expanded. With scripts disabled, anchors remain present but the theme button is inert. No page exceptions or console errors during the focused scripted run. The separate icon request failed as recorded above.
- **Accessibility.** axe found H-03 on tablet and desktop, including the tablet menu-open state. No automated violations on 320 or 390px. Reviewed incomplete contrast results using computed sRGB colors, luminance ratios and the darkest/lightest CSS gradient endpoints. At 390px the lowest sampled text ratios were 4.94:1 light and 5.70:1 dark. Quality gate minima were 4.98:1 and 5.99:1. Portrait captions met 6.14:1 and 5.70:1. Decorative checks use the secondary text token. Reviewed pairs cleared 4.5:1. This does not certify every interaction state or assistive technology.

## Visual comparison

[Approved English screens and IDs](DESIGN.md) were checked against the recovered reference images and source review. Full-page local captures used 844px viewport height, reduced motion, loaded fonts and keyboard focus on the wordmark. The focus ring is intentional.

| Width | Local evidence | Comparison |
|---|---|---|
| 390px | [Dark](evidence/local-a5bde72/390dark.png) · [Light](evidence/local-a5bde72/390light.png) | Vertical lifecycle, card order and theme parity preserved. Hero renders four lines at weight 400. The primary action is narrower than the reference. Workflow icons and supporting detail are reduced. |
| 1440px | [Dark](evidence/local-a5bde72/1440dark.png) · [Light](evidence/local-a5bde72/1440light.png) | Three-column workflow and expertise, two-column projects and paired credentials preserved. Headline spans four lines versus two in the reference. Added WD graphic changes About. Footer navigation and contact card are absent. |

Do not copy unverified claims or prototype contact placeholders from Stitch. The empty portrait is approved. This comparison assesses structure and typography, not pixel identity.

## Lighthouse and publication review

Original [mobile JSON](evidence/local-a5bde72/lighthouse-mobile.json) and [desktop JSON](evidence/local-a5bde72/lighthouse-desktop.json). One run each on December 26 at 22:42 Managua time, Lighthouse 13.8.0, headless Chrome 159 on macOS, `http://127.0.0.1:4322/`, simulated throttling. Mobile used 412×823, 150ms RTT and 4× CPU slowdown. Desktop used 1350×940, 40ms RTT and 1× CPU. These differ from the design capture widths.

| Profile | Performance | Accessibility | Best practices | SEO | LCP | CLS | TBT | Transfer |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| Mobile | 100 | 100 | 96 | 100 | 756ms | 0 | 0ms | 114,234 B |
| Desktop | 100 | 100 | 96 | 100 | 203ms | 0 | 0ms | 114,234 B |

Reviewed local screenshots, embedded filmstrips, full-page images, request URLs, headers configuration and report text. No private client material, credentials or personal filesystem paths were identified. The reports retain localhost, browser and benchmark metadata and the intended public portfolio name. All six recovered copies matched their originals byte for byte. Two new diagnostic captures are included separately. Superseded captures and Stitch source assets were excluded. No external publication took place.

## December 28 verification history

### December 28 hero portrait

Local Playwright Chromium decoded the portrait at 320, 768 and 1440px without horizontal page overflow (exit 0). Build emitted five WebP sizes. Visual crop and full regression suite were not checked in this pass.

### December 28 brand checks

M-01 accepted by David. M-02 fixed locally. curl returned HTTP 200 for both favicons and social-card.png. npm run check, PUBLIC_SITE_URL=https://example.test npm run build and npm run build exited 0. Configured HTML contained two absolute card URLs. Default output omitted og:image. No live crawler or full regression run.

### December 28 canonical build

Check and build exited 0. Inspected apex canonical, og:url, both image URLs, robots sitemap reference, index and homepage XML, and copied .htaccess. npm run test:e2e exited 1 (4322 occupied), alternate preview exited early (1). npm run test:e2e -- --config playwright.seo.config.ts with temporary Python static server on 4398 exited 0 (13/13). Hostinger redirects remain untested.

### December 28 WordPress baseline

Public curl reads and visible Playwright capture exited 0. Both headless Lighthouse attempts exited 1 on a 403 browser check. The visible Chrome Lighthouse run with HTTP cache cleared exited 0. Both reports contained 200 documents, WordPress assets and no run warnings. Reviewed screenshot thumbnails and verified PNG dimensions. See [method and routes](evidence/before/README.md) and [results](CASE_STUDY.md). No form submission, private analytics or indexing verification.

### December 28 local project cards

`npm run check`, `npm run build` and `npm run test:e2e -- --config playwright.projects.config.ts` exited 0. All 13 tests passed with a temporary config serving dist on loopback port 4398. Card assertions cover both completed statuses, summaries, stacks and exact Versalo destinations. Separate public GETs returned HTTP 200 and matching titles for both links. Staging predates this change.

### Local LinkedIn contact update

`npm run check`, `npm run build` and `npm run test:e2e -- --config playwright.contact.config.ts` exited 0. Temporary static preview on port 4398 passed 14/14 tests including the supplied URL, reduced motion at four widths and dark theme keyboard focus animation. No external profile navigation.
