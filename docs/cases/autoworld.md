# AutoWorld Georgia

**Commercial client project**

[← All cases](README.md) · [Engineering portfolio](../../README.md)

[Open application](https://awgcars.ru/) · [Public source and setup](https://github.com/mirozdanie6v/autoworld)

## Product purpose

Bring vehicle discovery and customer enquiries into a single web and Telegram sales journey.

[![AutoWorld Georgia — actual public interface](../assets/demos/autoworld.webp)](../assets/demos/autoworld.gif)

*Actual public browser capture, 2026-11-30 (Asia/Bangkok). Open the image to load the short recording; the animation is not downloaded inline.*

## Representative user journey

1. Browse the public vehicle catalog.
2. Open a vehicle detail and inspect its published information.
3. Continue to the enquiry entry point or Telegram bot.

## Engineering evidence

Node.js backend, Yandex Serverless Containers, YDB Serverless and object storage. The public repository documents the application and cloud integration.

[Architecture overview](../assets/architecture/autoworld.png) · [Editable Mermaid source](../assets/architecture/autoworld.mmd)

[Walkthrough and capture boundaries](../assets/demos/README.md) · [Executable scenario](../assets/demos/autoworld.scenario.json)

## Current scope and integration limits

The recorded walkthrough covers public vehicle discovery. It does not inspect customer enquiries, private CRM records or transaction processing.

[Verification scope and known issues](verification-2026-11-30.md) · [Discuss a similar project](mailto:info@viiversion.com)
