# Love Travel

**Travel application and integration demo**

[← All cases](README.md) · [Engineering portfolio](../../README.md)

[Open application](https://lovetravel.viiversion.com/) · [Public source and setup](https://github.com/mirozdanie6v/LoveTravel-)

## Product purpose

Present a local travel catalog and consultation journey with a separate operational and integration foundation.

[![Love Travel — actual public interface](../assets/cases/lovetravel.webp)](https://lovetravel.viiversion.com/)

*Actual public browser capture, 2026-11-30 (Asia/Bangkok). The capture shows the interface, not an independently certified business outcome.*

## Representative user journey

1. Browse the public excursion selection.
2. Open the catalog and inspect a tour.
3. Review consultation and trip interfaces without creating a booking.

## Engineering evidence

Cloudflare Worker, D1 and R2; dedicated LoveTravel configuration adapted from the MAX TOUR v28 implementation. The repository documents source provenance and Bókun/AI integration requirements.

[Architecture overview](../assets/architecture/LoveTravel-.png) · [Editable Mermaid source](../assets/architecture/LoveTravel-.mmd)

## Current scope and integration limits

CLIENT_BOOKING_ENABLED=false in the checked-in configuration. AI and Bókun integrations require separately configured providers; their live behavior was not certified by this portfolio check.

[Verification scope and known issues](verification-2026-11-30.md) · [Discuss a similar project](mailto:info@viiversion.com)
