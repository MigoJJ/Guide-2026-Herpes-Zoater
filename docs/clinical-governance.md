# Clinical content governance

Clinical content includes dose-adjustment logic, drug regimens, red-flag rules, patient education, SOAP templates, clinical translations, and cited evidence.

## Review requirements

| Change | Required approval before merge |
| --- | --- |
| UI-only copy or layout | Code maintainer |
| Translation of non-clinical UI copy | Native-language reviewer |
| Translation of clinical text | Native-language reviewer and clinical reviewer |
| Clinical rule, threshold, regimen, or safety alert | Clinical reviewer and code maintainer |
| Jurisdiction-specific regimen profile | Clinical reviewer familiar with that jurisdiction |

## Evidence record

Each clinical-content change must state its source, source date, jurisdiction, reviewer, and review date in the pull request. Where a translation changes an interpretation, preserve the original source text and explain the decision.

## Release policy

Clinical-content releases must call out changed rules, doses, warnings, and supported locales in release notes. Do not silently alter a clinical threshold in a translation or refactoring pull request.
