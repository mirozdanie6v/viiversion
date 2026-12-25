# Client solutions & proprietary engineering

[← Engineering portfolio](https://github.com/mirozdanie6v/viiversion)

The portfolio distinguishes commercial client projects, inspectable prototypes, reusable tools and software under development. Private source repositories remain private.

[**Browse the expanded case library: detailed product pages, recordings and technical evidence**](cases/README.md)

## Infrastructure & integrations

### Remote MCP Agent — Windows and network-security diagnostics

**Verified client diagnostics; administrative functions in controlled testing.** A Windows infrastructure agent connects explicitly enrolled machines to an authenticated MCP gateway. In a live customer environment, ten diagnostic operations completed successfully on Windows Server and PowerShell 4, including read-only UserGate checks. Dedicated development tests cover queue isolation, result handling, authorization and administrative contracts; production administrative acceptance and a second installation are not established.

[Anonymized case and evidence boundaries](cases/remote-mcp-agent.md)

### Bókun Connector

**Implemented connector; controlled live API pilot verified.** Connects tour catalogues, product details, availability and checkout contracts to Bókun. A deliberately labelled, unpaid test booking was confirmed by the provider API and read back separately on 4 October 2026; typecheck, 17 tests, and deployment checks passed. Public checkout and ongoing client production usage are separate and not certified.

[Public integration service](../integration-service/README.md) · [Application case](cases/lovetravel.md)

## Client solutions

### The Cloud — restaurant reservation experience

**Interactive restaurant prototype.** A branded guest-facing reservation experience that demonstrates the table-request journey. Designed as an entry point for direct restaurant bookings and subsequent staff confirmation.

[Open restaurant prototype](https://thecloud.viiversion.com/)

Live table inventory, payments, manager-side processing and messaging integrations are not certified by this case study.

### LUME — Sky Dining & Bar

**Interactive restaurant prototype.** A mobile-first multilingual application with menu discovery, dining-space exploration, reservation steps, guest interface and a concierge experience. English, Russian and Vietnamese localization; modular static web UI with routing and reservation-domain logic.

[Open restaurant prototype](https://lume.viiversion.com/)

The interface demonstrates the guest journey; live reservation delivery, deposit settlement and external concierge providers are not certified here.

### Other client solutions

| Project | Demonstrated scope | Evidence |
| --- | --- | --- |
| AutoWorld Georgia | Commercial automotive sales application; catalog, Telegram and enquiries | [Application](https://awgcars.ru/) · [Source](https://github.com/mirozdanie6v/autoworld) |
| MAX TOUR | Full-stack travel sales and role-based operations demo | [Application](https://max-tour.viiversion.com/) · [Source](https://github.com/mirozdanie6v/MAX-TOUR) |
| UNIQ Smart Rent | Rental catalog, pricing and request lifecycle; manager-confirmation boundary | [Application](https://uniq-smart-rent.mirozdanie6v.workers.dev/) · [Source](https://github.com/mirozdanie6v/uniq-smart-rent) |
| Love Travel | Travel catalog, consultation and operational interfaces; Bókun integration boundary | [Demo](https://lovetravel.viiversion.com/) · [Source](https://github.com/mirozdanie6v/LoveTravel-) |
| AVE Dental | Multilingual clinic booking prototype | [Prototype](https://ave-dental-miniapp.vercel.app/) |
| PET NIKA | Veterinary customer profiles, appointment flow and admin demo | [Prototype](https://pet-nika.viiversion.com/) · [Source](https://github.com/mirozdanie6v/pet-nika) |
| TRUE SURF | Booking, client profile and repeat-visit flow | [Prototype](https://truesurf-app.viiversion.com/) · [Source](https://github.com/mirozdanie6v/true-surf) |
| G-Beauty | Landing, booking and demo workspace | [Prototype](https://gbeauty-vien-trieu-prototype.mirozdanie6v.workers.dev/) · [Source](https://github.com/mirozdanie6v/gbeauty-production) |
| Russian Information Center | Travel customer journey and sales-system concept | [Concept](https://rusinfocenter.viiversion.com/) · [Source](https://github.com/mirozdanie6v/rusinfocenter) |

## Working products & engineering tools

### Universal Proposal Orchestrator / VIIVERSION Proposal Studio

**Implemented agent-plugin package; public product information.** A structured AI-assisted pipeline for producing tailored commercial proposals: research, evidence-based diagnosis, solution architecture, commercial model, independent reviews, writing, visual design and PDF delivery.

```text
Business brief → Research → Diagnosis → Solution & commercial model
→ Review gates → Proposal content → Design → PDF
```

The implementation uses staged skill orchestration, typed artifact contracts, bounded revisions and offline package/schema validation. Proposal Studio is the branded portable product package. Source is private; store listing and release approval are not claimed.

[Product information](https://viiversion.com/proposal-studio/)

### VIIVERSION Demo Studio

**Public engineering toolkit.** Converts a web walkthrough goal into an executable scenario, captures real application interactions with Playwright, produces a semantic timeline and renders edited video using FFmpeg. Includes REST/MCP interfaces and optional AI-assisted planning and narration.

```text
Goal + URL → Scenario → Browser capture → Semantic timeline → Edit → MP4
```

[Source and setup](https://github.com/mirozdanie6v/VIIVERSION_Demo_Studio) · [Actual recorded walkthroughs](https://github.com/mirozdanie6v/viiversion/tree/main/docs/assets/demos)

### Clinic Application Framework

**Reusable public engineering framework.** Client configuration, provider adapters and shared runtime data generation for customer applications and operational workflows.

[Source and implementation guide](https://github.com/mirozdanie6v/clinic_template)

## In development / R&D

### Mini App Factory

**Proprietary platform under development.** Contract-driven multi-agent engineering for client-specific Mini Apps and web experiences. Persistent Cloudflare orchestration coordinates isolated Workers AI specialists, validates handoffs, maintains client-code lineage and generates immutable previews with browser QA evidence. G0–G9 are documented as complete; controlled production release and the end-to-end Golden Run remain outstanding.

[![Mini App Factory architecture and engineering](assets/mini-app-factory-cover.svg)](https://github.com/mirozdanie6v/viiversion/blob/main/docs/cases/mini-app-factory.md)

[Read the full engineering case](https://github.com/mirozdanie6v/viiversion/blob/main/docs/cases/mini-app-factory.md)

### Digital Human / digital avatars

**Research and implementation prototype.** Speech-driven video and synthetic-presenter workflows, with internal Python and Node checks. Commercial visual acceptance has not been established; implementation and personal media are private.

### Virtual consultants

**Prototype modules.** Hospitality concierge and travel consultation interfaces are documented in [LUME](cases/lume.md) and [Love Travel](cases/lovetravel.md). Live AI-provider integration and response quality are not certified.

### VPN platform engineering

**Collaborative R&D; design baseline documented.** Isolated proof-of-concept and production readiness are not established; commercial availability is not claimed.

### VIIVERSION AI Engineer

**Proprietary engineering product under development.** Verified WordPress change workflow built around typed plans, deterministic approvals, snapshots, execution, result verification and undo. Production readiness and reliability benchmarks are not claimed.

### Event Video Human Editor

**Research and engineering prototype.** Local semantic video analysis using vision-language models and OpenCV, creating structured evidence for editorial decisions. Full automated editing is not claimed.

## Internal engineering tools

These are the specialized AI assistants and engineering tools we build for our own work. They show how we turn repetitive business tasks into reusable, purpose-built workflows. Some are operating tools; others are prototypes or systems in development.

| Tool | What it does and what you get |
| --- | --- |
| **VIIVERSION Editor** | Reviews proposals, website text, interface labels and client messages in Russian, English and Vietnamese. Produces clearer, consistent copy subject to the team's approval. |
| **VIIVERSION Marketing & Sales Director** | Researches markets, customers and competitors, reviews offers and helps plan sales campaigns. Produces researched recommendations, outreach drafts and actionable next steps. |
| **VIIVERSION Web Engineering Lead** | Coordinates website design, implementation and quality checks. Produces a structured delivery plan, inspected interface changes and verification findings, rather than just a mockup. |
| **[Demo Studio](cases/demo-studio.md)** | Runs repeatable browser scenarios, records the working interface and assembles an edited product walkthrough. The result is a demonstration video generated from real application interaction; public toolkit. |
| **[Event Video Human Editor](cases/event-video-human-editor.md)** | Analyzes video footage and structures visual evidence for editors to locate relevant scenes and plan a cut. Research prototype; fully automated editing is not claimed. |
| **[Mini App Factory](cases/mini-app-factory.md)** | Turns structured product requirements into application development tasks, coordinates specialists and generates versioned previews with QA evidence. Under development; controlled release remains outstanding. |
| **VIIVERSION Brain / Mark** | Designed to organize company knowledge, decisions, objectives and open tasks so an AI management assistant can resume from persistent state. Internal system under development; operational deployment is not certified. |

**We built these for our own work. We can develop a similar tool for your workflows, data and tasks.** [Tell us what you want to automate](mailto:info@viiversion.com).

---

[Company website](https://viiversion.com/) · [Contact](mailto:info@viiversion.com)

Status statements reflect documented source scope. Newly listed public demo URLs are documented project addresses, not a fresh uptime certification. No confidential client records, private repository links or proprietary source files are included.
