---
name: project-release
description: Prepare or execute explicitly approved staging or production releases, check release gates, backups, rollback and post-deployment verification.
---

# Release safely
1. Read AGENTS, STATUS, QA_REPORT, RELEASE_CHECKLIST, deployment docs and case study; inspect branch, commits, build and actual target. Verify approval for the exact environment/action.
2. Confirm no unresolved critical/high blockers, known limitations disclosed, build/test evidence, accurate content, production URLs and contact route. Ensure backups/rollback are verified and preserve legacy services.
3. If only preparation is authorized, report artifact/build, target, commands, risks, backup/rollback and ask for deployment approval. Do not change DNS, production, hosting or delete prior installation.
4. Execute only explicitly approved actions using existing deployment process. Verify actual public page, assets, navigation and key behavior. If failures occur, pause, report and follow approved rollback; never claim success without observations.
5. Archive approved comparable after-evidence, release reference, date and verification in STATUS, QA_REPORT, CASE_STUDY and AI_WORKFLOW as relevant. Record remaining work; do not push or tag without authorization.

