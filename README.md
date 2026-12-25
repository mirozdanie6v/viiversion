# VIIVERSION — Systems Engineering

**Infrastructure automation · AI engineering · Enterprise integrations**

We build specialized software that connects devices, data and business systems, automates operational work, and supports reliable AI-assisted development.

[Company website](https://viiversion.com/) · [Русская версия](https://ru.viiversion.com/) · [Discuss a project](mailto:info@viiversion.com)

<a id="working-products--engineering-tools"></a>

## Featured products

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

### Other customer-service solutions

Working interface prototypes and industry-specific modules for restaurant reservations, clinic booking, veterinary customer management, surf-school booking, beauty services and travel. The complete case library identifies each prototype's status and scope, with demonstrations and source links where available.

[Explore all client solution cases](docs/cases/README.md)

## Integrations

### UserGate — firewall and network-management integration

Reads network-security system status, interfaces and rules through an enrolled Windows agent, returning structured diagnostic results. Read-only operations were verified on a live customer environment. Administrative changes remain in controlled testing.

[System architecture and tested scope](docs/cases/remote-mcp-agent.md)

### Bókun Connector — tour and booking systems

**Implemented connector; controlled live API pilot verified.** Connects tour catalogues, product details, availability and checkout contracts to Bókun. A deliberately labelled, unpaid test booking was confirmed by the provider API and read back separately on 4 October 2026; typecheck, 17 tests, and deployment checks passed. Public checkout and ongoing client production usage are separate and not certified.

[Public integration service](integration-service/README.md) · [Travel application case](docs/cases/lovetravel.md)

## Other engineering products & tools

<a id="universal-proposal-orchestrator--proposal-studio"></a>

### Proposal Studio — commercial proposal automation

**AI-assisted business research, solution design and document automation**

A structured proposal-generation workflow, from business research and diagnosis through solution architecture, commercial modeling, independent quality reviews, design and PDF delivery. Includes validated artifact contracts and bounded revision loops.

[Product information](https://viiversion.com/proposal-studio/) · [Engineering overview](https://github.com/mirozdanie6v/viiversion/blob/main/docs/portfolio-cases.md#universal-proposal-orchestrator--viiversion-proposal-studio)

### VIIVERSION Demo Studio

**Public engineering toolkit** · Playwright · FFmpeg · REST / MCP

AI-assisted scenario generation, automated browser capture, semantic timelines and edited product videos.

[Source and quick start](https://github.com/mirozdanie6v/VIIVERSION_Demo_Studio) · [Real recorded walkthroughs](docs/assets/demos/README.md)

### Clinic Application Framework

**Reusable public engineering framework.** Client configuration, data adapters and shared runtime generation.

[Source and implementation guide](https://github.com/mirozdanie6v/clinic_template)

## Internal engineering tools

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

**We built these for our own work. We can develop a similar tool for your workflows, data and tasks.** [Tell us what you want to automate](mailto:info@viiversion.com).

## In development / R&D

### Mini App Factory — contract-driven AI engineering platform

**Proprietary platform under development** · Durable Objects · Workflows · Workers AI · MCP

A persistent multi-agent engineering system for producing client-specific Mini Apps and web experiences. It combines executable contracts, isolated specialists, reusable capabilities, versioned client code, immutable previews and browser QA evidence. Foundation through preview QA gates G0–G9 are documented as complete; controlled release and end-to-end validation remain outstanding.

[![Mini App Factory engineering case](docs/assets/mini-app-factory-cover.svg)](https://github.com/mirozdanie6v/viiversion/blob/main/docs/cases/mini-app-factory.md)

[Read the detailed architecture and implementation case](https://github.com/mirozdanie6v/viiversion/blob/main/docs/cases/mini-app-factory.md)

### Digital Human and virtual consultants

- **Digital Human / digital avatars** — multimedia research and implementation prototype for synthetic presenters, speech-driven video and avatar generation. Internal Python and Node verification passed; visual quality and commercial acceptance remain outstanding. Private media and implementation remain private.
- **Virtual consultants** — guest-facing concierge and consultation prototype modules for hospitality and travel. [LUME](docs/cases/lume.md) and [Love Travel](docs/cases/lovetravel.md) show the interfaces; live AI response quality and provider integration are not certified.

### VPN platform

**VPN platform engineering** — collaborative R&D for a commercial VPN platform; architecture/design baseline documented, isolated proof-of-concept is the next gate. Production readiness and commercial availability are not established.

### Other engineering R&D

- **VIIVERSION AI Engineer** — verified WordPress change automation with typed plans, approvals, verification and undo. Under development.
- **Event Video Human Editor** — local semantic video-analysis research prototype.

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
