# Decision log

Maintain a concise record of material decisions, including rationale, approval state and source. Add a row only for choices that affect architecture, scope, UX, operational risk or release; minor edits need no decision record. Supersede rather than silently erase older decisions.

| ID | Decision | Rationale | State / evidence |
|---|---|---|---|
| D01 | Single-page static Astro + TypeScript + Tailwind | Fast content-driven MVP without CMS/backend complexity | Approved; PROJECT_BRIEF and IMPLEMENTATION_PLAN |
| D02 | Mobile-first, 320px+; shared dark/light design tokens | Smartphone experience and consistent themes | Approved; DESIGN |
| D03 | English at /; Spanish later at /es/ | Recruiter-facing launch and reusable localized content | Approved; PROJECT_BRIEF |
| D04 | Use the four approved English-first Stitch screens; earlier Spanish screens are references | Preserve approved visual direction | Approved; exact references in DESIGN |
| D05 | Milestone 1 release first; expanded tests, CI and deeper evidence later | Manage time without sacrificing launch-critical quality | Approved; IMPLEMENTATION_PLAN |
| D06 | Preserve existing WordPress through staging and rollback | Protect live site and avoid irreversible changes | Required; RELEASE_CHECKLIST |
| D07 | Repository-local agent instructions, skills and rolling status | Reduce repeated prompts and preserve reusable context | Present on main in [AGENTS.md](../AGENTS.md) and [repository skills](../.agents/skills/) |
| D08 | Email only for launch, with a visible address and direct mail links | David chose email over social profiles or a form. | Approved by David during H-04 remediation |
| D09 | Show five roles and four education and certification entries | David confirmed the matching developer résumé entries. Distinguish expected and ongoing studies from awarded credentials. Exclude phone, PDFs and private client details. | Approved by David during H-05 remediation |
| D10 | Accept current homepage visuals (M-01) | David approved the site at c9ae1f8 before the new favicon and social card. | December 28, 2026 |
| D11 | Use https://webwithdave.com/ with a permanent www redirect | David confirmed the apex domain for Hostinger on December 28. | Approved for configuration only |
| D12 | Add LinkedIn alongside email | David supplied his public profile and requested an animated logo. Supersedes the email-only restriction in D08. | December 28, 2026 |
| D13 | Publish validated static builds to a dedicated deploy branch | David approved automatic staging updates from main. Production cutover remains separate. | December 31, 2026 |

For new decisions record the alternatives when relevant, who approved, date or reference, and consequences. Do not mark a proposal approved merely because it is implemented.
