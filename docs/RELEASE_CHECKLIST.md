# Hostinger release checklist

The December 28 staging upload is the latest verified build. David owns the production decision. Recheck any item affected by a subsequent change.

## Evidence and staging

- [x] Capture WordPress full-page screenshots and original mobile and desktop Lighthouse reports. Record [baseline scores](CASE_STUDY.md) and the [measurement procedure](evidence/before/README.md).
- [x] Inventory the public WordPress URLs, robots rules, sitemap, and contact form. Document the switch to email.
- [x] Confirm the production origin, canonical and social metadata, robots output, and sitemap.
- [x] Run diagnostics and a static build. Upload to staging and check the served homepage and assets.
- [x] Verify responsive layout, keyboard behavior, both themes, persistence, and mail link destinations in [Chromium](QA_REPORT.md).
- [ ] Restrict staging access separately from production. Verify an anonymous visitor cannot view the protected preview.
- [ ] Review permission to publish any raw captures. Family photos and contact details are visible in the originals. Keep unapproved files out of Git.

## Before replacing WordPress

- [ ] Review prior dependency audit findings. Record any remaining limitations from native zoom and screen reader testing.
- [ ] Review remaining public links, the favicon, and the sharing card. Check a physical phone and the mail client handoff.
- [ ] Decide which [legacy URLs and anchors](evidence/before/README.md) to preserve, redirect, or retire. Check Search Console for indexed pages and inbound traffic if available.
- [ ] Confirm the production document root, HTTPS on both hostnames, and existing Hostinger redirects.
- [ ] Back up WordPress files, hidden files, database, and hosting rules. Record a private backup reference. Verify restoration in isolation and retain a recoverable copy outside the public root.
- [ ] Identify the exact release commit. Rerun the [validation commands](../README.md#verify-changes) on the release candidate. Reconcile `dist/.htaccess` with host rules and confirm the archive includes hidden files.
- [ ] Obtain David’s explicit approval for the production change and rollback plan.

## Cutover and recovery

- [ ] Publish the contents of `dist/` in the confirmed document root. Exclude ZIP files, macOS archive metadata, source files, and backups.
- [ ] Check the homepage, images, fonts, navigation, email links, robots file, sitemap, and approved legacy paths from an external browser. Verify that `www` returns a 301 to the HTTPS apex with path and query preserved.
- [ ] If critical checks fail, stop the rollout and follow the approved rollback plan. Restore the prior document root and host rules, recover the database if affected, and verify WordPress and contact access.
- [ ] After successful verification, record the release commit and date. Repeat the baseline procedure, save reviewed evidence under `docs/evidence/after/`, update the case study and status, and check sitemap submission if Search Console is available.
