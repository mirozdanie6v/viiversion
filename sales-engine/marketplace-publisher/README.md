# Marketplace Publisher — Phase 1 (read-only)
A minimal Cloudflare Worker to authorize an owner account with SideProjectors and discover the authenticated MCP tool schemas. No model API or dependencies. No listing write endpoint, paid service, cron, or new database. The registry uses the official SideProjectors OAuth endpoints verified 2026-12-19.

## Status
- Local tests simulate OAuth registration, PKCE, invalid state, MCP initialize and tools/list, deny unauthorized access and publication. Real account OAuth and real Workers runtime still unverified.
- Use the existing Sales Engine Commercial Matrix as source of truth. No prices or products copied into source. Prior approval package stays private in Library.
- The current first-stage browser session intentionally stores encrypted short-lived tokens in Secure HttpOnly cookies. It does not support unattended background operation or refresh yet. Only after authentication and tool capabilities are verified, add server-side encrypted token storage, refresh and explicit per-SKU approvals. Never expose tokens in logs, URLs or commits.

## Deploy only after billing is checked
Account: viiversion; proposed script: viiversion-marketplace-publisher. No existing script under that name as of 2026-12-19. Do not activate paid subscriptions or use billable add-ons. Current connected account returns 403 for billing/subscriptions; owner must confirm actual Workers plan/usage and hard cost controls. Set PUBLIC_ORIGIN to the exact assigned HTTPS origin; ADMIN_CODE and SESSION_SECRET to distinct high-entropy secrets via deployment secret bindings. No actual values in source. Current draft is designed for a tiny manual pilot, no recurring traffic. Ideally restrict ingress with existing owner access controls. Do not enable request tracing that records credential-bearing request data, query strings or headers; use redacted diagnostics only.

Cloudflare runtime compatibility date: 2026-12-19. Entry module worker.mjs. Run: node --check worker.mjs && node --test worker.test.mjs. Then verify /health, authenticate owner, connect SideProjectors, inspect /tools. MCP version 2025-11-25 matched public endpoint. Actual live account tool schemas may differ.

## Next phase
Inspect actual tools/list, reconcile exclusive vs repeated license policy; confirm publishing is permitted and free. Prepare MAX TOUR neutral release and approve exact archive, screenshots, pricing and license. Only then implement an allowlisted write action with explicit one-time approval and receipt checking. Never publish unapproved listings.
