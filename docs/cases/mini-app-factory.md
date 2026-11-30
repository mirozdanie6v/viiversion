![Mini App Factory — VIIVERSION engineering case](../assets/mini-app-factory-cover.svg)

# Mini App Factory

**A proprietary, contract-driven AI engineering platform for building client-specific Mini Apps and web experiences.**

[VIIVERSION engineering portfolio](https://github.com/mirozdanie6v/viiversion) · [Discuss an integration or product](mailto:info@viiversion.com)

**Maturity:** engineering implementation under development. The persistent orchestration, specialist execution, client-code integration and immutable preview QA stages are implemented according to the internal repository documentation. Controlled production release and the first full Golden Run remain outstanding.

## 1. The problem

Building customer-facing applications repeatedly involves much more than generating interface code. Every project requires a business brief, validated requirements, a consistent customer journey, integrations, source control, deployment environments, testing and an explicit release decision.

A conventional prompt-to-code interaction may generate an attractive screen, but does not by itself establish reliable state, a complete handoff between specialists, traceability to a specific source revision or evidence that the generated application works.

Mini App Factory is being developed to turn that fragmented process into a repeatable engineering pipeline.

## 2. What the platform produces

The intended output is a client-specific application or landing page built from validated requirements and reusable engineering capabilities, with a distinct client identity and reviewable implementation.

| Input | Factory output |
| --- | --- |
| Business brief and approved scope | Structured product and engineering requirements |
| Brand, content and business workflows | Client-specific configuration and interface implementation |
| Reusable capabilities | Validated application components, without copying another client's identity |
| Approved implementation | Versioned client code and exact-commit build lineage |
| Candidate application | Immutable preview and browser QA evidence |
| Release decision | Controlled publication (release stage still under development) |

The system is designed for applications such as catalogues, reservations, enquiries, customer accounts and operational interfaces. Availability of specific business integrations depends on the project and implemented capability adapters.

## 3. Architecture

The platform separates **control**, **specialist execution**, **engineering artifacts** and **verification**. A model is not the authority for workflow completion or production release.

```mermaid
flowchart TD
    A["Operator / ChatGPT"] --> B["Factory MCP"]
    B --> C["Persistent orchestrator"]
    C --> D["Cloudflare Workflows"]
    D --> E["Isolated specialist agents"]
    E --> C
    C --> F["D1 state and audit"]
    C --> G["R2 engineering artifacts"]
    C --> H["GitHub client code"]
    H --> I["Immutable preview"]
    I --> J["Browser QA and evidence"]
    J --> K["Owner approval"]
    K -.-> L["Controlled production release (in progress)"]
```

### Technology choices

| Layer | Technology | Responsibility |
| --- | --- | --- |
| Operator interface | ChatGPT, MCP | Start and inspect work; deliberate approval |
| Persistent control | Cloudflare Durable Objects, Workflows | Run lifecycle, durable waits, orchestration, approvals and retries |
| AI execution | Workers AI | Schema-constrained specialist output with isolated context |
| Structured persistence | Cloudflare D1 | Run state and audit evidence |
| Artifact storage | Cloudflare R2 | Engineering artifacts and verification evidence |
| Client engineering | GitHub | Versioned code, reviewable changes and source lineage |
| Preview and verification | Cloudflare, browser QA | Immutable preview tied to the candidate source revision |

## 4. Engineering pipeline

```text
Business brief
  → Contract-driven planning
  → Specialist execution
  → Validated handoffs
  → Client code and build
  → Immutable preview
  → Browser QA and evidence
  → Explicit owner approval
  → Controlled publication (release gate in development)
```

The persistent orchestrator owns progression. Specialists execute their bounded responsibilities and return structured artifacts; they cannot independently bypass approvals or declare a release complete.

A failed stage is routed back to the responsible role rather than silently advancing. Durable waits allow the workflow to retain its state between stages, and idempotent retries reduce duplicate operations.

## 5. Key engineering differentiators

| Design principle | Why it matters |
| --- | --- |
| **Persistent orchestration** | Workflow state is independent of a single conversational session or model response. |
| **Executable contracts** | Structured handoffs can be validated rather than interpreted from arbitrary prose. |
| **Bounded specialists** | Isolated execution reduces accidental cross-role authority and context contamination. |
| **Reusable capability catalogue** | Common capabilities can be engineered once and adapted to different client requirements without cloning another client's branding. |
| **Traceable build lineage** | Preview and QA evidence can be associated with the actual candidate source revision. |
| **Human-controlled release** | Production publication is separated from generation and preview; owner approval is required. |

These are architectural properties and implementation objectives, not independently measured performance or reliability guarantees.

## 6. Product and commercial significance

Mini App Factory is intended to make software delivery repeatable without reducing every customer to one fixed template. A product team can reuse validated capabilities, change branding and workflow configuration, and inspect the resulting implementation before release.

Potential commercial applications include standardized application delivery for small businesses, partner/white-label engineering workflows and a future self-service or subscription product. A public subscription service has not been launched, and its pricing, economics and service-level guarantees are not established by this case.

## 7. Implementation maturity

The private Factory repository records the following gate status at the time of this portfolio update (30 November 2026).

| Engineering milestone | Documented status |
| --- | --- |
| G0–G3: foundation gates | Complete |
| G4: persistent orchestration core and state | Complete |
| G5: durable waits, approvals and retry handling | Complete |
| G6: intermediate architecture gate | Complete |
| G7: isolated specialist execution | Complete |
| G8: client engineering and source lineage | Complete |
| G9: immutable preview and browser QA | Complete |
| G10: controlled production release | In progress |
| G11: full end-to-end Golden Run and controlled improvement | Pending |

The documentation records completion of G0–G9; this public case update did not independently rerun the gate tests or certify a production deployment. Production infrastructure is not provisioned according to the current repository README. No autonomous commercial launch or completed Golden Run is claimed.

## 8. Related engineering evidence

- [Clinic Application Framework](https://github.com/mirozdanie6v/clinic_template) — separate reusable client configuration and data-integration framework; not the Factory's template.
- [AutoWorld Georgia](https://github.com/mirozdanie6v/autoworld), [MAX TOUR](https://github.com/mirozdanie6v/MAX-TOUR) and [UNIQ Smart Rent](https://github.com/mirozdanie6v/uniq-smart-rent) — examples of VIIVERSION application engineering. They are not represented as Factory-generated outputs.
- [VIIVERSION Demo Studio](https://github.com/mirozdanie6v/VIIVERSION_Demo_Studio) — independent browser automation and video-generation toolkit.
- [Engineering Handbook](../engineering-handbook.md) — intended standards for verified delivery and release readiness.

## 9. Collaboration

The Factory illustrates VIIVERSION's approach to AI-assisted engineering: persistent workflows, machine-readable contracts, constrained execution, verifiable artifacts and explicit release control.

For custom product engineering, agent orchestration or integration work, contact **[info@viiversion.com](mailto:info@viiversion.com)**.

The Factory source repository remains private. This case describes the public-facing architecture and documented maturity without publishing proprietary implementation files, internal credentials or client data.
