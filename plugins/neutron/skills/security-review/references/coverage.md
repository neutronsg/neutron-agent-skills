# Where to look for gaps

Use this after tracing the system independently. Consider the domains that apply, including dependencies outside the changed files. Return a short scope summary, without a row for every control.

## Who can act?

- **Identity.** Follow sign-in, federation, account linking, recovery, session expiry and revocation. Check MFA for privileged users, personal admin identities, access reviews and audit trails. Check redirect restrictions and PKCE for public OAuth clients, reset links expiring within 15 minutes and invalidated by a new request or use, login throttling and removal of credentials from URLs in telemetry.
- **Authorization.** Check server-side action, resource and tenant decisions on APIs, bulk operations, nested records, exports, downloads, administration, jobs and callbacks. Credentials establish identity. They do not grant every action. Consider role changes while work is queued and whether an old session, link or cache retains access.
- **Mobile clients.** Look at device storage, backups, notifications, logs, links between apps and transport protections. Check sign-out, account switching and older supported builds. Leave enforcement with the server.
- **AI features and tools.** Trace which tenant's records enter retrieval, prompts, traces, responses and vendor retention. Check tool scopes, output handling and where the acting user's permissions and approvals are enforced. Content in a document cannot authorize an action.

## Where does each copy go?

- **Personal and confidential data.** Compare purpose with fields collected, exported and shared. Review encryption, processing regions, retention, deletion and restore behaviour for databases, caches, search indexes, queues, backups and third parties.
- **Logs and monitoring.** Check structured fields, request bodies, headers, query strings, exception context, retry payloads, tracing, analytics and SDKs. Prefer an allowlist of safe metadata. Check redaction before data leaves the service, telemetry access and retention. A useful regression check follows a synthetic marker through a known error event, confirms the event arrived and checks that the raw marker did not.
- **Files.** Inventory uploaders and generators by purpose, including legacy paths. Require an explicit server-side choice for public content and private defaults elsewhere. Check size, type, scanning and quarantine before delivery. Follow originals, thumbnails, previews, temporary files and generated exports through storage policy, download authorization, CDN cache keys, signed link scope and lifetime, revocation and deletion. A protected download controller cannot establish that storage itself is private.

## What can cause a side effect?

- **APIs and inputs.** Check server-side validation, writable fields, parameterized queries, safe command handling, output encoding, CSRF protection where credentials are automatic, origin policy, error responses, resource limits and destinations for outbound requests.
- **Asynchronous work.** Check dispatch after commit, job identity and permissions, payload minimization, delayed retries, concurrency, dead-letter access and reconciliation of an unknown outcome.
- **Integrations.** Account for each service's data, authentication, callback authenticity, freshness, ordering and deduplication. Check timeouts, outage isolation and alerts. Confirm non-production uses separate credentials, destinations and test recipients.
- **Business rules and abuse.** Review who sets prices, amounts, eligibility, limits, recipient lists and approval state. Include concurrent operations, duplicate delivery, refunds, reversals, payment audit trails, exclusion of card numbers and verification codes from storage, bulk sends, spend caps, provider invoice reconciliation and emergency stops.

## What operates the system?

- **Infrastructure and environments.** Compare declared and effective network exposure, private services, firewall reviews, service identities, least privilege and environment isolation. Check default-deny network rules, restrictions on service callers, rejection of plaintext APIs and obsolete TLS, certificate expiry alerts at least 30 days in advance, browser headers appropriate to the response, WAF, denial-of-service protections and application limits.
- **Secrets.** Check references to managed secrets, scope, rotation and revocation. Include build output, CI, fixtures, app bundles and telemetry. Never request the secret value.
- **Delivery pipeline.** Check protected branches, review and approval rules, dependencies, lockfiles, pinned build inputs, runner permissions and release artifact identity. Check for admin bypasses. Match independent reviews to final PR heads and verify human approvals separately. Confirm required static analysis, dependency and secret scans block serious findings. Investigate skipped security checks and whether results apply to this revision.
- **Detection and recovery.** Check audit coverage, alert ownership, containment, restoring backups and recovery of external effects. Review unresolved incidents and independent assessment findings. Confirm required VAPT scope, provider qualifications, remediation and retests under the project's rules.

For deeper project requirements, use the applicable version and scope of OWASP ASVS for web/API controls and MASVS for mobile. This guide is self-contained. It does not establish conformance to either standard.
