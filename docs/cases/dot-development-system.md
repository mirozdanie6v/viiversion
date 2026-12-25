# Dot Development System v1.1.2

**Keep your project moving after an interrupted AI coding session.** · Git-backed development workflow · One-time commercial license

[← All cases](README.md) · [Engineering portfolio](../../README.md)

**[Try the free demo](https://github.com/mirozdanie6v/viiversion-ai-coding-recovery-challenge#try-without-installing)** · **[Get the full toolkit — $10](https://viiversion.com/en/dot-development-system/)** · [Open $10 checkout](https://nakopay.com/l/plink_p8xtib652l) · **[Apply for one of 20 free full licenses](https://github.com/mirozdanie6v/viiversion-ai-coding-recovery-challenge/issues/1)**

![15-second project recovery demonstration](https://raw.githubusercontent.com/mirozdanie6v/viiversion-ai-coding-recovery-challenge/main/demo.gif)

*The demonstration summarizes an internal acceptance run. A separate reproducible public example tests the same recovery principle.*

## What you get

When a coding session stops, its conversation is not the source of truth for the project. Dot Development System saves the latest accepted task, next task, project rules and verification evidence in your own Git repository. An authorized assistant such as Dot can recover that state, inspect the previous work and continue from the checkpoint using its available tools.

| Before | With the toolkit |
| --- | --- |
| Reconstruct decisions from chat history | Resume from documented project rules, state and queue |
| Repeat work because completion is unclear | Verify the completed change using its Git evidence |
| Risk overwriting prior work | Detect mismatches and stop before repeating an unverified operation |

The commercial package includes 17 original files: setup instructions, project rules, task queue and state, project map, verification tools and tests. It is a self-install package, not a hosted AI service.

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
| Independent public demo | 4/4 checks passed, including resume, no duplicate change, and tamper detection | Public MIT example; [verification notes](https://github.com/mirozdanie6v/viiversion-ai-coding-recovery-challenge/blob/main/TESTING.md) |
| Commercial package v1.1.2 | 17 original files; 14/14 offline regression checks passed; exact commit readback and independent read-only resume verified | Internal clean test repository using existing authorized Plus/Dot/GitHub access; [published product manifest](https://github.com/mirozdanie6v/viiversion-ai-coding-recovery-challenge/blob/main/product.json) |

## Free example, tester license, or commercial license?

- **Free MIT skill and demo:** always free. Verify existing checkpoints and test the recovery principle without installing the commercial product.
- **20 full tester licenses:** the first 20 eligible applicants can request one full toolkit, with installation instructions, at no cost. [Apply and see the current offer](https://github.com/mirozdanie6v/viiversion-ai-coding-recovery-challenge/issues/1). No purchase, card, positive review or public rating is required.
- **Commercial toolkit:** $10 once; perpetual non-exclusive license under the supplied terms. No separate VIIVERSION subscription; standalone redistribution or resale is excluded.

Requirements: your own authorized assistant with appropriate execution access, GitHub permissions, Git and Python 3. The toolkit does not remove official AI usage limits, add access to unavailable tools, or guarantee every assistant operation. First-time buyer authorization and live paid delivery are not established by the internal acceptance test.

**[Commercial product information](https://viiversion.com/en/dot-development-system/)** · [Русская версия](https://viiversion.com/dot-development-system/) · [Contact licensing support](mailto:info@viiversion.com?subject=DDS)
