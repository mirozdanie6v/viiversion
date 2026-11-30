# MAX TOUR — Mini App

**Full-stack interactive demo**

[← All cases](README.md) · [Engineering portfolio](../../README.md)

[Open application](https://max-tour.viiversion.com/) · [Public source and setup](https://github.com/mirozdanie6v/MAX-TOUR)

## Product purpose

Connect tour discovery and booking with customer, manager, administrator and owner workflows.

[![MAX TOUR — Mini App — actual public interface](../assets/demos/max-tour.webp)](../assets/demos/max-tour.gif)

*Actual public browser capture, 2026-11-30 (Asia/Bangkok). Open the image to load the short recording; the animation is not downloaded inline.*

## Representative user journey

1. Browse tours and apply catalog filters.
2. Inspect a tour and its booking entry point.
3. Explore the documented operational workflow using demo data.

## Engineering evidence

Cloudflare Worker APIs, D1 persistence and server-side pricing. The main branch contains the React/TypeScript implementation; the public application currently serves the standalone v28 variant documented in the repository.

[Architecture overview](../assets/architecture/MAX-TOUR.png) · [Editable Mermaid source](../assets/architecture/MAX-TOUR.mmd)

[Walkthrough and capture boundaries](../assets/demos/README.md) · [Executable scenario](../assets/demos/max-tour.scenario.json)

## Current scope and integration limits

Live payments and production staff authorization are not connected. A public recording is not proof that main and the live deployment are the same revision.

[Verification scope and known issues](verification-2026-11-30.md) · [Discuss a similar project](mailto:info@viiversion.com)
