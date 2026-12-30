[![VIIVERSION — Systems Engineering](docs/assets/github-banner-compact.svg)](https://viiversion.com/)

# VIIVERSION — Systems Engineering

**Infrastructure automation · AI engineering · Enterprise integrations**

We build specialized software that connects devices, data and business systems, automates operational work, and supports reliable AI-assisted development.

[Company website](https://viiversion.com/) · [Русская версия](https://ru.viiversion.com/) · [Discuss a project](mailto:info@viiversion.com)

<a id="working-products--engineering-tools"></a>

<a id="featured-products"></a>

## Flagship Engineering Products

<a id="viiversion-dot-development-system-v112"></a>

### 1. Dot Development System — Upgrade Dot into a Development & Automation Workspace

**[Engineering Evidence Report — observed DDS execution across real projects](docs/cases/dds-evidence/README.md).** An anonymized audit of client infrastructure records found 35/36 successful Dot CI reports, 1,122/1,124 successful regression test executions across revisions, and 248/267 successful native workflows in a defined branch window. Separate recorded task queues and evidence boundaries are documented in the report, with a read-only verifier.

**Development workflow toolkit** · GitHub + Dot · $10 one-time purchase

Install our toolkit and work on projects in Dot much like you do in Codex and advanced ChatGPT modes: write code, build websites, edit GitHub repositories, run tests and continue from verified changes. Dot retains its existing browser, image creation and other available tools, so you can also automate everyday tasks in the same chat. When Codex usage is interrupted, Dot can resume the project from the last verified checkpoint without starting over. The v1.1.2 kit includes setup instructions, project rules, task queue, saved state and verification tools; uses your own authorized accounts and their available usage.

**New: the DDS web installation wizard.** [Open DDS](https://dds.viiversion.com/) — see the live **20 free developer license** offer, connect GitHub, choose an isolated private test project and follow the guided installation. Our verified owner pilot wrote 38/38 files into a separate branch, completed a real first Dot task and recovered the saved state without repeating the task. The web wizard is the v1.2 developer early-access track; the established v1.1.2 paid download remains available.

After the first 20 free licenses, the installer offers a $10 NakoPay checkout with payment-verified GitHub account activation. [Public GitHub App](https://github.com/apps/viiversion-dds-installer) · [English product landing](https://viiversion.com/en/dot-development-system/) · [Russian landing](https://viiversion.com/dot-development-system/).

**[Open the installer and check free licenses](https://dds.viiversion.com/)** · [Early-access information](https://github.com/mirozdanie6v/viiversion-ai-coding-recovery-challenge/issues/1) · **[Buy the full toolkit — $10 one-time](https://viiversion.com/en/dot-development-system/)**

<a href="https://github.com/mirozdanie6v/viiversion-ai-coding-recovery-challenge/blob/main/demo.gif"><img src="https://raw.githubusercontent.com/mirozdanie6v/viiversion-ai-coding-recovery-challenge/main/demo.gif" alt="Actual DDS recovery demonstration — 15 seconds" width="480"></a>

**Verified internal package acceptance:** 14/14 offline regression checks; 17 package files. The separate public MIT recovery example now has 6/6 reproducible offline acceptance checks and a synthetic 5-trial timing benchmark ([main CI](https://github.com/mirozdanie6v/viiversion-ai-coding-recovery-challenge/actions/runs/52005017282), [reproduction instructions](https://github.com/mirozdanie6v/viiversion-ai-coding-recovery-challenge/blob/main/TESTING.md)). These are not AI throughput or commercial installation metrics. [Product case, architecture and verified tests](docs/cases/dot-development-system.md) · [Try the free recovery demo](https://github.com/mirozdanie6v/viiversion-ai-coding-recovery-challenge#try-without-installing) · [Watch the 15-second proof](https://github.com/mirozdanie6v/viiversion-ai-coding-recovery-challenge/blob/main/demo.gif) · [Русская версия](https://viiversion.com/dot-development-system/)

<a id="selected-infrastructure-engineering"></a>



<a id="remote-mcp-agent--windows-and-network-security-diagnostics"></a>

<a id="infrastructure-monitoring--automated-task-dispatch"></a>

### 2. Server Monitoring & IT Request Automation — Windows Server & UserGate

**Live client diagnostics verified.** A system for monitoring IT infrastructure and handling technical requests from one AI chat. It dispatches authorized tasks to the appropriate Windows server or UserGate system, executes diagnostic operations, tracks progress and collects findings centrally to support faster request resolution. The underlying MCP connector and device-scoped queue separate operator access from device execution. In a live customer environment, ten diagnostic operations completed successfully on Windows Server and PowerShell 4, including read-only UserGate checks. Dedicated development tests cover queue isolation, result handling, authorization and administrative contracts; production administrative acceptance and a second installation are not established.

[![Anonymized actual diagnostic architecture, 10/10 read-only operations verified](docs/assets/remote-mcp-evidence.svg)](docs/cases/remote-mcp-agent.md)

[Anonymized engineering case and evidence boundaries](docs/cases/remote-mcp-agent.md)

<a id="selected-work"></a>

## Industry Solutions & Developed Modules

These products and prototypes demonstrate implemented business workflows and reusable software modules, not just interface design.

### MAX TOUR — tour operator system

**Full-stack interactive demo.**

- **AI consultant — customer qualification and quoting:** captures trip requirements, dates, travelers, pickup and budget; returns an indicative quote and saves a manager brief so staff can follow up with qualified requests. The demo uses a deterministic dialogue layer, with an API-ready integration path.
- **Booking and operations — centralize tour sales:** server-side pricing, shared D1 order database, separate customer, manager, administrator and owner workflows, publishing group departures and assignment of operational tasks.

<a href="docs/assets/demos/max-tour.gif"><img src="docs/assets/demos/max-tour.webp" width="520" alt="MAX TOUR — actual recorded interface"></a>

[Try demo](https://max-tour.viiversion.com/) · [Watch actual walkthrough](docs/assets/demos/max-tour.gif) · [Architecture & code](docs/cases/max-tour.md)

**Engineering evidence, 26 Dec 2026:** [main CI](https://github.com/mirozdanie6v/MAX-TOUR/actions/runs/52005021758) passed 25/25 unit tests, production dependency audit (zero reported production vulnerabilities), build and local D1 migration/seed/idempotency checks. Dev-tool advisories are separate maintenance; this is not a production availability claim.

### AutoWorld Georgia — automotive sales platform

**Commercial client application.**

- **Automated catalogue synchronization — keep vehicle listings current:** scheduled Telegram imports, extraction, normalization, deduplication, price/media reconciliation and authenticated catalogue upserts reduce manual catalogue maintenance.
- **Sales workflow — connect buyers with the sales team:** vehicle discovery, customer enquiries and bot integration, backed by Node.js, YDB and Yandex Object Storage.

<a href="docs/assets/demos/autoworld.gif"><img src="docs/assets/demos/autoworld.webp" width="520" alt="AutoWorld Georgia — actual recorded interface"></a>

[Open product](https://awgcars.ru/) · [Watch actual walkthrough](docs/assets/demos/autoworld.gif) · [Architecture & code](docs/cases/autoworld.md) · [Successful catalog synchronization, 26 Dec 2026](https://github.com/mirozdanie6v/autoworld/actions/runs/51975181610)

### UNIQ Smart Rent — vehicle rental operations

**Working demo.**

- **Rental pricing and booking — help customers select vehicles and rental dates:** multilingual fleet catalogue, daily/weekly/monthly tariff calculator and booking requests.
- **Rental operations — organize handover and return:** typed booking lifecycle and role-specific staff and owner views. Production availability and shared operational data require the client's integration.

<a href="docs/assets/demos/uniq-smart-rent.gif"><img src="docs/assets/demos/uniq-smart-rent.webp" width="520" alt="UNIQ Smart Rent — actual recorded interface"></a>

[Try demo](https://uniq-smart-rent.mirozdanie6v.workers.dev/) · [Watch actual walkthrough](docs/assets/demos/uniq-smart-rent.gif) · [Architecture & code](docs/cases/uniq-smart-rent.md)

**Engineering evidence, 26 Dec 2026:** [main CI](https://github.com/mirozdanie6v/uniq-smart-rent/actions/runs/52004179323) passed 17 unit tests, browser E2E at 8 viewport sizes, language switching in RU/VI/EN/KO/ZH, role operations and local UI smoke. Production configuration remains client-specific.

### Arima Hotel — hotel reservations and operations

**Working hotel demo.**

- **Availability and booking — help guests find room options:** room catalogue, selected dates and availability checks within a demo reservation workflow.
- **Manager dashboard — organize room and booking information:** dedicated management interface; the current demonstration is not a live hotel reservation system.

[Try hotel demo](https://viiversion-arima-v2.viiversion.workers.dev/)

### Clinic Application Framework — healthcare application foundation

**Reusable public engineering framework.**

- **Client configuration and integration adapters:** reuse application structure while generating clinic-specific service data from approved configuration and data sources.
- **Appointment journeys:** connect customer-facing service discovery and booking entry points to project-specific providers. Clinical scheduling and patient-data handling require their own verified integration.

[Source and implementation guide](https://github.com/mirozdanie6v/clinic_template) · [Framework case](docs/cases/clinic-framework.md) · [AVE Dental: separate public prototype](https://ave-dental-miniapp.vercel.app/)

### Other customer-service solutions

Working interface prototypes and industry-specific modules for restaurant reservations, clinic booking, veterinary customer management, surf-school booking, beauty services and travel. The complete case library identifies each prototype's status and scope, with demonstrations and source links where available.

[Explore all client solution cases](docs/cases/README.md)

## Integrations

### Bókun Connector — tour and activity booking platform

Bókun manages tour products, scheduling, availability and reservations. Our connector brings its catalogues, product details and booking contracts into external travel applications. **Controlled live API pilot verified:** an unpaid test reservation was confirmed by the provider API and read back separately on 4 October 2026; typecheck, 17 tests and deployment checks passed. Live public checkout and ongoing production usage remain separate.

[Integration service](integration-service/README.md) · [Travel application case](docs/cases/lovetravel.md)

### UserGate — firewall and network-management integration

Reads network-security system status, interfaces and rules through an enrolled Windows agent, returning structured diagnostic results. Read-only operations were verified on a live customer environment. Administrative changes remain in controlled testing.

[System architecture and tested scope](docs/cases/remote-mcp-agent.md)

### Telegram — automated catalogue synchronization

Scheduled import and normalization of vehicle listings, prices and media into an application catalogue, including reconciliation and authenticated updates. Implemented for AutoWorld Georgia to reduce manual catalogue maintenance.

[Engineering case](docs/cases/autoworld.md)

### WhatsApp Business API — business communication integration

Implemented server-side message and delivery-status ingestion, signature validation and authenticated reply interfaces. Supports connecting existing business accounts through Meta's onboarding flow; production access and provider approval require configuration.

[Integration service](integration-service/README.md)

### GitHub + Dot — AI development workflow integration

Versioned project state, task queues, recovery checkpoints and verification workflows bridge GitHub repositories and Dot, helping operators continue from verified work.

[Public example](https://github.com/mirozdanie6v/viiversion-ai-coding-recovery-challenge)

<a id="other-engineering-products--tools"></a>

## Commercial Products — Available for Licensing

Acquire a reusable product rather than paying to develop every component from scratch. We can adapt a licensed product to your business workflows, brand and authorized integrations, or design the additional modules you need.

| Product | Purpose | Listing |
| --- | --- | --- |
| **Dot Development System** | Development workflow, recovery and AI-assisted task automation | [$10 — product](https://viiversion.com/en/dot-development-system/) |
| **Proposal Studio** | Seven coordinated AI skills for commercial proposal production | [$149 — SideProjectors](https://www.sideprojectors.com/project/125950/viiversion-proposal-studio-ai-automation-kit) · [Product details](https://viiversion.com/en/proposal-studio/) |
| **MAX TOUR** | Customizable tour booking and operational software | [$149 — SideProjectors](https://www.sideprojectors.com/project/124250/travel-booking-tour-management-source-code) |
| **UNIQ Smart Rent** | Customizable vehicle booking and fleet management software | [$149 — SideProjectors](https://www.sideprojectors.com/project/124297/vehicle-rental-fleet-management-source-code) |

Licensing terms apply. MAX TOUR and UNIQ are working MVP source-code offers, subject to final package verification and client-specific production configuration before delivery.

<a id="universal-proposal-orchestrator--proposal-studio"></a>

### Proposal Studio — commercial proposal automation

**AI-assisted business research, solution design and document automation.**

A structured commercial-proposal workflow: research, business analysis, capture strategy, solution architecture, commercial modeling, independent quality reviews and proposal preparation. Includes validated workflows, data schemas and packaging tools. The commercial package v1.0.8 passed 46 automated tests after extraction.

[![Anonymized internal Proposal Studio evaluation results](docs/assets/proposal-studio-evidence.svg)](docs/cases/proposal-studio.md)

[Product case and evidence](docs/cases/proposal-studio.md) · [Commercial listing](https://www.sideprojectors.com/project/125950/viiversion-proposal-studio-ai-automation-kit) · [Product details](https://viiversion.com/en/proposal-studio/) · [Engineering overview](docs/portfolio-cases.md#universal-proposal-orchestrator--viiversion-proposal-studio)

## Public Engineering Tools

### VIIVERSION Demo Studio — automated product video presentations

**Public engineering toolkit** · Playwright · FFmpeg · REST / MCP

Turns a structured product walkthrough into a real browser recording with camera emphasis, semantic timelines and rendered demonstration videos. Useful for product marketing, documentation, QA evidence and client handovers.

[Source and quick start](https://github.com/mirozdanie6v/VIIVERSION_Demo_Studio) · [Actual recorded walkthroughs](docs/assets/demos/README.md)

<a id="internal-engineering-tools"></a>

## Built for Our Own Workflows

These are the specialized AI assistants and engineering tools we build for our own work. They show how we turn repetitive business tasks into reusable, purpose-built workflows. Some are operating tools; others are prototypes or systems in development.

| Tool | What it does and what you get |
| --- | --- |
| **VIIVERSION Editor** | Reviews proposals, website text, interface labels and client messages in Russian, English and Vietnamese. Produces clearer, consistent copy subject to the team's approval. |
| **VIIVERSION Marketing & Sales Director** | Researches markets, customers and competitors, reviews offers and helps plan sales campaigns. Produces researched recommendations, outreach drafts and actionable next steps. |
| **VIIVERSION Web Engineering Lead** | Coordinates website design, implementation and quality checks. Produces a structured delivery plan, inspected interface changes and verification findings, rather than just a mockup. |
| **[Demo Studio](docs/cases/demo-studio.md)** | Runs repeatable browser scenarios, records the working interface and assembles an edited product walkthrough. The result is a demonstration video generated from real application interaction; public toolkit. |
| **[Event Video Human Editor](docs/cases/event-video-human-editor.md)** | Local AI editor research: reconstructs event semantics from video and speech and is designed to prepare an editing plan for Premiere/After Effects. Full automated editing remains in development. |
| **[Mini App Factory](docs/cases/mini-app-factory.md)** | Coordinates AI engineering specialists to turn a business brief into versioned client code, a working preview and browser QA evidence. Controlled release is in development. |
| **VIIVERSION Brain / Mark** | AI company management system designed to audit business state, diagnose blockers, assign work, check outcomes and resume from persistent checkpoints. In development. |

**Your team can have its own purpose-built AI assistants.** We develop similar tools around your operating rules, documents, data sources and software, with explicit expected outputs and verification. [Tell us what you want to automate](mailto:info@viiversion.com).

## Custom Engineering & Integrations

Have a recurring business or technical problem that off-the-shelf software does not solve? We can license or adapt an existing product, engineer a focused integration, or build a custom system around the way your team works.

- **Infrastructure operations:** automate diagnostic requests, task dispatch and evidence collection.
- **Business systems:** organize orders, bookings, catalogues, staff workflows and data across existing software.
- **AI assistants:** use approved documents and business rules for research, customer consultation and repeatable work.
- **Integrations:** connect CRM, ERP, booking platforms, databases and authorized external APIs.

**Bring us the workflow, not a finished specification.** We can define the scope together, agree a testable first delivery and validate it against real operating requirements.

[Discuss a project](mailto:info@viiversion.com)

<a id="in-development--rd"></a>

## Research & Development — What We're Building

### Mini App Factory — automated software production platform

**Proprietary platform under development** · Durable Objects · Workflows · Workers AI · MCP

A business submits its requirements for a client-facing application or website. The Factory is designed to break the work into structured engineering tasks, coordinate independent AI specialists, assemble client-specific source code in GitHub, build an immutable application preview and test the actual interface in a browser. Instead of one model claiming that a screen is finished, the persistent orchestration layer records handoffs, build lineage and test evidence; a separate release decision controls publication.

The foundation through preview QA gates G0–G9 is documented as complete; controlled production release and the first end-to-end Golden Run remain outstanding.

[![Mini App Factory engineering case](docs/assets/mini-app-factory-cover.svg)](https://github.com/mirozdanie6v/viiversion/blob/main/docs/cases/mini-app-factory.md)

[Read the detailed architecture and implementation case](https://github.com/mirozdanie6v/viiversion/blob/main/docs/cases/mini-app-factory.md)

### MARK / VIIVERSION Brain — AI company management system

An AI management runtime designed to audit the company's current goals, assets and open tasks, diagnose blockers, decide priorities, assign work and verify outcomes. The management loop records its decisions and results, then resumes from a persistent checkpoint across sessions. The objective is a company-specific AI management system that can coordinate work rather than simply answer isolated questions. Internal development; a fully operational autonomous management loop is not certified.

### Event Video Human Editor — an AI editor that understands an event

A local multimodal editing system designed to analyze raw footage, audio, transcripts, people, scenes and actions together. Its goal is to reconstruct the event narrative, identify meaningful moments and relevant visual coverage, and prepare a professionally structured edit plan for Premiere/After Effects. The existing research prototype uses vision-language models and OpenCV for semantic analysis; end-to-end automatic editing and production acceptance remain in development.

[Engineering research case](docs/cases/event-video-human-editor.md)

### Digital Human — speech-driven digital presenters

Research into generating synthetic presenter video and avatar appearances from speech and visual assets. Intended applications include multilingual product presentations, customer information and training, with generated presenter footage rather than traditional studio recording for every version. Internal Python and Node checks passed; visual quality and commercial acceptance remain outstanding. Private media and code remain private.

### Virtual consultants — customer-facing industry AI

Designed to guide users through a business's services and products, understand customer needs and provide staff with the context of a request. [LUME](docs/cases/lume.md) and [Love Travel](docs/cases/lovetravel.md) demonstrate hospitality and travel consultation interfaces. Live model behavior and provider integrations require separate verification.

### Resilient VPN Infrastructure Platform

A commercial network platform designed to separate the management plane from user traffic so gateways can continue operating under their last authorized configuration if centralized management is unavailable. The architecture includes network availability intelligence, gateway recovery and a unified interface for managing VPN engines.

A central engineering goal is hot access-control updates: atomic user and device authorization changes, credential revocation and revision tracking without restarting the VPN service, including protection against restoring revoked access after a failure. Design baseline documented; isolated next-generation proof of concept, failover validation and production release remain outstanding.

### VIIVERSION AI Engineer — controlled website operations

A WordPress engineering agent designed to turn change requests into typed plans, require approval, snapshot the relevant state, apply changes, verify the result and undo when needed. The objective is safe, inspectable website administration rather than arbitrary unverified edits. Under development.

[Engineering case](docs/cases/ai-engineer.md) · [Full case and technology catalog](https://github.com/mirozdanie6v/viiversion/blob/main/docs/portfolio-cases.md)

<!-- case-library-navigation:start -->
## Case library

**[All product and engineering cases](https://github.com/mirozdanie6v/viiversion/blob/main/docs/cases/README.md)** · [Verification and known issues](https://github.com/mirozdanie6v/viiversion/blob/main/docs/cases/verification-2026-11-30.md)

- **Commerce & rental:** [AutoWorld](https://github.com/mirozdanie6v/viiversion/blob/main/docs/cases/autoworld.md) · [UNIQ Smart Rent](https://github.com/mirozdanie6v/viiversion/blob/main/docs/cases/uniq-smart-rent.md).
- **Travel & activities:** [MAX TOUR Mini App](https://github.com/mirozdanie6v/viiversion/blob/main/docs/cases/max-tour.md) · [Love Travel](https://github.com/mirozdanie6v/viiversion/blob/main/docs/cases/lovetravel.md) · [Russian Information Center](https://github.com/mirozdanie6v/viiversion/blob/main/docs/cases/rusinfocenter.md) · [TRUE SURF](https://github.com/mirozdanie6v/viiversion/blob/main/docs/cases/true-surf.md) · [MAX TOUR website](https://github.com/mirozdanie6v/viiversion/blob/main/docs/cases/max-tour-website.md).
- **Hospitality:** [LUME](https://github.com/mirozdanie6v/viiversion/blob/main/docs/cases/lume.md) · [The Cloud](https://github.com/mirozdanie6v/viiversion/blob/main/docs/cases/the-cloud.md).
- **Health & beauty:** [AVE Dental](https://github.com/mirozdanie6v/viiversion/blob/main/docs/cases/ave-dental.md) · [PET NIKA](https://github.com/mirozdanie6v/viiversion/blob/main/docs/cases/pet-nika.md) · [G-Beauty](https://github.com/mirozdanie6v/viiversion/blob/main/docs/cases/g-beauty.md).
- **Infrastructure & integrations:** [AI Control Center for Windows Servers & UserGate](docs/cases/remote-mcp-agent.md) · [Bókun Connector](#integrations).
- **Engineering products:** [Proposal Studio](https://github.com/mirozdanie6v/viiversion/blob/main/docs/cases/proposal-studio.md) · [Demo Studio](https://github.com/mirozdanie6v/viiversion/blob/main/docs/cases/demo-studio.md) · [Mini App Factory](https://github.com/mirozdanie6v/viiversion/blob/main/docs/cases/mini-app-factory.md) · [AI Engineer](https://github.com/mirozdanie6v/viiversion/blob/main/docs/cases/ai-engineer.md) · [Event Video Human Editor](https://github.com/mirozdanie6v/viiversion/blob/main/docs/cases/event-video-human-editor.md) · [Clinic Framework](https://github.com/mirozdanie6v/viiversion/blob/main/docs/cases/clinic-framework.md) · [VIIVERSION website](https://github.com/mirozdanie6v/viiversion/blob/main/docs/cases/viiversion-website.md).

<!-- case-library-navigation:end -->

## Quick engineering services

- [**CSV ↔ JSON data conversion**](docs/cases/data-converter.md) — a bounded, validated file-conversion pilot from USD 5 equivalent. Direct enquiries: [info@viiversion.com](mailto:info@viiversion.com?subject=CSV%20JSON%20conversion%20pilot).

## Engineering capabilities

| Discipline | Technologies and systems |
| --- | --- |
| **Product & frontend** | TypeScript, React, Next.js, Vite, web applications, Telegram Mini Apps |
| **Backend & integrations** | Node.js, Python, REST APIs, webhooks, CRM integrations |
| **Data & enterprise systems** | SQL, Oracle, PL/SQL, ETL, D1, YDB, data synchronization |
| **Cloud & delivery** | Cloudflare Workers, Yandex Cloud, GitHub Actions, Playwright, automated checks |
| **AI engineering** | OpenAI APIs, tool-enabled agents, Model Context Protocol (MCP), workflow orchestration |

## How we engineer

**Scope & architecture** → **Implementation & integration** → **Verification & delivery**

We define acceptance criteria, integration contracts and data boundaries; implement modular components; and use documented builds, automated checks and deployment verification where supported by the project.

- Keep existing business systems when integration is sufficient.
- Distinguish working demos from live production systems.
- Keep credentials out of version control and review authorization before production rollout.
- Document interfaces, data flows and operational limitations.

## Engineering standards & technical evidence

- [Engineering Handbook](https://github.com/mirozdanie6v/viiversion/blob/main/docs/engineering-handbook.md) — our intended baseline for architecture, code review, tests, release readiness and security.
- [Architecture Decision Record template](https://github.com/mirozdanie6v/viiversion/blob/main/docs/architecture-decision-template.md) — documenting tradeoffs and validation.
- [Product walkthroughs](docs/assets/demos/README.md) — real recordings made with VIIVERSION Demo Studio; animations load only when opened.
- [Security reporting](https://github.com/mirozdanie6v/viiversion/blob/main/SECURITY.md) — private vulnerability reporting.

Selected repositories document source structure, local verification and workflow history. Live badges show the latest result of an existing workflow, including failures; they do not certify a deployment. See the [portfolio review](docs/github-portfolio-review.md) for the dated verification scope.

## The team

<table>
<tr>
<td valign="top" width="50%">
<img src="https://raw.githubusercontent.com/mirozdanie6v/viiversion/refs/heads/main/docs/assets/team/dmitrii.webp" width="145" alt="Dmitrii Vladimirov"><br>
<strong>Dmitrii Vladimirov</strong><br>
Systems architecture · Databases · Integrations<br><br>
Oracle, PL/SQL, ETL, Linux, APIs, telecom BSS and Revenue Assurance.
</td>
<td valign="top" width="50%">
<img src="https://raw.githubusercontent.com/mirozdanie6v/viiversion/refs/heads/main/docs/assets/team/olga.webp" width="145" alt="Olga Nogtich"><br>
<strong>Olga Nogtich</strong><br>
Product & AI systems engineering · Architecture · Interfaces<br><br>
Product and system logic, AI automation, customer and operational workflows, technical implementation.
</td>
</tr>
</table>

## Work with us

For product development, system integration, technical audits or AI automation, send us a description of your task: **[info@viiversion.com](mailto:info@viiversion.com)**.

[viiversion.com](https://viiversion.com/) · [ru.viiversion.com](https://ru.viiversion.com/)

Selected repositories are public for inspection; proprietary and client-confidential work remains private. Project READMEs describe the actual scope and limitations.

---

## About this repository

Deployment repository for the VIIVERSION corporate website.

- Production website: https://viiversion.com/
- Deployment target: https://landing.viiversion.workers.dev
- Deployable website source: [`viiversion` branch](https://github.com/mirozdanie6v/viiversion/tree/viiversion)
- [Implementation, build and QA documentation](https://github.com/mirozdanie6v/viiversion/blob/viiversion/README.md)
