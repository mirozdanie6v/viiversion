# Basket Seafood — recovery state
2026-12-22
Baseline: 97560e31f3caf8282cb4936c65311e672b6371e1; PR #46 merged. Existing bilingual menu concept and price editing preserved. Original menu and prices unconfirmed; visual/mobile acceptance and live deployment unconfirmed. Historical CI success recorded in Google Drive, not a live acceptance result.
Active: RS-01 — verify original materials and provenance. Do not substitute demo data.
Linear creation blocked: workspace free issue limit (HTTP 400). GitHub queue is authoritative until Linear can be synchronized.
Source: https://docs.google.com/document/d/13JxrE3o5QIYocgy2qTMFFGr93GpZ3tBLj5sO5PDfEcE/edit
Target: https://viiversion.com/demo/basket-seafood/ and menu.html.

## RS-01 browser recovery — 2026-12-22
- Failure [run 50843565762](https://github.com/mirozdanie6v/viiversion-personal-web/actions/runs/50843565762): browser recycled; attempted `click` on stale workspace before inspection, `BROWSER_FAILURE` at execute stage. Not a gallery/content failure.
- Recovery `read` [run 50857099108](https://github.com/mirozdanie6v/viiversion-personal-web/actions/runs/50857099108) failed at restore; `diagnostics` [run 50857237264](https://github.com/mirozdanie6v/viiversion-personal-web/actions/runs/50857237264) also failed at restore. Old workspace cannot be trusted; do not replay click.
- Fresh public Google Maps browser start [run 50857355248](https://github.com/mirozdanie6v/viiversion-personal-web/actions/runs/50857355248) was requested. Its outcome and original gallery assets must be checked before claiming recovery.
- Original menu, prices and source photographs remain unverified. RS-01 stays active; RS-02 remains pending. No restaurant profile edits or client contact.

## RS-01 confirmed recovery outcome — 2026-12-22
- Stale checkpoint closed successfully: [run 50857512091](https://github.com/mirozdanie6v/viiversion-personal-web/actions/runs/50857512091), response `ok:true,closed:true,workspaceId:null`.
- Clean Google Maps start attempted: [run 50857611737](https://github.com/mirozdanie6v/viiversion-personal-web/actions/runs/50857611737), failed at `launch` with `BROWSER_FAILURE` before page access. This is a Personal Web/Cloudflare Browser Run launch blocker; it does not establish Google Maps access restrictions.
- Next: diagnose Cloudflare Browser launch/runtime health, repair minimally, verify bridge with public fixture before retrying real restaurant gallery. Do not mark menu, photographs or RS-01 complete.
