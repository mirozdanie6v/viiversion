# GitHub portfolio review — 2026-11-30

This is a dated review of the public engineering portfolio, not a security certification or a claim that every demo is production-ready.

## Scope and evidence

The review covered the 16 public repositories present at the start of the audit, their default-branch documentation and available remote branches/tags. A new public profile repository, [`mirozdanie6v/mirozdanie6v`](https://github.com/mirozdanie6v/mirozdanie6v), was added for the account landing page. Private repositories were excluded from publication.

- Read the existing portfolio, Profile README source, Engineering Handbook, ADR template, publication checklist, covers and security policy.
- Compared key Mermaid overviews with source modules and deployment variants. MAX TOUR's root React implementation and public standalone v28 interface are now distinguished.
- Checked real workflow definitions and branch-specific CI runs. A red badge remains a red badge; status images are not replaced with static success graphics.
- Checked README URLs and rendered the public profile and application interfaces without account authentication using VIIVERSION Demo Studio.
- Recorded public browsing journeys without submitting contact forms, creating customer bookings, making payments or entering customer records.
- Prepared project-specific 1280 × 640 social graphics and a corporate organization launch package. Asset publication and GitHub Settings activation are separate steps.

## CI findings at the start of review

| Repository | Latest inspected `main` CI | Observation |
| --- | --- | --- |
| clinic_template | [Success](https://github.com/mirozdanie6v/clinic_template/actions/runs/46293028296) | Existing workflow includes passport/generator validation and build |
| Demo Studio | [Success](https://github.com/mirozdanie6v/VIIVERSION_Demo_Studio/actions/runs/46293016203) | Local typecheck and all 103 existing tests also passed in this review |
| PET NIKA | [Success](https://github.com/mirozdanie6v/pet-nika/actions/runs/46293032278) | Workflow exists; prototype-source parity remains part of project checks |
| MAX TOUR | [Failure](https://github.com/mirozdanie6v/MAX-TOUR/actions/runs/46293019554) | Production dependency audit stopped on Zod; later steps were skipped |
| UNIQ Smart Rent | [Failure](https://github.com/mirozdanie6v/uniq-smart-rent/actions/runs/46293009393) | Main E2E passed; local UI smoke failed on third-party resource responses |
| AutoWorld | [Workflow history](https://github.com/mirozdanie6v/autoworld/actions) | Multiple specialized workflows; no invented generic `ci.yml` badge |

These links are point-in-time evidence. Current status is available in each repository's Actions tab.

## Prepared verification fixes

All three fixes passed their existing GitHub pull-request CI workflows:

- [MAX TOUR #13](https://github.com/mirozdanie6v/MAX-TOUR/pull/13) — pinned patched Zod 4.6.7; [CI passed](https://github.com/mirozdanie6v/MAX-TOUR/actions/runs/46296892853). Local typecheck, 25 tests, build and production dependency audit passed. Development-dependency advisories remain a separate maintenance task.
- [UNIQ #26](https://github.com/mirozdanie6v/uniq-smart-rent/pull/26) — portable build/lint scripts, explicit third-party isolation in local smoke, and an observable readiness wait for translations; [CI passed](https://github.com/mirozdanie6v/uniq-smart-rent/actions/runs/46296896776). Local 17 unit tests, smoke and E2E across eight viewport sizes/five languages passed.
- [Clinic Framework #20](https://github.com/mirozdanie6v/clinic_template/pull/20) — normalize CRLF before matching generator markers; [CI passed](https://github.com/mirozdanie6v/clinic_template/actions/runs/46296890018). Local manual-fixture generation passed.

These changes are not merged. Main-branch badges intentionally continue to show main's existing result. Merging can trigger live deployment workflows; release acceptance must account for the project's active deployment variant and cloud connections.

## Final public presentation checks

The published Profile README was checked without authentication at 1440 px and 390 px, with both light and dark system color schemes. Photographs and banner loaded, the business contact and all six project links were present, and no document-level horizontal overflow was detected. A narrow-screen project table was replaced with a list after visual inspection.

The eight updated repository README pages returned HTTP 200, with no broken README images detected. A separate HTTP pass over **88 unique non-example README URLs**, including architecture assets and sources, returned HTTP 200 for all 88. These checks do not verify every route, external anchor or behavior behind a link.

A deeper visual inspection found that embedded Mermaid frames were blank in the verification browser. All seven sources were therefore parsed and rendered with official Mermaid CLI **12.2.0**. Repository READMEs use static PNG display exports, with SVG originals and editable `.mmd` files retained. This avoids dependence on the embedded GitHub renderer and inconsistent SVG intrinsic sizing while preserving reproducible diagram sources.

Descriptions and Topics were also completed for the nine remaining public repositories, with explicit historical/placeholder/prototype labels where appropriate. Verified live homepages were added where available; no unverified application URL was invented.

## Security and disclosure review

Gitleaks **v8.30.1**, downloaded from its official release with SHA-256 verification, scanned the reachable history using `git --log-opts=--all` and fully redacted output. It raised **85 findings across eight repositories** before triage. Detection counts are not vulnerability counts.

Reviewed categories included synthetic test tokens, empty example variables spanning adjacent configuration text, SHA-256 allowlist/fingerprint constants, a private-key format validator, public cloud resource IDs, encrypted deployment envelopes, token-like fragments inside public media URLs, and expired signed media-download URLs. No active plaintext provider credential was confirmed by this review. Encrypted deployment artifacts and historical media URLs still warrant retention and disclosure review; no credentials were replayed, no secret values were published, and no history was rewritten.

Limitations: reachable advertised refs only; no guarantee over deleted/unreachable refs, pull-request refs not advertised by the normal clone, Git LFS payloads, release archives, private repositories, third-party storage or provider-side logs. Automated secret detection does not establish the absence of personal/client data. Client snapshots, contact directories, media rights and deployment material require rights-holder review before any broader distribution.

No reviewed repository had a root license file at the audit baseline. Public visibility alone does not grant reuse rights. No license was assigned.

## Repository disposition recommendations

No repository was deleted, renamed, archived or made private.

| Repository | Recommendation | Reason / prerequisite |
| --- | --- | --- |
| `111` | Archive after owner approval | Legacy placeholder; README contains only the name |
| `C-Users-IdeaProjects-GeekbrainsJavaCore2-201803-master` | Archive; optionally rename to `java-core-exercises-2018` | Old exercise material and a local-path-style repository name; check inbound links first |
| `beauty-production` | Archive or retain privately after approval | Empty repository; clarify ownership and intended relationship to G-Beauty |
| `evo_clinic_template` | Archive after dependency check | Its own README explicitly says work is stopped and no active deployment exists |
| `gbeauty-production` | Keep as a clearly labeled prototype; review disclosure rights | Distinct static prototype, not evidence of live booking/CRM integration |
| `LoveTravel-` | Keep; consider `lovetravel-demo` after pipeline audit | Distinct infrastructure and AI/booking boundaries; stale inherited README was replaced |
| `maxtourvietnam` | Keep separately documented | Website reconstruction, distinct from the MAX TOUR Mini App; do not call it a duplicate without deployment analysis |
| `true-surf` | Keep as a prototype; review media and client permission | Browser-local demo state, not an operational backend |
| `rusinfocenter` | Keep; review shared deployment responsibilities | Also used by cross-repository delivery workflows; unsafe to archive casually |
| `autoworld` | Keep featured; confirm ongoing public-disclosure rights | Commercial project with live integrations and several operational branches |
| `MAX-TOUR` | Keep featured; maintain source/deployment distinction | Root React and standalone variants must remain explicit |
| `uniq-smart-rent` | Keep featured; review historical AutoWorld/deployment artifacts | Current rental demo shares a historical repository lineage with AutoWorld |
| `clinic_template` | Keep featured; optionally rename to `clinic-application-framework` after link audit | Reusable framework rather than a deployed clinic service |
| `pet-nika` | Keep as an interactive prototype | Browser-local state and absent production integrations are documented |
| `VIIVERSION_Demo_Studio` | Keep featured; optional naming normalization only after integration audit | Working toolkit with REST/MCP consumers and automation workflows |
| `viiversion` | Keep as the engineering portfolio | `main` presents the portfolio; deployable corporate source lives on `viiversion` |

For any client-specific repository, consider private visibility if publication permission cannot be established. This is a recommendation for owner review, not an instruction already executed.

## Remaining release checks

- Save the six requested pins and update account name/Bio in authenticated GitHub Settings.
- Upload the prepared PNGs in each repository's Social preview setting and verify public Open Graph output.
- Complete organization signup only if the desired handle is accepted, on the free plan, without moving repositories. See the [launch and migration package](organization/README.md).
- Review dependency/security fixes separately from documentation publication. Do not bypass security audit gates to obtain a green badge.
- Address application accessibility and telemetry/map-resource findings in their product workflows. The public GitHub portfolio does not require a redesign of those applications.

Documentation-only publication is kept separate from application releases. No cloud resource, production credential, webhook, database migration, application deployment or repository ownership transfer is part of this portfolio publication.
