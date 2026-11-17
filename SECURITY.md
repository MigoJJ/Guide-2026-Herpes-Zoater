# Security Policy

## Supported versions

Security fixes are applied to the latest `main` branch. Deployments should use a current release built from it.

## Reporting a vulnerability or clinical-safety defect

Do not create a public issue for vulnerabilities that could expose patient information, bypass EMR-origin checks, or cause cross-patient documentation. Do not include patient-identifiable information in any report.

Until a private security contact is published, contact the project maintainer through the repository owner's verified contact channel with:

- a concise description and potential impact;
- steps to reproduce using synthetic data only;
- affected version or commit; and
- any suggested mitigation.

For a possible clinical-safety defect, include the affected rule or output, a de-identified scenario, jurisdiction, and supporting source. The maintainers will acknowledge reports, assess severity, and coordinate a fix before public disclosure when appropriate.

## Security boundaries

The application is designed to keep encounter data in browser memory. EMR communication is optional and must be configured with explicit trusted origins. Deployers are responsible for HTTPS, access control, environment configuration, and their EMR integration.
