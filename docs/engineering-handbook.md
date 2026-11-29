# VIIVERSION Engineering Handbook

This handbook defines the intended delivery baseline for new VIIVERSION projects. Existing repositories may differ; their project documentation and verified checks take precedence over aspirational standards.

## 1. Design and architecture
- Record the problem, acceptance criteria, integration contracts, ownership and data flows.
- Prefer modular components and existing-system integration over unnecessary replacement.
- For consequential decisions use an ADR: context, alternatives, decision, tradeoffs, validation and rollback.

## 2. Delivery workflow
- Use a scoped issue, a reviewable branch and a pull request for application changes.
- Require relevant automated checks before merging: formatting/lint, type checks, tests and build, where applicable.
- For deployments, verify health and a representative user journey; record rollback instructions.
- Treat demo fixtures and production data as different environments; never imply a simulated payment or role is live.

## 3. Security and data
- Store credentials in approved secret stores, never source control or screenshots.
- Validate identity and authorization server-side; minimize privileges and personal data.
- Validate inputs, use parameterized database queries and document trust boundaries.
- Review public code, history, assets, licensing and customer permissions before publication.
- Report security issues privately to info@viiversion.com.

## 4. Quality evidence
- Publish workflow links or live GitHub Actions badges only when the workflow exists.
- Document repeatable local verification commands and supported environments.
- Report failed, skipped and untested checks distinctly; never fabricate coverage or reliability metrics.
- Maintain a README with purpose, scope, setup, architecture, verification, limitations and contact.

## 5. Release readiness
- Confirm acceptance criteria, integration credentials, authentication, migrations, observability, backup and rollback as relevant.
- Document the maturity state: prototype, working demo, commercial client project or released product.
- Use semantic versions and changelogs for distributed software when appropriate.
- Define license and contribution terms only with the appropriate rights holder's approval.

## 6. Portfolio publication
Use genuine screenshots or clearly labelled diagrams. Never publish confidential source code or customer data to improve the portfolio. Link to the relevant repository and real demo, and explain what is not implemented.
