# Real product walkthroughs

Recorded on **2026-11-30 (Asia/Bangkok)** using the public `VIIVERSION_Demo_Studio` Scenario Engine and Playwright capture. These are actual interfaces, not generated mockups. Static WebP previews keep README pages light; animations load when opened.

| Product | Recorded scope | Animation / scenario |
| --- | --- | --- |
| AutoWorld Georgia | Public vehicle discovery, catalog and vehicle selection | [GIF](autoworld.gif) · [Scenario](autoworld.scenario.json) |
| MAX TOUR | Tour catalog search and filters on the live v28 interface | [GIF](max-tour.gif) · [Scenario](max-tour.scenario.json) |
| UNIQ Smart Rent | Rental catalog and vehicle detail with published tariffs | [GIF](uniq-smart-rent.gif) · [Scenario](uniq-smart-rent.scenario.json) |
| PET NIKA | Services and the initial appointment-selection interface | [GIF](pet-nika.gif) · [Scenario](pet-nika.scenario.json) |
| VIIVERSION | Corporate site navigation and product case studies | [GIF](viiversion.gif) · [Scenario](viiversion.scenario.json) |

The browser sessions were unauthenticated and isolated. No customer records were entered, no contact forms were submitted, and no bookings or payments were created. We avoided customer/admin account views. Product prices and catalog contents can change after recording.

MAX TOUR playback is shortened to approximately 2× speed; other clips are short excerpts. GIF quantization and resizing reduce download size. The [manifest](manifest.json) records source URLs, capture time and file sizes. The deployed source revision was not established by the recording and is not implied by a repository's current head.

## Reproduce

From a checkout of [Demo Studio](https://github.com/mirozdanie6v/VIIVERSION_Demo_Studio), with Node.js and npm installed:

```bash
npm ci
npx playwright install chromium
npm run capture -- --scenario /path/to/autoworld.scenario.json
```

The capture writes `capture.webm` and a timeline `run.json`. It requires no AI API key. Selectors can change with the live product; inspect the current interface before rerunning. Never reuse these scenarios to test production mutations or private customer data.

Clinic Framework is a configurable source/data generator rather than one generic deployed application. Demo Studio is an engineering toolkit rather than a single customer-facing app. Their READMEs provide actual source and local verification commands; no synthetic product demo is substituted for them.

## Hospitality walkthroughs — 2026-11-30

- **[LUME](../../cases/lume.md):** [14-second GIF](lume.gif) · [Static preview](lume.webp) · [Executable scenario](lume.scenario.json). Guest home → menu → reservation interface.
- **[The Cloud](../../cases/the-cloud.md):** [14-second GIF](the-cloud.gif) · [Static preview](the-cloud.webp) · [Executable scenario](the-cloud.scenario.json). Guest home → atmosphere positions → booking inputs.

Recorded with VIIVERSION Demo Studio in an isolated, unauthenticated browser. No admin views, client records, contact entry, booking submission, AI request or payment. GIFs use 360 px width and 5 fps; static WebP previews keep animations optional. The manifest records capture time and boundaries.
