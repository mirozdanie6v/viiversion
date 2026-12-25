# Remote MCP Agent — 60-second technical walkthrough

**Actual synthetic MCP transport verification. No device or customer environment connected.**

This is a minimal, privacy-safe demonstration of the first connection layer. It shows the observed response from the synthetic MCP connection test on 25 December 2026; it does not demonstrate a Windows or UserGate operation.

## 1 — Request (0–15 seconds)

Select the dedicated **MCP Connection Test**. Run its synthetic connection operation. The operation does not accept a device or network target.

## 2 — Observe the result (15–30 seconds)

The test returned the following observed fields. The request identifier is omitted from the public copy.

```json
{
  "connected": true,
  "mode": "synthetic-only",
  "device_connected": false,
  "example": "MCP transport check",
  "timestamp_utc": "2026-12-25T17:44:45.807Z"
}
```

## 3 — Interpret the evidence (30–45 seconds)

- `connected: true` — synthetic MCP transport returned the expected successful response.
- `mode: synthetic-only` — this test used no enrolled device.
- `device_connected: false` — do not claim Windows or UserGate was reached.

## 4 — Separate device acceptance (45–60 seconds)

A real deployment requires scoped device enrollment and separate authorization. The operator must wait for the actual completed device result, not merely the gateway response. The engineering case records ten observed read-only checks and three later representative completed results, separately from this transport test.

[Back to architecture and verified client-case evidence](remote-mcp-agent.md) · [Discuss an isolated diagnostic pilot](mailto:info@viiversion.com?subject=Infrastructure%20pilot)

