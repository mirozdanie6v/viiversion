# Proposal Studio — sample commercial proposal

**Synthetic demonstration · not a real customer proposal, quotation or delivered PDF**

This public sample illustrates the shape of a text proposal using non-sensitive fictional inputs. It is a newly authored demonstration of the workflow, not an exported acceptance-test artifact or evidence of a paid deployment.

## 01 — Brief

A hypothetical 20-room independent hotel receives availability enquiries by messaging. Staff copy requests into a shared sheet; the business wants a single queue while retaining its current booking channels.

## 02 — Evidence and discovery

| ID | Supplied synthetic input | Interpretation |
| --- | --- | --- |
| S1 | Availability requests arrive by messaging | Keep existing guest channels |
| S2 | Staff manually copy dates into a shared sheet | Explore duplicate entry and missing field validation |
| S3 | No baseline volume, time or revenue data supplied | No ROI or savings commitment |

All three inputs are fictional demonstration data. Actual guest journeys, provider APIs, availability rules, and current workload would require discovery before implementation.

## 03 — Recommended solution

A staff-facing request queue, with required arrival and departure dates, room type and guest count; an availability lookup against the hotel's authorized booking source; and a history of decisions for each request. Keep current guest communication, require staff confirmation before a booking is committed, and isolate access to guest data.

| Component | Reason | Acceptance |
| --- | --- | --- |
| Structured request | Reduce inconsistent handoffs | Required dates, valid range and room type |
| Availability adapter | One source of available rooms | No duplicate confirmation against test inventory |
| Staff queue | Visible pending requests | Assigned, reviewed and resolved states |
| Audit trail | Review who confirmed a booking | Timestamped changes with masked test records |

## 04 — Delivery and commercial model

1. Discovery: validate source systems and obtain authorized sandbox access.
2. Prototype: test a synthetic request from intake to review.
3. Integration: verify availability and safe duplicate detection in the authorized sandbox.
4. Pilot: agree acceptance criteria and staff access with the business.

Commercial terms are intentionally not estimated without integration details. Implementation, support, infrastructure and third-party fees would be separate line items. No guaranteed booking uplift or financial return is asserted.

## 05 — Review and next action

The sample passes a basic internal editorial consistency check: every recommendation maps to the supplied fictional scenario, no ROI figures or client endorsements are invented, and no live booking or customer data is used. This is not the full Proposal Studio runtime evaluation or Gold/PDF acceptance.

[Back to the engineering case](proposal-studio.md)
