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

## RS-01 Cloudflare account verification — 2026-12-22
- Cloudflare account `viiversion` contains `viiversion-personal-web-staging` deployed 2026-12-07; bindings include Browser Run `BROWSER` and `BROWSER_WORKSPACES`, so missing binding is not established as a cause.
- Direct Cloudflare Browser Rendering `/content` probe using `https://example.com/` returned HTTP 429, error code 2001 `Rate limit exceeded`, with provider retry interval 23055 seconds (~6h24m). This is verified account-level Browser Rendering rate-limit evidence; not a reason to change code, credentials, or redeploy the Worker. Do not repeat the probe until allowed.
- Existing Personal Web browser `start` run 50857611737 failed at `launch` with masked `BROWSER_FAILURE`. The 429 supports capacity/quota exhaustion as a likely cause but does not independently prove the precise launch failure. Original Basket Seafood menu and photographs remain unverified.
- Next: when Cloudflare quota permits, run a fresh minimal browser test and only then reopen Google Maps/gallery; otherwise use existing authorized photo artifacts/restaurant-supplied materials, keeping provenance. RS-01 active.

## RS-01 saved evidence audit — 2026-12-22
- Downloaded and visually verified original Maps screenshot artifact 17453370567 (run 50835887877): facade/signage red-white-gold, 5.0/32 reviews, address and phone confirmed; Overview/Reviews only and Add website prompt. Map canvas shows US region, so do not use it as a local map. Source: https://github.com/mirozdanie6v/viiversion-personal-web/actions/runs/50835887877/artifacts/17453370567
- Saved start log 50835522805 confirms 91 photos. Full inspection artifact 17453086052 contains 12 distinct gallery background thumbnail URLs; preserve provenance at https://github.com/mirozdanie6v/viiversion-personal-web/actions/runs/50835990110/artifacts/17453086052. Direct HTTP retrieval from current environment failed; photo contents, menu and rights not verified. Gallery extraction artifact 17452738631 shows limited view and May 2026 photo caption, not a menu. Inspections 17452193862 and 17454070130 did not contain gallery image bytes.
- Repository assets directory contains README only. Drive search found planning document and working folder, no separate original menu. Failed browser runs 50843565762, 50857355248, 50857611737 have no artifacts. No Browser Rendering requests repeated.
- Next: retrieve the 12 already observed thumbnail URLs through a permitted ordinary HTTP route, classify visually, verify menu/prices and usage rights; if insufficient, obtain original materials or resume gallery after provider retry interval. Keep RS-01 active and demo data labeled.

## User-authorized concept delivery
RS-01 deferred with partial evidence; proceed with existing Maps image and source capture link. Seven-section presentation retained and four-page graphic menu concept expanded. Eight illustrative bilingual dishes and prices added to interactive menu; explicitly not official. RS-06 active: CI and live visual acceptance pending. Original photos not locally embedded; existing remote image retained. No Browser Rendering calls.

## RS-06/07 deployment correction
CI 465ed9d: Build check, build QA and public smoke passed; smoke did not test Basket routes. Production workflow did not trigger on Basket files. Added scoped trigger and route-specific post-deploy content checks for both hosts. Live and visual acceptance pending; RS-01 remains deferred.

## Seven-screen revision
Implemented single active screen, swipe, arrows, dots, keyboard, zoom, two QR sign layouts, commercial terms and expandable demo menu cards. Existing remote photo and QR service retained; no original menu or dish photos added. RS-06 remains active until visual and functional acceptance. Previous production 50862218094 passed both routes. RS-01 deferred.

## Approved v1.4 structure — current state
RS-02 active; RS-01 deferred, RS-03–07 pending. Prior implementation rejected. User authorized publication of the standalone schematic archive only, not production redesign. Exact Drive HTML copied to /demo/basket-seafood/wireframes-v14.html; live verification pending. Linear document: https://linear.app/viiversion/document/basket-seafood-plan-rs-01-rs-07-v14-b543e27c132c

## V1.5 standalone interactive presentation — 2026-12-23
- Added separate `basket-seafood/presentation-v15.html` only; original routes and DNS unchanged. Commit `ec4f44c5688460ad6d8451c0ecda0d86fceab1cf`. Source blob `85ca3a60b91f67e629b732c6de4c40ac736b3b3f`; both HTTPS hosts returned HTTP 200 and identical blob bytes. Public URL: https://viiversion.com/demo/basket-seafood/presentation-v15.html.
- Build check 51366412691, build QA 51366412613, smoke 51366412584 and production deploy 51366412833 succeeded. JS syntax and 21 simulated screen/language renders, filter and comparison state verified. Actual mobile/browser visual QA and user approval still pending; no claim of approved art direction. CC0 illustration credited; original menu and photos not verified, mock QR inactive. RS-02 remains active until visual approval; production redesign not substituted for separate concept delivery.

## V1.6 artwork-driven preview — 2026-12-25
- Recovered original approved v1.4 structure and matching художественный эскиз from Drive (SHA256 e07fda90761bbf1fb78a5f32e1604e1f5f9f44e2794b5039b02caf811511b3a9); separate `presentation-v16.html` preview uses original conceptual artwork as source for selected crop views. Existing v1.5, menu, index and DNS preserved.
- VI/EN/RU, comparison, navigation, demo menu and commercial terms retained. 21 simulated screen/language renders, comparison state and category test passed. Genuine restaurant menu, prices and photographs still unverified, QR is a non-scanning concept. Preview deployment and real visual/user acceptance pending.

## V1.6 preview verified — 2026-12-25
- Preview source commits `5ee22867c7e28407b3ac4dd432ade3f71773aba5` and `79a576b1d0c41bd1217ccd0c408f4ee0d93e1743`; final deploy 51825801740, build/QA/smoke succeeded. Both HTTP routes returned 200; Worker source blob `7a0a758f4ed3aef58053c2ad41e2e15d22764af3`. Original PNG download SHA matches Drive.
- Actual desktop browser verified all 7 screens and image loading, comparison after-only, RU locale, drink category and price 12.900.000 ₫. Visual issues in hero crop, menu sizing and seasonal image fixed and verified. Mobile physical acceptance and owner final approval remain pending. Public candidate: https://viiversion.com/demo/basket-seafood/presentation-v16?preview=79a576b. Original v1.5 unchanged; no actual restaurant content/QR claims.

## V1.7 compact latest approved mobile-flow preview — 2026-12-26
- Recovered exact latest ChatGPT approval context, conversation 6b2eb43b-35bc-83ec-b9e0-ca8f834f254c, messages 3e9b4374-a69e-488e-8820-84cd98bb8555 (full contents), fb394c22-f567-484c-b607-fbea22474863 (final independent-screen UX). Image-group binary URLs and inline widget source are not exposed by conversation reader; exact image identity not guaranteed. Retained recovered original v1.4 artwork as concept, missing originals marked, no new unlicensed pictures.
- New standalone `presentation-v17.html`: compact mobile independent active screen, exact approved RU copy with VI/EN localizations, local visual art, compact before/after, four menu layouts, Maps historical data labeled, VI/EN demo menu with sample prices, QR demo, price/terms archived expiry shown. One CTA within active screen, arrows/dots + swipe, no stretched neighboring slides. 21 simulated renders/filter/comparison passed. Existing v1.5/v1.6 and digital menu preserved. Live/visual acceptance pending.

## V1.8 exact visual reference preview — 2026-12-26 02:24 ICT
- Owner explicitly requested deployment to the existing VIIVERSION domain, not a separate ChatGPT Site. Extracted seven original rendered DOMs (SHA256 e57b1fbc38d4a7528433ada783197a53e55d4fd72b4a45dcd1bd2e3595edeab7), all 19 original image bytes verified independently; separately reconstructed renderer CSS and navigation, not a screenshot collage. HTML and 19 local assets verified Git blob SHA; noindex/nofollow and a visible concept disclaimer; all photographs are visual references, not verified Basket originals, commercial use not cleared. No new live claim; v1.5–v1.7, current menu and other website routes unchanged. New candidate /demo/basket-seafood/presentation-v18.html awaits CI/live/mobile verification and owner acceptance.

## V1.9 layout correction — 2026-12-26
- v1.8 was published via Deploy 51836296794 SUCCESS, 19/19 exact live JPEG SHA256, existing root/v1.7/menu HTTP 200 with browser UA; Cloudflare only injects its existing analytics beacon into served HTML. Real browser visual QA found invalid nested buttons in slide 2, HTML5 parser moved three images and navigation outside hidden slide containers. User asked for clear interactive mobile presentation and big numbers. Fixed nested tile buttons to valid non-button wrappers with keyboard/zoom behavior, independent section wrappers, 7 large fixed numeric controls and prev/next, no accidental spill, original photos and content retained, existing interactive menu linked from screen 4. HTML5 parser validation: exact seven section children, 19 images all inside slides, zero nested buttons, one default visible section, nine fixed navigation buttons. Same v1.8 URL repaired, v1.9 alias added; prior commit preserved. Await real live browser verification and owner review.


## V2.0 actual source menu draft — 2026-12-26
- Owner supplied six Maps/menu screenshots (source photo evidence). Maps screenshot shows 5.0/34 reviews (not verified as live count). The RU/CN and VI/EN/KR menus agree on four combos: 999,000 ₫ and 699,000 ₫, each for 2–3 people. A new standalone bilingual menu-v2.html has 31 transcribed positions: 15 matching legible prices, 16 unclear or inconsistent prices explicitly require restaurant confirmation. Original photo crops and source menu pages are retained; no invented prices. New QR encodes https://viiversion.com/demo/basket-seafood/menu-v2.html.
- New separate presentation-v20.html preserves v19 and previously approved structure, with real food/Maps evidence, seven screens, corrected navigation, and actual menu QR. ImageGen returned 429 usage_limit_reached; no fake artistic AFTER used. Comparator shows supplied BEFORE and explicit pending conceptual AFTER. Remaining third-party artwork marked as visual references; rights not confirmed. Static HTML5 (7 sections, one active, no nested buttons), 21 image paths, price checks and JS syntax passed. Live/mobile QA and restaurant approval pending. Not official menu; no client contact or profile edits.

## V2.0 live read-back and text repair — 2026-12-26
- Commit 1cecef55dcaba3b2108dde9546bacf8f9fff387c verified, Build 51843466388, QA 51843466441, Smoke 51843466415, Deploy 51843466405 all SUCCESS. Real cloud Chrome opened https://viiversion.com/demo/basket-seafood/presentation-v20; seven screen jumps, all 21 image loads, slider Home 0% / End 100%, actual menu link passed. Menu https://viiversion.com/demo/basket-seafood/menu-v2.html: Vietnamese and English, categories 4 combos / 8 sides / 4 extras / 15 drinks / All 31, nine images loaded, no desktop horizontal overflow. Physical mobile viewport and camera scan not tested. Found a text replacement typo and stale third-party image accessibility labels during live test; this minimal source correction addresses them. ImageGen remains blocked by quota, artistic food comparison and graphic/seasonal artwork are not final. Owner acceptance and restaurant source confirmation remain open.


## Owner-directed rollback — 2026-12-26
- Owner rejected the V2.0 presentation and menu-v2 and explicitly requested immediate restoration of V1.9 and original menu. No further design work authorized. The existing presentation-v19.html and menu.html were left unchanged; their verified Git blob SHAs before rollback are 35fd9d04870c7b71a21da90a6b8391802e952931 and a794767b06bc0dcdcb1de8a50486b8115d12b49c. Only the two new V2.0 HTML entrypoints are replaced with a noindex redirect to the previously live V1.9 and original menu routes. All uploaded source photos and history remain retained. CI, deployment and live redirect verification pending; no changes outside Basket.


## Separate menu-v3 design preview — 2026-12-26
- Owner requested a full visual digital menu separate from presentation. New noindex `basket-seafood/menu-v3-preview.html` uses cream/navy palette and existing approved V19 visual references (hero slide-04-01; two general seafood styling reference cards, clearly labeled; no fabricated curry photographs). Four combo cards; 31 extracted menu positions from user screenshots: 15 matching values and 16 price-confirmation entries; VI/EN and categories in a reusable embedded configuration schema; no new customer contact or actual order claims. Static JS syntax and all eight category/language simulated interactions passed. Presentation and existing menu routes remain unchanged. Await deploy/live visual and owner acceptance; illustrative photo rights and restaurant prices require confirmation.

## RS-05 photo-rich concept preview V4 — 2026-12-25
Owner rejected text-dominant V3. New isolated noindex `basket-seafood/menu-v4-preview.html` uses 12 actual visually reviewed Pexels images, self-hosted with source attribution and explicit reference labels. No owner BEFORE photograph or earlier unverified stock reference reused. Four flagship combo photographs; 11 photo-assisted item cards; 31 original transcribed rows (15 matching prices; 16 ask). Photos are not exact Basket dishes; restaurant approval required. JavaScript compiled successfully. Existing V19, V3 and canonical menu untouched. Deployment/live interaction checks pending.

## RS-05 premium image menu V5 — 2026-12-26
Owner approved premium original food art direction. Five root-generated and visually checked JPEG illustrations (hero, C1–C4) replace only V4 hero and combo media in new isolated noindex `basket-seafood/menu-v5-preview.html`. Original 31 data entries and prices/detail preserved exactly (15 matching, 16 confirm); all CSS identical, JS syntax PASS. All images labeled as visual concepts; 1/2 lobster, 3/4 no lobster, Cajun vs Pad Pong distinct. Supporting stock photo credits retained. V19, canonical menu and V4 untouched. Deployment and live visual checks pending.

## RS-05 isolated mobile-first menu V6 — 2026-12-26
Owner requested explicit UX correction: Russian localization, clear combo tiers and avoiding repeated generic cards. V6 `basket-seafood/menu-v6-preview.html` uses two distinct lobster/no-lobster cards, exact Cajun/Pad Pong sauce choices via buttons, swipe and arrow keys, visible prices and compact masthead; 4 compact sticky categories, grouped drinks (4 soft/3 beer/8 soju), 31 items with Russian translations, existing VI and EN item names/details and all original prices preserved (15 matching, 16 ask). Five existing approved V5 images reused, stock thumbnail credits retained with illustrative labels; no new images, not official restaurant menu. JavaScript syntax PASS and item-level identity audit 31/31. Existing menu/V19/V5 unchanged; CI/live verification pending.
