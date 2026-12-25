# AI Control Center for Windows Servers & UserGate

**Anonymized client engineering case** · Windows servers · network security · task queue

An AI-chat control center for monitoring enrolled Windows servers and UserGate network-security systems, dispatching authorized diagnostic tasks to the correct machine and collecting the results. The system provides remote execution visibility without exposing the internal network. The underlying connector uses MCP.

[← All cases](README.md) · [Engineering portfolio](../../README.md)

![Anonymized verified diagnostic workflow](../assets/remote-mcp-evidence.svg)

*Architecture summary and verified live read-only result count; this is not a customer screenshot.*

**[60-second technical walkthrough — actual synthetic transport result](remote-mcp-technical-demo.md)** · [Discuss an isolated diagnostic pilot](mailto:info@viiversion.com?subject=Infrastructure%20pilot)

## What the operator can do

- Check the health of an enrolled Windows server or workstation.
- Request system, PowerShell and network information from that device.
- Read the status, licensing information, interfaces and bounded policy data of an authorized UserGate integration.
- Track a queued request until an actual device result is returned, rather than treating a gateway response as completed work.

**Example workflow (illustrative, not a customer transcript):** request the target device's health and network inventory, wait for completed results, then inspect UserGate status. Review the evidence before deciding whether a separate administrative action is necessary.

## Engineering problem

An infrastructure operator needs to inspect enrolled Windows environments and network-security systems without exposing the internal network or routinely switching tools. The solution separates remote requests, device execution and returned evidence. It is not an unrestricted remote shell.

## Architecture

```mermaid
flowchart LR
    A["Authorized operator"] --> B["Authenticated MCP gateway"]
    B --> C["Device-scoped task queue"]
    D["Enrolled Windows agent"] -->|"Outbound HTTPS polling"| C
    D --> E["Windows and network diagnostics"]
    D --> F["UserGate read-only adapter"]
    D -->|"Bounded result"| C
    C --> B
    B -->|"Result by request ID"| A
```

The gateway validates structured operations and enforces device scope; a bounded queue retains completed results for status lookup. The agent initiates outbound HTTPS polling and returns structured evidence. Authentication and operational scopes are separate. Administrative capabilities use additional authorization, allowlisting, local opt-in and explicit confirmation in the developed design.

## Evidence summary

| Evidence | Observed outcome | Scope |
| --- | --- | --- |
| Live client acceptance, 22 Dec 2026 | 10/10 diagnostic operations passed, including Windows system/PowerShell/network information and read-only UserGate checks. | Enrolled Windows Server, PowerShell 4. The policy check could also return an indeterminate verdict within its bounded scope. |
| Live repeat diagnostic, recorded 25 Dec 2026 | Agent health, network inventory and UserGate status each returned completed device results, not only a gateway response or job lease. | Point-in-time read-only operation; continuous availability is not proven. |
| Development CI, 22–25 Dec 2026 | Successful automated Linux gateway, Windows PowerShell, structure and deployed-smoke workflows; a later isolated gateway suite recorded 40/40 tests passed. | Internal engineering acceptance, not an independent client endorsement. |
| Development administrative contract tests | Scoped operations and authorization verified through controlled fixtures and regressions. | No claim that live administrative changes or all security tasks are complete. |

The team reviewed exact internal run records and operation results. Customer identity, private repository, credentials, network details and raw logs are intentionally withheld. The evidence table is a summarized internal engineering record, not a customer quotation or a public test suite.

## What was actually demonstrated

The dated acceptance record shows a live enrolled Windows Server returning completed results for ten diagnostic operations. A later repeat confirmed three representative operations end-to-end:

| Operator action | Observed result |
| --- | --- |
| Check agent health | Completed device response |
| Inspect network inventory | Completed, structured inventory response |
| Read UserGate status | Completed read-only status response |

These are anonymized result summaries, not a fabricated recording or a public live endpoint. The customer's internal network, raw logs, source and credentials are intentionally not shared.

## What a new deployment would involve

1. Agree the systems, authorized devices, diagnostic needs and required operational permissions.
2. Configure an isolated enrollment and access scope for the new environment.
3. Demonstrate representative read-only requests and actual completed results in that environment.
4. Accept administrative changes separately, with scoped authorization and a reviewed test plan.

[Discuss your infrastructure workflow](mailto:info@viiversion.com?subject=Infrastructure%20automation)

## Current boundaries

Read-only operation has been observed in a real client environment. Ongoing uptime, administrative acceptance on the customer's system, a second installation and automated completion of the broader security workflow remain unverified. No production-ready claim is made for those stages.

[Discuss an infrastructure integration](mailto:info@viiversion.com)
