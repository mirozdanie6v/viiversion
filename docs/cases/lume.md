# LUME — Sky Dining & Bar

**Interactive hospitality prototype**

[← All cases](README.md) · [Engineering portfolio](../../README.md)

[Open application](https://lume.viiversion.com/)

## Product purpose

Bring restaurant atmosphere, menu discovery and dining-space selection into one multilingual guest experience.

[![LUME — Sky Dining & Bar — actual public interface](../assets/demos/lume.webp)](../assets/demos/lume.gif)

*Actual public browser capture, 2026-11-30 (Asia/Bangkok). Open the image to load the short recording; the animation is not downloaded inline.*

[Full-width public interface capture](../assets/cases/lume.webp)

## Representative user journey

1. Explore the restaurant home screen and dining spaces.
2. Open the menu and its Signature, Sky Bar, Wine and Set categories.
3. Open the reservation interface; stop before entering contact details or submitting.

## Engineering evidence

The public application exposes routed Home, Menu, Guest, Reserve and Concierge interfaces with English, Russian and Vietnamese controls. Demo Studio provides a public LUME live-verification workflow and executable capture scenario.

[Public LUME verification workflow](https://github.com/mirozdanie6v/VIIVERSION_Demo_Studio/blob/main/.github/workflows/verify-lume-signature-live.yml)

[Walkthrough and capture boundaries](../assets/demos/README.md) · [Executable scenario](../assets/demos/lume.scenario.json)

## Current scope and integration limits

The recording verifies guest navigation, not live table inventory, reservation delivery, deposit settlement or concierge response quality. Application source is not published by this case study.

[Verification scope and known issues](verification-2026-11-30.md) · [Discuss a similar project](mailto:info@viiversion.com)
