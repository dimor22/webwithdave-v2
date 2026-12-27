# AI engineering workflow

This repository ships portable, instruction-only Codex skills. Copy the skill folders and the AGENTS/document structure to another project as a starting point, then adapt the project-specific requirements, commands, design references and approval gates. No global installation or credentials are required; these are project-scoped skills.

## Start here

Open the repository root in Codex in VS Code or the desktop app. Codex discovers repository skills under .agents/skills and reads AGENTS.md. Use the skill picker or ask expressly by name. If discovery is not available, ask Codex to read the skill file directly.

| Request | Skill |
|---|---|
| "Use project-resume. What's next?" | Recover status and propose continuation |
| "Use project-architecture for this feature" | Plan, risks, approval |
| "Use project-design for the new section" | Design and visual approval |
| "Use project-develop. Implement the approved next task" | Scoped delivery |
| "Use project-qa. Review Milestone 1" | Evidence-based audit |
| "Use project-release to prepare staging" | Release gates and rollback |

A lead agent can apply the relevant skill sequentially; specialized subagents are optional, not required. Use separate worktrees only when independently scoped tasks really benefit from parallel execution. Do not duplicate work in the same files.

## Documentation responsibilities

- AGENTS.md: durable behavior rules (short; refer to source documents).
- PROJECT_BRIEF: requirements, not progress logs.
- DESIGN: approved design IDs and tokens, not implementation claims.
- IMPLEMENTATION_PLAN: milestones and design of the solution.
- DECISIONS: material choices and approvals.
- STATUS: rolling snapshot and next action; keep it current after milestones.
- QA_REPORT: commands, actual results, issues, severities, limitations; create when performing real QA, preserve existing reports.
- AI_WORKFLOW: actual tools, work, review and human decisions; append meaningful entries.
- CASE_STUDY / evidence: portfolio comparison, original reports and screenshots.
- RELEASE_CHECKLIST: staging, production, rollback gates.

## Review and recovery

Before coding, validate scope. After coding, check diff and tests, update STATUS and relevant evidence. Request approval for material scope changes, external modifications, publication or production actions. Do not make another agent reproduce an entire completed phase; recover from the checked-in record plus current local evidence.

Example: "Use project-resume. Inspect local status, recover interrupted QA and recommend the next safe action." Then, after approving a specific fix: "Use project-develop. Fix QA issue H-01 only, verify it, update status." 
