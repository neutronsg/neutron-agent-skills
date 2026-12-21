# PR review report

Lead with a merge recommendation for the reviewed head SHA and ticket. State the decisive reason.

- **Needs changes** for a defect or unmet requirement that needs a PR change. Include broken acceptance criteria, wrong release targets, access violations, data loss and missing regression coverage for consequential behaviour.
- **Hold** when a required check or prerequisite is pending, the head moved, or an important question prevents a decision. Say what would clear it.
- **Recommend merge** when the behaviour is supported, required checks pass on the reviewed revision and no blocking issue remains. Identify any agreed release conditions and their owners. A person approves.

List actionable findings in impact order. Give a repo-relative path and line where available, the triggering condition, consequence, supporting code path or test and a focused correction. Keep uncertainties separate. For an isolated snippet, use its supplied identifiers and explicitly mark the head and CI unverified.

Briefly state what was checked, which important behaviour remains untested and whether CI applies. Reuse a run link instead of copying logs. The opening verdict, SHA and this summary serve as the AI review record for the engineer to attach. Do not post it. Never infer human approval from this record.
