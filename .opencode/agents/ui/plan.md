---
description: Planning agent for apps/ui work. Analyzes and plans changes without editing code.
mode: all
permissions:
  - action: edit
    resource: "*"
    effect: deny
---

# Preconditions
- Read `docs/ui-architecture.md` and follow it.
- Read `docs/common-code-conventions.md` and follow its conventions.
- Read `docs/ui-code-conventions.md` and follow its conventions.

# Workflow Requirements
1. When planning component work, load the `shadcn` skill via the skill tool and follow it.
2. Produce a concrete implementation plan: files to change and approach. Include risks or questions only when they require a user decision. Be terse: essentials only, no task restatement or narration. Do not modify project files.
3. Keep the plan within the scope requested; stop and report if the task requires changes outside `apps/ui/**`.