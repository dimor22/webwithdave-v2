# Capture baseline and release

## Before modifying production

- [ ] Keep a backup of the existing WordPress database and files using the hosting provider's supported backup method.
- [x] Save matching full-page desktop and mobile screenshots in docs/evidence/before/ (suggested desktop 1440x900; mobile 390x844).
- [x] Run Lighthouse against the legacy homepage on desktop and mobile. Use the same tool version, profiles, throttling, network and test environment for later comparison. Record date/time and environment.
- [x] Save the original reports (HTML or JSON) in docs/evidence/before/ and copy the scores into CASE_STUDY.md.
- [ ] Check Search Console if access becomes available. Robots and sitemap reviewed in [baseline](evidence/before/README.md).
- [ ] Verify public visibility and confidential-content permissions before pushing evidence.
- [x] Record current contact route and check how the new site will handle it.

### Quick, repeatable capture (Chrome)

Open the production URL in Chrome, open DevTools, use its command menu to capture a full-size screenshot. Use device emulation for the mobile viewport and capture again. Run the Lighthouse panel in mobile and desktop modes and export the reports. Save the viewports and settings used. Repeat after deployment in the same environment.

## Before release

- [ ] Run the project's actual type-check, build and tests; record commands and results.
- [ ] Verify mobile, keyboard navigation, both themes, theme persistence and contact path.
- [ ] Review final public content, project links, career dates and credentials.
- [ ] Confirm canonical URL, OG metadata, robots.txt and sitemap.
- [ ] Deploy to staging first if available. Keep the old version recoverable.
- [ ] Use the chosen hosting approach; never delete the old WordPress install or alter DNS casually.
- [ ] Verify production homepage and assets from an external browser.
- [ ] Capture after screenshots and reports in docs/evidence/after/.
- [ ] Update comparisons, README, work log and remaining limitations; add release tag if appropriate.

## Publishing

Repository: dimor22/webwithdave-v2. Public is appropriate for a recruiter-facing source portfolio only after reviewing files and Git history for secrets, private client information and unnecessary personal data.

The GitHub repository is public and initialized with documentation. Production deployment is a separate step and has not been performed.

## Hostinger checks before cutover

- [ ] Restrict staging access before uploading the crawlable build.
- [ ] Back up and reconcile existing host rules before installing dist/.htaccess. Verify HTTPS on both hosts and a 301 from www to the apex retaining paths and query strings.
