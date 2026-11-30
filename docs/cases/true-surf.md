# TRUE SURF

**Surf-school Mini App prototype**

[← All cases](README.md) · [Engineering portfolio](../../README.md)

[Open application](https://truesurf-app.viiversion.com/) · [Public source and setup](https://github.com/mirozdanie6v/true-surf)

## Product purpose

Help a rider discover a suitable lesson and understand shared transfer and repeat-visit options.

[![TRUE SURF — actual public interface](../assets/cases/true-surf.webp)](https://truesurf-app.viiversion.com/)

*Actual public browser capture, 2026-11-30 (Asia/Bangkok). The capture shows the interface, not an independently certified business outcome.*

## Representative user journey

1. Open the rider-facing home screen.
2. Inspect lesson selection and published lesson options.
3. Explore the transfer interface without submitting a request.

## Engineering evidence

The public implementation migrates the standalone v25 prototype to Next.js App Router and TypeScript. Demo requests and status are stored in localStorage.

## Current scope and integration limits

Demo state is local to the current browser. Lesson availability, transfer occupancy and operational confirmation require a connected business system. The public URL is not asserted to match the current source revision.

[Verification scope and known issues](verification-2026-11-30.md) · [Discuss a similar project](mailto:info@viiversion.com)
