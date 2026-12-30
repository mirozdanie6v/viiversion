# DDS — Engineering Evidence Report

**VIIVERSION · Snapshot: December 30, 2026**

Dot Development System (DDS) is our framework for sustained AI-assisted project execution: persistent project state, scoped task contracts, traceable code changes, independent checks and continuation across engineering sessions. We use it in the development and maintenance of real software systems, including client infrastructure.

![DDS evidence snapshot — distinct metrics](evidence-chart.svg)

## Results from engineering work, not a marketing benchmark

| Scope | Evidence | Observed result |
| --- | --- | ---: |
| Client infrastructure development | Commit-level Dot CI reports, Dec 23–24 (120 revision status collections inspected) | **35/36 passed (97.2%)** |
| Same reports | Individual regression test executions across revisions (including repeats) | **1,122/1,124 passed (99.82%)** |
| Native CI in a defined branch window, Dec 21–23 UTC | GitHub Actions runs (96 revisions) | **248/267 passed (92.9%)** |
| Recorded queue-linked native CI subset | Exact listed run IDs, 50 different revisions | **109/109 passed** |
| Four project queues | Pinned operation records | **14 marked complete / 37 recorded** |
| Project audit | Repositories with DDS or shared execution-protocol traces | **5** |

These are different denominators; they must not be added or treated as a global DDS task-success rate. The 109 runs are a selected successful queue subset within the 267-run window. The 36 reports are recorded Dot CI statuses; the 1,124 tests are executions, not distinct test cases. The failing Dot report and the 19 native CI failures are deliberately retained. The scan is a conservative lower bound, not full project history. 

## Where we applied the approach

- **[Remote MCP Agent](../remote-mcp-agent.md):** a real client infrastructure system, supported by a device-scoped gateway, independent diagnostic results and repeated CI checks. The previously published anonymized technical case documents **10/10** live diagnostic operations and separate native Windows/Linux checks.
- **Regional storefront:** a production migration, isolated infrastructure and separate deployment/SEO verification. Its queue has five completed operations; remaining mobile/legacy acceptance and payment activation are tracked independently.
- **[Mini App Factory](../mini-app-factory.md):** an isolated DDS protocol exercise across ongoing agent orchestration and QA work. Two operations marked complete; two remaining. The isolated branch uses the protocol without Dot.
- **[DDS v1.2](../dot-development-system.md):** development of the installer itself, six formal closed queue operations and documented subsequent guided-setup updates.
- **Owner installation pilot:** separately confirmed 38 changed installer files and a subsequent real first-task commit; the recorded pilot had 49/49 local checks. This is owner usage, not external customer adoption.

## Inspect, reproduce and verify

```sh
python verify_evidence.py evidence-summary.json
python verify_evidence.py evidence-summary.json --live
python -m unittest -v test_public_evidence.py
```

The first command validates the public aggregate's arithmetic and internal consistency. The second reads the exact **[public recovery demonstration CI](https://github.com/mirozdanie6v/viiversion-ai-coding-recovery-challenge/actions/runs/52005017282)** and matches its run ID, commit SHA and outcome. The public repository also includes executable [recovery and duplicate-operation detection tests](https://github.com/mirozdanie6v/viiversion-ai-coding-recovery-challenge). All API calls are GET-only; a GitHub token is optional for public verification.

A restricted audit pack holds the 120 inspected commit IDs, 36 Dot CI records, 267 native workflow IDs, pinned queues and selected release/installation records. The same read-only verifier can fetch the originals for an authorized reviewer. The private evidence is not implied to be publicly reproducible. The public recovery example is a separate reproducible proof of the recovery principle, not a simulation of the private client infrastructure.

**The main point:** a task is not accepted simply because an AI agent says it has completed it. DDS binds work to explicit scope and evidence; the execution system's reported success and the actual outcome can be checked separately. This report documents observed execution, not a claim that DDS changes model capability, eliminates platform limits or guarantees all outcomes.

[Try the installer](https://dds.viiversion.com/) · [Engineering portfolio](../../../README.md) · [Public MIT recovery example](https://github.com/mirozdanie6v/viiversion-ai-coding-recovery-challenge)

*Private customer records, exact private source revisions, raw logs, network details and credentials are intentionally excluded. No paid client testimonial or comparative benchmark is asserted.*
