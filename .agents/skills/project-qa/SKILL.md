---
name: project-qa
description: Audit a feature or release candidate, run actual build and regression checks, inspect design/accessibility/responsive behavior and produce prioritized QA evidence.
---

# Audit and verify
1. Read acceptance criteria, STATUS, DESIGN, plan and relevant source. Inspect Git and existing evidence. Determine whether audit-only or fixes are approved.
2. Use actual package scripts; run build/type checks/tests as available. Check mobile and desktop both themes, keyboard, navigation, contact links, content, metadata and console. Use project-specified viewports and actual approved visual references. Do not submit real contact forms without approval.
3. Capture relevant evidence under docs/evidence when appropriate and approved for sharing. For Lighthouse, record methodology/environment; compare only comparable runs. Flag unavailable tools and untested behavior.
4. Create or update QA_REPORT: scope, commands/exit status, results, issues with reproducible steps and severity, limits and release verdict. Critical/high issues block release; prioritize lower severities by scope and risk.
5. Update STATUS and AI_WORKFLOW. If audit-only, do not edit application files; request approval for corrective scope. Rerun relevant checks after fixes; never mark unrun tests passed.

