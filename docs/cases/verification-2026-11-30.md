# Case library — verification scope

**Checked: 2026-11-30 (Asia/Bangkok).** [All cases](README.md) · [Earlier repository and engineering audit](../github-portfolio-review.md)

## Public application checks

Checks used VIIVERSION Demo Studio inspection, browser capture and scenario execution in isolated, unauthenticated Chromium sessions. Desktop captures used 1280 × 800; mobile checks used 390 × 844; the two hospitality recordings used 430 × 900. These checks cover browser behavior at the time of inspection, not continuous uptime or deployment/source parity.

| Application | Observed result | Customer navigation checked |
| --- | --- | --- |
| LUME | HTTP 200; desktop/mobile UI inspected | Home → menu → reservation interface; recorded scenario passed |
| The Cloud | HTTP 200; desktop/mobile UI inspected | Home → atmosphere positions → booking inputs; recorded scenario passed |
| AVE Dental | HTTP 200; no horizontal overflow at the checked widths | Home → services and prices |
| G-Beauty | HTTP 200; no horizontal overflow at the checked widths | Landing → Mini App |
| TRUE SURF | HTTP 200; no horizontal overflow at the checked widths | Home → lesson-selection entry |
| Russian Information Center | HTTP 200; no horizontal overflow at the checked widths | Home → tour catalog |
| Love Travel | HTTP 200; no horizontal overflow at the checked widths | Home → catalog |
| MAX TOUR website reconstruction | HTTP 200; no horizontal overflow at the checked widths | Home → Nha Trang tour catalog |

AutoWorld, MAX TOUR Mini App, UNIQ Smart Rent, PET NIKA and the VIIVERSION website have earlier actual recordings in the [walkthrough collection](../assets/demos/README.md). Their dated scope is documented there rather than represented as a new deployment certification.

The first image inventory counted unloaded lazy images on G-Beauty and the MAX TOUR website. A follow-up scrolled the page to trigger loading: no failed home-page images remained. One MAX TOUR image request was aborted during navigation, which does not establish an unavailable asset.

## Known limits and open work

- The MAX TOUR website reconstruction has incomplete navigation: several menu entries point to `page-not-found`. Its supported routes and remaining external-media migration are documented in the source repository.
- G-Beauty and the website reconstruction still depend on external media. Rights, business-content approval and a controlled media migration remain release work.
- Demo role switches, browser-local state, presentation dates, example availability and payment labels are not operational evidence. Per-case pages document the relevant boundaries.
- LUME and The Cloud mobile heuristics flagged small touch controls. This publication does not modify their application code or claim a complete accessibility audit.
- No customer forms, reservations, AI-provider requests or payments were submitted. Private administrative records, production authorization and live integration delivery were not tested.
- Toolkit/framework pages document source and usage. Proprietary product pages preserve the previously published scope; private source and implementation details were not opened for publication. Mini App Factory's existing detailed case remains unchanged.

## Publication integrity

The expanded library adds individual pages and navigation. Existing README and overview lines remain in their original order; existing case URLs and the Mini App Factory case are retained. No repository was removed, renamed, transferred, made private or assigned a license as part of this update.

New screenshots are actual public browser captures. LUME and The Cloud clips were produced with Demo Studio's scenario runner and optimized to 360 px width at 5 fps. Static WebP previews keep the GIF downloads optional. The [recording manifest](../assets/demos/manifest.json) and executable scenarios record source addresses, capture timestamps and data boundaries.
