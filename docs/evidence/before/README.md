# WordPress baseline · December 28, 2026 (Managua)

Read-only observations from https://webwithdave.com/. No form submissions. Keep screenshots and embedded report images local pending a privacy review of family photos and contact details.

## URL inventory

Public GETs returned 200 for all eight paths below. The first seven came from the four child maps in [wp-sitemap.xml](https://webwithdave.com/wp-sitemap.xml). The last came from the homepage language link. Sitemap membership does not establish Google indexing. Search Console coverage and inbound traffic remain unknown.

| Path | Observed content | Migration review |
|---|---|---|
| / | English homepage | Keep at root |
| /hello-world/ | Hello world! | Review before retiring |
| /new-page/ | New page | Check content and traffic |
| /test/ | test | Check content and traffic |
| /30-second-pitch/ | 30-second pitch | Check for links from résumés and profiles |
| /category/uncategorized/ | Category archive | Review before retiring |
| /author/david/ | Author archive | Review before retiring |
| /es/ | Spanish homepage with its own canonical | Decide how to preserve access during English-only launch |

The www homepage resolved to the HTTPS apex. [robots.txt](https://webwithdave.com/robots.txt) disallows /wp-admin/ with an exception for admin-ajax.php and advertises /wp-sitemap.xml. /sitemap_index.xml returned 404. Update any existing sitemap submission to /sitemap-index.xml at launch.

The new homepage retains #experience, #education and #about. Check old #skills and #home-form-header links against #expertise and #contact, and decide how to handle #services. Fragment compatibility requires page-level handling. The old Contact Form 7 flow is being replaced with email. No redirects were added in this audit.

## Repeatable measurements

- macOS 26.2, Chrome 159.0.8154.113, Node 22.24.0, Lighthouse 12.8.2. Direct HTTPS from this Mac. Actual link speed and ISP were not measured.
- Full-page Playwright captures with visible Chrome, reduced motion, device scale 1, animations disabled during capture and incremental scrolling for lazy images. Desktop 1440×900 viewport (1425×10708 PNG excluding scrollbar), mobile touch emulation 390×844 (390×12574 PNG). Both rendered the WordPress homepage after the initial browser check. Repeat these settings after migration.
- For each audit use a fresh visible Chrome profile, visit the homepage, wait for the actual page and two seconds, then clear the HTTP cache via Network.clearBrowserCache. Keep the session with disableStorageReset enabled. Run Lighthouse on that same page using simulated throttling, standard mobile then desktop preset, one run each. Use the same method after launch. The scores exclude the first browser check and are not first-visit measurements.
- Headless attempts returned a 403 browser check. Those captures and warm-cache diagnostics are excluded. Original JSON includes the exact emulation, throttling, timestamps and network records.
