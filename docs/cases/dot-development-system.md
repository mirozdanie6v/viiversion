# Dot Development System — VIIVERSION

**Our own development system for ChatGPT Dot, for parallel engineering and automation workflows.** · Git-backed development · One-time commercial license

[← All cases](README.md) · [Engineering portfolio](../../README.md) · **[Engineering Evidence Report — measured real-project use](dds-evidence/README.md)**

**Applied engineering evidence (30 Dec 2026):** 36 explicit Dot CI reports on client-infrastructure revisions (35 passed); 1,122/1,124 successful test executions across repeated regression runs. The full anonymized report separates observed failures, native CI and project queue records, includes verification code, and links to publicly reproducible evidence.

**[Open the new DDS web installer · 20 free developer licenses](https://dds.viiversion.com/)** · **[Try the free demo](https://github.com/mirozdanie6v/viiversion-ai-coding-recovery-challenge#try-without-installing)** · **[Get the full toolkit — $10](https://viiversion.com/en/dot-development-system/)** · [Open $10 checkout](https://nakopay.com/l/plink_p8xtib652l) · **[Early-access details and feedback](https://github.com/mirozdanie6v/viiversion-ai-coding-recovery-challenge/issues/1)**

![15-second project recovery demonstration](https://raw.githubusercontent.com/mirozdanie6v/viiversion-ai-coding-recovery-challenge/main/demo.gif)

*The demonstration summarizes an internal acceptance run. A separate reproducible public example tests the same recovery principle.*

## New web installation experience — v1.2 early access

[Open DDS](https://dds.viiversion.com/) and check live availability. The installer uses authorized GitHub OAuth, selects an isolated repository, creates an installation branch and verifies the actual commit and file contents. Connect GitHub in your own ChatGPT Dot to run a first task in the working branch. The license offer is account-bound and limited to twenty developers, with separate live counts for issued licenses and verified installations. Once the first 20 licenses are allocated, new buyers can purchase through the same installer for $10; NakoPay verifies the payment before activation on the signed-in GitHub account. [Public GitHub App](https://github.com/apps/viiversion-dds-installer) · [Product EN](https://viiversion.com/en/dot-development-system/) · [Product RU](https://viiversion.com/dot-development-system/).

**Verified technical milestone:** in our own account, a real installer run wrote and independently read back 38/38 files, preserved main, completed an actual Dot task and recovered the recorded state without repeating the operation. The early-access external onboarding track is distinct from the existing v1.1.2 commercial download. No independent customer adoption count is claimed.

## What you get

When a coding session stops, its conversation is not the source of truth for the project. Dot Development System saves the latest accepted task, next task, project rules and verification evidence in your own Git repository. An authorized assistant such as Dot can recover that state, inspect the previous work and continue from the checkpoint using its available tools.

| Before | With the toolkit |
| --- | --- |
| Reconstruct decisions from chat history | Resume from documented project rules, state and queue |
| Repeat work because completion is unclear | Verify the completed change using its Git evidence |
| Risk overwriting prior work | Detect mismatches and stop before repeating an unverified operation |

The established v1.1.2 commercial package includes 17 original files: setup instructions, project rules, task queue and state, project map, verification tools and tests. It is a self-install package, not a hosted AI service.

## Architecture

```mermaid
flowchart LR
    A["Project owner"] --> B["Authorized assistant / Dot"]
    B --> C["Project repository"]
    C --> D["Rules, state, queue, map"]
    C --> E["Verified change history"]
    D --> F["Recover last task and next step"]
    E --> F
    F --> G["Verify before continuing"]
    G --> B
```

## Try before buying

1. Open the [public read-only challenge](https://github.com/mirozdanie6v/viiversion-ai-coding-recovery-challenge#try-without-installing).
2. Ask your connected assistant to verify the sample checkpoint. It should report the completed contact-section task, the pending gallery task, and detect that repeating the completed task is a no-op.
3. Or run the [independent local demo](https://github.com/mirozdanie6v/viiversion-ai-coding-recovery-challenge#try-it-in-about-a-minute) with Git and Python. It uses a disposable folder and requires no AI subscription or paid toolkit.

| Evidence | Result | Scope |
| --- | --- | --- |
| Independent public demo | 6/6 checks passed, including resume, no duplicate change, and tamper detection | Public MIT example; [verification notes](https://github.com/mirozdanie6v/viiversion-ai-coding-recovery-challenge/blob/main/TESTING.md) |
| Commercial package v1.1.2 | 17 original files; 14/14 offline regression checks passed; exact commit readback and independent read-only resume verified | Internal clean test repository using existing authorized Plus/Dot/GitHub access; [published product manifest](https://github.com/mirozdanie6v/viiversion-ai-coding-recovery-challenge/blob/main/product.json) |

## Free example, tester license, or commercial license?

- **Free MIT skill and demo:** always free. Verify existing checkpoints and test the recovery principle without installing the commercial product.
- **20 full tester licenses:** the first 20 eligible applicants can request one full toolkit, with installation instructions, at no cost. [See availability and open the web installer](https://dds.viiversion.com/) · [Early-access information](https://github.com/mirozdanie6v/viiversion-ai-coding-recovery-challenge/issues/1). No purchase, card, positive review or public rating is required.
- **Commercial toolkit:** $10 once; perpetual non-exclusive license under the supplied terms. No separate VIIVERSION subscription; standalone redistribution or resale is excluded.

Requirements: your own authorized assistant with appropriate execution access, GitHub permissions, Git and Python 3. The toolkit does not remove official AI usage limits, add access to unavailable tools, or guarantee every assistant operation. First-time buyer authorization and live paid delivery are not established by the internal acceptance test.

**[Commercial product information](https://viiversion.com/en/dot-development-system/)** · [Русская версия](https://viiversion.com/dot-development-system/) · [Contact licensing support](mailto:info@viiversion.com?subject=DDS)
