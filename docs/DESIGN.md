# Design direction — Web With Dave 2.0

**Status:** Approved for MVP implementation planning. David approved the four English-first screens on December 26, 2026. They are the visual source of truth; not every screen in the Stitch project is approved.

## Approved Stitch project and screens

- **Project:** [Web With Dave 2.0](https://stitch.google.com/projects/11096062695745982591)
- **Project ID:** `11096062695745982591`
- **Shared design system:** `DESIGN.md` — canvas node `node_13440155584569500605` (source file `DESIGN.md`).

| Sequence | Approved screen | Viewport | Canvas node ID | Source file |
|---|---|---:|---|---|
| 1 | Homepage — Dark Mobile — 390px (MVP) | 390px | `node_11070836431051262114` | `screens/homepage-mobile-dark-mvp/HomepageMobileDarkMVP.html` |
| 2 | Homepage — Light Mobile — 390px (MVP) | 390px | `node_7098995126830062032` | `screens/homepage-mobile-light-mvp/HomepageMobileLightMVP.html` |
| 3 | Homepage — Dark Desktop — 1440px (MVP) | 1440px | `node_12652546592309407579` | `screens/homepage-desktop-dark-mvp/HomepageDesktopDarkMVP.html` |
| 4 | Homepage — Light Desktop — 1440px (MVP) | 1440px | `node_12862033318823681087` | `screens/homepage-desktop-light-mvp/HomepageDesktopLightMVP.html` |

The designs are English-first. The 390px dark mobile screen is the approved mobile-first reference; light mobile is its theme adaptation. Desktop progressively rearranges the same sections into the shared wide layout. Light/dark pairs preserve component structure and content while swapping semantic color tokens.

## Preserved, superseded references — not approved for implementation

These earlier Spanish-first concepts are retained in the same Stitch project as historical references only. Do not delete them, and do not use them in place of the approved English MVP screens above.

| Earlier concept | Canvas node ID | Source file | Status |
|---|---|---|---|
| Homepage — Desktop — Dark | `node_3702662419938796805` | `screens/homepage-desktop-dark/HomepageDesktopDark.html` | Superseded reference |
| Homepage — Desktop — Light | `node_3991018903439797452` | `screens/homepage-desktop-light/HomepageDesktopLight.html` | Superseded reference |
| Homepage — Mobile — Dark | `node_14542371116952796361` | `screens/homepage-mobile-dark/HomepageMobileDark.html` | Superseded reference |
| Homepage — Mobile — Light | `node_16605216901940974275` | `screens/homepage-mobile-light/HomepageMobileLight.html` | Superseded reference |

## Shared visual system

- **Direction:** Premium Tech Minimalism—mature, approachable, precise; restrained accents; no generic AI/robot art, heavy glass, or expensive visual effects.
- **Dark:** background `#090E1A`, surface `#111827`, text `#F1F5F9`, primary `#60A5FA`, secondary `#2DD4BF`.
- **Light:** background `#F8FAFC`, surface `#FFFFFF`, text `#0F172A`, primary `#2563EB`, secondary `#0D9488`. Use contrast-safe pairings from the Stitch system; use darker teal for small text and dark foreground on filled teal.
- **Typography:** Space Grotesk headings, Inter body, JetBrains Mono technical labels.
- **Responsive:** Mobile-first from 320px; 390px primary mobile reference; tablet at 768px; progressive desktop at 1024px+ and 1440px screen design. Avoid horizontal overflow, fixed-height copy, hover-only behavior, and clipped translated text. Use practical 44px touch targets.
- **Content safeguards:** English only for MVP; no Spanish translations or visible language selector. Preserve room for future longer Spanish copy and Astro localization. Keep project status honest; do not invent portrait, project screenshots, metrics, testimonials, dates, roles, qualifications, or URLs. Unknown details remain explicit verification placeholders in the design.

## Implementation considerations

- Implement shared tokens and components in Astro/TypeScript/Tailwind; theme variants change semantic tokens, not layout.
- Keep the approved mobile order and vertical AI lifecycle; expand to the desktop grid without duplicating page templates.
- Keep portrait and project-card visuals typographic until authentic, approved assets are supplied.
- Contact links and role/education details are pending verification; no inert production links or fake details should ship.
- The approved design references are recorded here. Architecture decisions and phased implementation are in [IMPLEMENTATION_PLAN.md](IMPLEMENTATION_PLAN.md). No application implementation or production change is authorized by design approval alone.

### December 28 brand assets

Local favicon uses a blue W on navy in SVG and ICO. The 1200×630 social-card.png uses the homepage wordmark, Space Grotesk and dark palette. These new assets await review.
