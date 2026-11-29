[![VIIVERSION — Engineering and product development](https://raw.githubusercontent.com/mirozdanie6v/viiversion/refs/heads/main/docs/assets/github-banner.svg)](https://viiversion.com/)

# VIIVERSION | Engineering & product development

We build digital products and connect them to the systems businesses already use. From customer-facing web and messaging applications to backend services, enterprise integrations and AI-enabled workflows.

[**Company website**](https://viiversion.com/) · [**Русская версия**](https://ru.viiversion.com/) · [**Contact the team**](mailto:info@viiversion.com)

## Selected work

### AutoWorld Georgia — automotive sales platform

**Commercial client project** · Telegram Mini App · Backend & cloud integration

Vehicle catalog, customer enquiries and sales workflows integrated with Telegram. The backend uses Node.js, Yandex Serverless Containers, YDB Serverless and object storage.

[![AutoWorld public vehicle catalog](docs/assets/demos/autoworld.webp)](docs/assets/demos/autoworld.gif)

*Actual public catalog walkthrough. Open the image to load the short animation.*

[Open product](https://awgcars.ru/) · [Telegram bot](https://t.me/AutoWorld_Georgia_bot) · [Technical repository](https://github.com/mirozdanie6v/autoworld)

### MAX TOUR — travel sales and operations

**Full-stack interactive demo** · Cloudflare Workers & D1

Tour catalog, booking, server-side pricing, isolated demo sessions and connected customer, manager, administrator and owner workflows. Real database persistence in the demo; live payment and production staff authorization are not connected.

<p><a href="https://max-tour.viiversion.com/"><img src="https://raw.githubusercontent.com/mirozdanie6v/viiversion/refs/heads/viiversion/site_assets/cases/max-tour.webp" width="660" alt="MAX TOUR product screenshot"></a></p>

[Open interactive demo](https://max-tour.viiversion.com/) · [Technical repository](https://github.com/mirozdanie6v/MAX-TOUR)

### UNIQ Smart Rent — rental operations

**Working demo** · TypeScript · Cloudflare · Multilingual UX

Vehicle catalog, pricing estimates, booking lifecycle and role-specific views for customers, staff and owners. Live availability and operational integrations require business data and configuration.

<p><a href="https://uniq-smart-rent.mirozdanie6v.workers.dev/"><img src="https://raw.githubusercontent.com/mirozdanie6v/viiversion/refs/heads/viiversion/site_assets/cases/uniq-smart-rent.webp" width="660" alt="UNIQ Smart Rent product screenshot"></a></p>

[Open interactive demo](https://uniq-smart-rent.mirozdanie6v.workers.dev/) · [Technical repository](https://github.com/mirozdanie6v/uniq-smart-rent)

### More engineering work

- **[VIIVERSION Demo Studio](https://github.com/mirozdanie6v/VIIVERSION_Demo_Studio)** — AI-assisted scenario generation, browser automation, editorial pipeline, video rendering and REST/MCP service interfaces.
- **[Clinic application framework](https://github.com/mirozdanie6v/clinic_template)** — reusable client configuration, data adapters and shared runtime model for customer applications and operational systems.
- **[PET NIKA](https://github.com/mirozdanie6v/pet-nika)** — interactive veterinary prototype with customer accounts, pet profiles, bookings and administration. [Open prototype](https://pet-nika.viiversion.com/).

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
