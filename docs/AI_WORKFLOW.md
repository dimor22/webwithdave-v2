# AI-assisted engineering workflow

The purpose of this log is to demonstrate an intentional, verifiable process—not to claim that AI did work it did not perform.

## Roles (planned)

| Role | Responsibility | Human validation |
|---|---|---|
| Architect | Scope, architecture, requirements, risks | Approve tradeoffs and acceptance criteria |
| Designer | Stitch concept and shared dark/light design system | Approve layout, hierarchy and accessible contrast |
| Developer | Astro components, themes, tests | Review actual code, run builds and test interactions |
| Reviewer | QA, accessibility, SEO, performance | Inspect findings and verify corrections |

Record the real tools used (e.g., Copilot agents, Google Stitch MCP, ChatGPT), their actual outputs, changes made by David, and any rejected or corrected suggestions. Do not list a tool as used just because it was proposed.

## Decision log

| Decision | Rationale | Status |
|---|---|---|
| Single-page MVP | Timeboxed recruiter-facing release | Proposed |
| Astro static output | Content-driven portfolio, minimal backend complexity | Proposed |
| Shared light/dark themes | Consistent design, user preferences | Proposed |
| Clearly marked in-progress projects | Accuracy and credibility | Proposed |

## Work log

| Step | Start/end | Tool/agent | Output | Human review / evidence |
|---|---|---|---|---|
| Planning and baseline | Pending | ChatGPT | Initial scope and qualitative browser observation | Verify against production |
| Design | Pending | TBD | Pending | Pending |
| Implementation | Pending | TBD | Pending | Pending |
| QA and deployment | Pending | TBD | Pending | Pending |

## Architect handoff prompt

Read docs/PROJECT_BRIEF.md, docs/CASE_STUDY.md, and docs/RELEASE_CHECKLIST.md. Inspect the current repository. Produce a minimal implementation plan aligned with the three-hour target. Do not alter production, publish private information, invent client results or mark tests passed without evidence. Preserve the shared theme system. Identify any missing factual inputs and measurable acceptance criteria. Keep the plan actionable for the design and developer agents.
