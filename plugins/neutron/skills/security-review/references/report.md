# Engineering security review report

Write for the engineer who must act on the result. Lead with what affects release or the next design decision. Keep the report proportionate to the work.

- **Confirmed risks.** Order by likely impact and reach. For each, give the affected behaviour, who or what is exposed, a checkable code path, setting or test, and the smallest durable fix with a regression check. Group instances with a common cause. Explain what evidence survived rechecking and whether an independent reviewer verified it.
- **Unverified.** Explain what remains unknown, why it matters, how to resolve it and who can check. Distinguish an unverified deployment setting from a known defect. A missing transcript of a reliable check is a reporting issue unless the record itself is required.
- **Scope.** Summarize the flows, revision, environments and sources actually reviewed. Distinguish fresh checks from reused evidence. Identify consequential exclusions and how to finish a partial review. If nothing was found, bound that conclusion to what was checked.

For a release decision, flag unresolved material risks without authorized acceptance, critical unknowns and unmet mandatory requirements as blockers. A person with authority decides any permitted exception and records the risk, compensating controls, owner and follow-up. A proposed exception or unknown outcome is never acceptance.

Use the client's format and traceability when explicitly required. Reuse existing test runs and configuration references. Include findings outside the supplied form. Never paste raw secrets, personal data or a command transcript into the report.

## Example

**Hold release.** Private attachments use restricted storage, but `PreviewJob` saves their previews through the public media policy. Anyone with a preview link can read the generated copy in the reviewed configuration. Make generated copies inherit the source policy, restrict existing previews and invalidate shared caches. Add a regression test for both original and preview access after a role change.

**Unverified.** The storage owner needs to confirm effective production access and cache rules before promotion. The repository only contains staging settings.

**Scope.** Attachment upload, preview generation and delivery in the candidate source and staging configuration. Production exposure has not been established.
