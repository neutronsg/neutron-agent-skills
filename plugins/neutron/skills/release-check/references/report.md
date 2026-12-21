# Release decision and draft record

Start with what blocks validation or promotion and the next action for each blocker. Distinguish an actual mismatch, an unverified critical property and optional missing paperwork. Never authorize deployment.

Keep one draft the PM can use. Include the following where relevant.

- **Candidate.** Version, release branch, head SHA, target environment, tested artifact digest or build and current production version.
- **Scope.** Summarize the match to the Fix Version. Name missing, partial, reverted and unexpected changes and distinguish verified patch releases.
- **Readiness.** Link the applicable CI and validation results. Summarize material security findings and unknowns, required independent tests, remaining approvals, owners and release conditions. A different build needs fresh validation and approval.
- **Recovery.** For each consequential change, give the containment or recovery action, what remains and who decides. Include a post-deploy success signal, observation window and owner, or flag what the team still needs to decide.

Group related changes. Reuse links and call out exceptions. Leave out per-ticket logs and empty tables unless the project requires them.
