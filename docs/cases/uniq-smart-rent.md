# UNIQ Smart Rent

**Working rental demo**

[← All cases](README.md) · [Engineering portfolio](../../README.md)

[Open application](https://uniq-smart-rent.mirozdanie6v.workers.dev/) · [Public source and setup](https://github.com/mirozdanie6v/uniq-smart-rent)

## Product purpose

Connect vehicle selection, published tariff information and a rental request with customer and team workflows.

[![UNIQ Smart Rent — actual public interface](../assets/demos/uniq-smart-rent.webp)](../assets/demos/uniq-smart-rent.gif)

*Actual public browser capture, 2026-11-30 (Asia/Bangkok). Open the image to load the short recording; the animation is not downloaded inline.*

## Representative user journey

1. Explore the rental catalog.
2. Inspect a vehicle, specifications and tariff estimate.
3. Open the request journey; availability remains subject to manager confirmation.

## Engineering evidence

TypeScript application with Cloudflare deployment, multilingual customer views and role-specific operational interfaces. Source documentation distinguishes browser demo state from optional backend integrations.

[Architecture overview](../assets/architecture/uniq-smart-rent.png) · [Editable Mermaid source](../assets/architecture/uniq-smart-rent.mmd)

[Walkthrough and capture boundaries](../assets/demos/README.md) · [Executable scenario](../assets/demos/uniq-smart-rent.scenario.json)

## Current scope and integration limits

Live availability is not connected. Public fleet data and prices are a dated snapshot; operational bookings require current business data and configured integrations.

[Verification scope and known issues](verification-2026-11-30.md) · [Discuss a similar project](mailto:info@viiversion.com)
