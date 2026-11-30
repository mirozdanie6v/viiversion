# MAX TOUR Vietnam — website reconstruction

**Public website reconstruction**

[← All cases](README.md) · [Engineering portfolio](../../README.md)

[Open application](https://maxtourvietnam.viiversion.com/) · [Public source and setup](https://github.com/mirozdanie6v/maxtourvietnam)

## Product purpose

Reconstruct a public travel website with typed application code, same-origin APIs and a structured tour catalog.

[![MAX TOUR Vietnam — website reconstruction — actual public interface](../assets/cases/max-tour-website.webp)](https://maxtourvietnam.viiversion.com/)

*Actual public browser capture, 2026-11-30 (Asia/Bangkok). The capture shows the interface, not an independently certified business outcome.*

## Representative user journey

1. Open the public website.
2. Browse the Nha Trang catalog and supported tour pages.
3. Compare the documented route coverage with the original website.

## Engineering evidence

React, TypeScript and Vite frontend; Cloudflare Worker API, D1 schema, seeded tour catalog and Workers Static Assets. This is a separate project from the MAX TOUR Mini App.

## Current scope and integration limits

The reconstruction is incomplete: some navigation routes intentionally reach page-not-found. The interface depends on external Tilda media; no failed home-page images remained after scrolling to trigger lazy loading. Media migration and permission review remain necessary before retiring the original hosting.

[Verification scope and known issues](verification-2026-11-30.md) · [Discuss a similar project](mailto:info@viiversion.com)
