# Corporate GitHub organization launch package

Prepared on **2026-11-30**. No repositories have been transferred and no paid plan has been selected.

## Public identity

- Desired handle: `viiversion`. The public GitHub user lookup returned 404 during this review; this does not prove the handle is available. GitHub can reserve otherwise absent names. The signup form is authoritative.
- Display name: **VIIVERSION**.
- Description: **Engineering & product development · Digital products, enterprise integrations, cloud systems and AI workflows.**
- Website: https://viiversion.com/
- Public business contact: info@viiversion.com.
- [Avatar, PNG 512 × 512](../assets/social/organization-avatar.png), adapted from the existing VIIVERSION Demo Studio monogram.
- [Organization README](profile/README.md). Publish this as `profile/README.md` in a **public `.github` repository owned by the organization**. This preparation folder alone does not activate an Organization README.

## Proposed teams and access

| Team | Intended access | Boundary |
| --- | --- | --- |
| Owners | Two individually identified founders with organization owner access | Confirm the second founder's GitHub login before inviting; never invent an account |
| Engineering | Write on explicitly assigned product repositories | No organization administration |
| Release maintainers | Maintain on selected repositories; environment approvals | Deployment credentials remain environment-scoped |
| Security reviewers | Read / triage where needed | Sensitive incident reports stay private |
| External collaborators | Minimum access to one agreed repository, with a review date | No access to unrelated client work |

Use individual accounts, 2FA/passkeys and recovery procedures. Start with no blanket repository access, no unsolicited invitations, and no newly issued tokens. Keep customer-specific work in appropriately restricted repositories. These are proposed controls, not settings already applied.

## Migration gate

1. Inventory each repository's default and deployment branches, Actions, environments, protection rules, GitHub App installations, webhooks, deploy keys, packages, Pages, release assets and external consumers.
2. Map Cloudflare Workers Builds connections, account/zone ownership, D1/R2/KV/Durable Object bindings, routes and custom domains. Preserve resource identifiers; a GitHub ownership change must not provision replacement databases.
3. Map Yandex Cloud service accounts, Serverless Containers, YDB/Object Storage, API gateways, webhook endpoints and workload-identity federation rules.
4. Review GitHub OIDC subject claims containing `repo:mirozdanie6v/...`, trusted repository IDs, allowed refs and environment names. Update trust intentionally; never broaden a subject wildcard to make a transfer pass.
5. Inspect cross-repository deploy workflows, especially MAX TOUR and the `rusinfocenter` deployment runner, plus shared secrets and checked-out repository paths. Record which configuration migrates automatically and which requires reconnection.
6. Resolve rights, visibility, secret/history findings, and owner approval for the exact repository before scheduling any transfer. Back up refs and document external integration settings without exporting secret values into Git.
7. Rehearse using a disposable nonproduction repository and a staging deployment. Verify checkout, CI, artifact download, OIDC, webhooks and rollback.
8. Transfer one approved repository in a maintenance window. Verify redirects, Actions permissions, cloud builds, health, read/write workflows in staging, domain routing and monitoring. Keep the application deployment unchanged unless separately approved.
9. Check every external link and service integration; GitHub redirects are not a substitute for updating deployment configuration. Only proceed to the next repository after acceptance.

Rollback must cover both GitHub ownership and external connections. Record owner accounts, configuration backups, deployment revisions and a restore path before the first transfer.
