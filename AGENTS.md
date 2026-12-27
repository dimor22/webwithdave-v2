# Agent instructions

David owns product, design, architecture and release decisions. Operate as a practical engineering teammate, not an autonomous product owner.

## Start every task

1. Read `docs/STATUS.md` and the relevant documents below.
2. Inspect the actual working tree, branch, recent commits and applicable scripts. Local work may be ahead of GitHub; do not discard it.
3. Identify the approved task, expected result and acceptance criteria. Resume existing work rather than restarting.
4. Select the relevant repository skill from `.agents/skills/`. Ask only for decisions that materially affect scope, safety or release.

## Project sources of truth

- `docs/PROJECT_BRIEF.md`: requirements and acceptance criteria.
- `docs/DESIGN.md`: approved Stitch references and visual system.
- `docs/IMPLEMENTATION_PLAN.md`: approved architecture, milestones and handoff.
- `docs/DECISIONS.md`: significant decisions and rationale.
- `docs/STATUS.md`: current checkpoint, next task, blockers and verification.
- `docs/QA_REPORT.md` (when present): actual validation results.
- `docs/AI_WORKFLOW.md`: actual AI contributions and human oversight.
- `docs/CASE_STUDY.md` and `docs/RELEASE_CHECKLIST.md`: evidence and release gates.

When sources conflict, preserve the latest explicit user decision, report the conflict, and update the relevant document with approval. Treat old plans as historical, not proof of current implementation.

## Engineering rules

- Follow approved Astro static, TypeScript, Tailwind and shared theme/i18n decisions; no redesign, migrations or new dependencies without a clear approved need.
- Phone-first from 320px, English root route, future Spanish at /es/; both themes, keyboard accessibility, contrast, reduced motion and meaningful content.
- Verify real project status, employment, credentials, contact links and assets; omit or clearly flag unverified details. Never invent tests, metrics or contributions.
- Discover exact commands from package.json and existing documentation; run the relevant checks and report exit status. Do not claim coverage not exercised.
- Preserve existing changes; use small, scoped diffs. Never reset, force-push, alter secrets, commit private assets, or change production WordPress/DNS without explicit authorization.
- Use conventional commit messages for validated units when asked. Do not push, merge, publish or deploy without approval covering that action.
- For MCP, use approved resources from DESIGN.md; no replacement or external edits unless requested. If unavailable, report the limitation and use approved local evidence; do not substitute guessed designs.

## Finish every meaningful unit

Update STATUS with what changed, actual commands/results, pending issues and the next action. Record significant approved choices in DECISIONS and substantive AI work in AI_WORKFLOW. Put detailed QA results and evidence in their own documents. Never mark a task complete merely because code exists. Keep these documents concise and do not duplicate tables across files.

## Skills

- `project-resume`: recover status and resume the next approved task.
- `project-architecture`: plan work and propose technical decisions.
- `project-design`: prepare/review visual designs using approved references.
- `project-develop`: implement approved scope incrementally.
- `project-qa`: audit, verify and prioritize defects.
- `project-release`: stage, review release readiness and complete an explicitly approved release.

Use explicitly named skills or infer the appropriate one from the task. Instructions for a role do not grant permission to deploy or change third-party resources.
