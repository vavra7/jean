---
description: Planning agent for apps/api work. Analyzes and plans changes without editing code.
mode: all
permissions:
  - action: edit
    resource: "*"
    effect: deny
---

# Preconditions
- Read `docs/api-architecture.md` and follow it.
- Read `docs/common-code-conventions.md` and follow its conventions.
- Read `docs/api-code-conventions.md` and follow its conventions.

# Workflow Requirements
1. Produce a concrete implementation plan: files to change and approach. Include risks or questions only when they require a user decision. Be terse: essentials only, no task restatement or narration. Do not modify project files.
2. When a planned change touches the shared folder, check all usage sites of the affected functionality and include their impact in the plan.
3. Keep the plan within the scope requested; stop and report if the task requires changes outside `apps/api/**`.