# Contributing

Thank you for helping improve this clinical decision-support (CDS) project.

## Before you contribute

- Do not include patient-identifiable information, screenshots containing it, credentials, or production EMR configuration in an issue, pull request, test, or commit.
- This software supports—not replaces—independent clinical judgment. Do not describe a change as medical advice or regulatory clearance.
- Clinical logic, drug regimens, safety alerts, and generated clinical-note text require clinical review before merge. Do not change them as a translation-only contribution.

## Local development

```sh
cd ui
npm ci
npm run lint
npm test
npm run build
```

## Contribution types

- **Code**: keep changes focused, add or update tests, and document user-visible behavior.
- **Translation**: use the approved glossary and preserve placeholders, units, drug identifiers, and clinical thresholds. A native-language reviewer and a clinical reviewer are required before merge.
- **Clinical content**: cite primary or authoritative sources, state the jurisdiction and publication/review date, and obtain approval from an assigned clinical reviewer.

## Pull requests

Use the pull-request template. Include the tests run and clearly identify whether a change affects clinical logic, translated clinical content, or only presentation. Maintainers may request additional clinical, security, accessibility, or language review.

By submitting a contribution, you agree that it is licensed under the repository's Apache-2.0 license.
