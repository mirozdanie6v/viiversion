# VIIVERSION — Systems Engineering

**Infrastructure automation · AI engineering · Enterprise integrations**

We build specialized software that connects devices, data and business systems, automates operational work, and supports reliable AI-assisted development.

[Company website](https://viiversion.com/) · [Русская версия](https://ru.viiversion.com/) · [Discuss a project](mailto:info@viiversion.com)

<a id="working-products--engineering-tools"></a>

<a id="featured-products"></a>

## Flagship Engineering Products

<a id="viiversion-dot-development-system-v112"></a>

### 1. Dot Development System — Upgrade Dot into a Development & Automation Workspace

**Development workflow toolkit** · GitHub + Dot · $10 one-time purchase

Install our toolkit and work on projects in Dot much like you do in Codex and advanced ChatGPT modes: write code, build websites, edit GitHub repositories, run tests and continue from verified changes. Dot retains its existing browser, image creation and other available tools, so you can also automate everyday tasks in the same chat. When Codex usage is interrupted, Dot can resume the project from the last verified checkpoint without starting over. The v1.1.2 kit includes setup instructions, project rules, task queue, saved state and verification tools; uses your own authorized accounts and their available usage.

**20 full licenses free for developers.** We are offering the first 20 eligible developers the full Dot Development System v1.1.2 with installation instructions, at no cost. [Request a free license](https://github.com/mirozdanie6v/viiversion-ai-coding-recovery-challenge/issues/1) · **[Buy the full toolkit — $10 one-time](https://viiversion.com/en/dot-development-system/)**

[Try the free recovery demo](https://github.com/mirozdanie6v/viiversion-ai-coding-recovery-challenge#try-without-installing) · [Watch the 15-second proof](https://github.com/mirozdanie6v/viiversion-ai-coding-recovery-challenge/blob/main/demo.gif) · [Русская версия](https://viiversion.com/dot-development-system/)

<a id="selected-infrastructure-engineering"></a>



<a id="remote-mcp-agent--windows-and-network-security-diagnostics"></a>

<a id="infrastructure-monitoring--automated-task-dispatch"></a>

### 2. Server Monitoring & IT Request Automation — Windows Server & UserGate

**Live client diagnostics verified.** A system for monitoring IT infrastructure and handling technical requests from one AI chat. It dispatches authorized tasks to the appropriate Windows server or UserGate system, executes diagnostic operations, tracks progress and collects findings centrally to support faster request resolution. The underlying MCP connector and device-scoped queue separate operator access from device execution. In a live customer environment, ten diagnostic operations completed successfully on Windows Server and PowerShell 4, including read-only UserGate checks. Dedicated development tests cover queue isolation, result handling, authorization and administrative contracts; production administrative acceptance and a second installation are not established.

[Anonymized engineering case and evidence boundaries](docs/cases/remote-mcp-agent.md)

<a id="selected-work"></a>

## Industry Solutions & Developed Modules

These products and prototypes demonstrate implemented business workflows and reusable software modules, not just interface design.

### MAX TOUR — tour operator system

**Full-stack interactive demo.**

- **AI consultant — customer qualification and quoting:** captures trip requirements, dates, travelers, pickup and budget; returns an indicative quote and saves a manager brief so staff can follow up with qualified requests. The demo uses a deterministic dialogue layer, with an API-ready integration path.
- **Booking and operations — centralize tour sales:** server-side pricing, shared D1 order database, separate customer, manager, administrator and owner workflows, publishing group departures and assignment of operational tasks.

[Try demo](https://max-tour.viiversion.com/) · [Watch actual walkthrough](docs/assets/demos/max-tour.gif) · [Architecture & code](docs/cases/max-tour.md)

### AutoWorld Georgia — automotive sales platform

**Commercial client application.**

- **Automated catalogue synchronization — keep vehicle listings current:** scheduled Telegram imports, extraction, normalization, deduplication, price/media reconciliation and authenticated catalogue upserts reduce manual catalogue maintenance.
- **Sales workflow — connect buyers with the sales team:** vehicle discovery, customer enquiries and bot integration, backed by Node.js, YDB and Yandex Object Storage.

[Open product](https://awgcars.ru/) · [Watch actual walkthrough](docs/assets/demos/autoworld.gif) · [Architecture & code](docs/cases/autoworld.md)

### UNIQ Smart Rent — vehicle rental operations

**Working demo.**

- **Rental pricing and booking — help customers select vehicles and rental dates:** multilingual fleet catalogue, daily/weekly/monthly tariff calculator and booking requests.
- **Rental operations — organize handover and return:** typed booking lifecycle and role-specific staff and owner views. Production availability and shared operational data require the client's integration.

[Try demo](https://uniq-smart-rent.mirozdanie6v.workers.dev/) · [Watch actual walkthrough](docs/assets/demos/uniq-smart-rent.gif) · [Architecture & code](docs/cases/uniq-smart-rent.md)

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

[Commercial listing](https://www.sideprojectors.com/project/125950/viiversion-proposal-studio-ai-automation-kit) · [Product details](https://viiversion.com/en/proposal-studio/) · [Engineering overview](docs/portfolio-cases.md#universal-proposal-orchestrator--viiversion-proposal-studio)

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
| **[Event Video Human Editor](docs/cases/event-video-human-editor.md)** | Analyzes video footage and structures visual evidence for editors to locate relevant scenes and plan a cut. Research prototype; fully automated editing is not claimed. |
| **[Mini App Factory](docs/cases/mini-app-factory.md)** | Turns structured product requirements into application development tasks, coordinates specialists and generates versioned previews with QA evidence. Under development; controlled release remains outstanding. |
| **VIIVERSION Brain / Mark** | Designed to organize company knowledge, decisions, objectives and open tasks so an AI management assistant can resume from persistent state. Internal system under development; operational deployment is not certified. |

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

### Mini App Factory — contract-driven AI engineering platform

**Proprietary platform under development** · Durable Objects · Workflows · Workers AI · MCP

A multi-agent engineering platform designed to turn structured product requirements into inspectable software releases, reducing the work of coordinating specialists, maintaining consistent implementation and verifying the result. It combines executable contracts, isolated specialists, reusable capabilities, versioned client code, immutable previews and browser QA evidence. Foundation through preview QA gates G0–G9 are documented as complete; controlled release and end-to-end validation remain outstanding.

[![Mini App Factory engineering case](docs/assets/mini-app-factory-cover.svg)](https://github.com/mirozdanie6v/viiversion/blob/main/docs/cases/mini-app-factory.md)

[Read the detailed architecture and implementation case](https://github.com/mirozdanie6v/viiversion/blob/main/docs/cases/mini-app-factory.md)

### Digital Human and virtual consultants

- **Digital Human / digital avatars** — multimedia research and implementation prototype for speech-driven digital presenters and avatar generation, intended for customer information, training and product presentations. Internal Python and Node verification passed; visual quality and commercial acceptance remain outstanding. Private media and implementation remain private.
- **Virtual consultants** — guest-facing concierge and consultation prototype modules for hospitality and travel, designed to guide customers through services and hand structured requests to staff. [LUME](docs/cases/lume.md) and [Love Travel](docs/cases/lovetravel.md) show the interfaces; live AI response quality and provider integration are not certified.

### VPN platform

**VPN platform engineering** — collaborative R&D for a commercial VPN platform designed around repeatable connectivity and operational management. Architecture/design baseline documented; an isolated proof of concept is the next gate. Production readiness and commercial availability are not established.

### Other engineering R&D

- **VIIVERSION Brain / Mark** — persistent company knowledge and task state, designed to preserve business decisions, priorities and open work for AI assistants across sessions. Internal development; operational deployment not certified.
- **VIIVERSION AI Engineer** — controlled WordPress change automation with typed plans, approvals, verification and undo, designed to make changes inspectable and reversible. Under development.
- **Event Video Human Editor** — local semantic video-analysis research prototype designed to identify relevant footage and structure editing evidence, reducing manual search through source clips.

[Full case and technology catalog](https://github.com/mirozdanie6v/viiversion/blob/main/docs/portfolio-cases.md)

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
