# Clinic Application Framework

**Reusable public framework**

[← All cases](README.md) · [Engineering portfolio](../../README.md)

[Public source and setup](https://github.com/mirozdanie6v/clinic_template)

## Product purpose

Reuse customer-application structure while supplying client-specific configuration and approved data sources.

## Representative user journey

1. Define a client passport and data inputs.
2. Generate shared application data.
3. Validate generated output and configure any external booking adapter.

## Engineering evidence

Configuration-driven JavaScript framework with client passports, source adapters and shared runtime data generation. The repository documents setup, fixtures and provider integration boundaries.

[Architecture overview](../assets/architecture/clinic_template.png) · [Editable Mermaid source](../assets/architecture/clinic_template.mmd)

## Current scope and integration limits

A framework is not a ready operational clinic deployment. Provider credentials, approved business content, access control and patient-data handling require project-specific verification.

[Verification scope and known issues](verification-2026-11-30.md) · [Discuss a similar project](mailto:info@viiversion.com)
