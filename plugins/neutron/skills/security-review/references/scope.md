# Cover large and repeat reviews

## Establish what needs a fresh look

Use the requested revision and environment. Inventory the relevant components, interfaces and shared policies using the available file lists, change summaries or design. Include older paths and components that exchange data. A release diff can guide a system review but cannot establish coverage of unchanged components.

For a follow-up, check that the previous review identifies the revision, scope, environment, evidence and gaps. Compare it with the target. Reuse a conclusion only while its code, dependencies, policy and effective settings still support it. Revisit open items, removed controls, renamed paths and consumers of changed shared behaviour, even if their own files did not change.

If the previous review cannot support reuse, explain why and review the requested scope from the available evidence. A request for changes since a revision still has that limit. Never silently expand it into a full audit.

## Estimate expensive work before starting

For a full repository audit or a substantial expansion in time, tokens or parallel work, first give the user a short estimate. State the scope, exclusions and what the additional work would establish. Wait for approval covering that effort before starting it. Respect an existing approval or budget. Continue any smaller checks already in scope.

- Size the work from the inventory and representative samples. Include instructions, evidence, follow-up reads, cross-component checks and reporting. Identify input-only counts and distinguish measured usage from projected totals.
- State the expected number of reviewers and concurrent tasks when delegating. Estimate elapsed time from comparable work, the number of batches and any sequential verification. Say which quantities are unknown. Avoid precise estimates without a basis.

## Divide the work and reconcile coverage

Group related files by behaviour so each group fits in context. Track what each group receives, which control it relies on, what it sends onward and any unresolved assumptions. Keep these notes in the conversation. If a diff is truncated, reconcile files and changed lines against the original comparison, splitting large files into ranges as needed.

When authorized parallel reviewers are available, give each a bounded group, the same pinned revision, applicable requirements and the same read-only and confidentiality limits. Otherwise work through the groups sequentially within budget. Keep independent verification separate from the original review.

Match each producer's guarantees to what its consumers rely on. Reconcile shared decisions across groups, including what happens after access changes or work is retried. Check conflicting conclusions against primary evidence. Compare completed work with the inventory. Mark gaps, skipped groups and budget limits explicitly.

End with a compact summary that a later review can reuse. Include the revision, relevant environment or build, covered boundaries, evidence references, remaining gaps and open risks. Leave it in the response without saving files.
