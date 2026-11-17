# Internationalization roadmap

## Initial locales

The initial release targets `ko` (Korean), `en` (English), `ja` (Japanese), and `zh-CN` (Simplified Chinese). Traditional Chinese (`zh-TW`) is a separate future locale, not a fallback for `zh-CN`.

## Architecture

- Keep clinical calculations, drug IDs, thresholds, and structured values locale-independent.
- Move user-visible strings and SOAP phrasing to locale resources.
- Format dates, numbers, and units with locale-aware utilities.
- Use English as the fallback locale for missing non-Korean translations; never silently fall back for safety-critical text in a release candidate.
- Store only the language preference locally. Do not persist encounter data.

## Translation workflow

1. Extract translation keys without changing clinical behavior.
2. Complete Korean and English reference strings.
3. Translate Japanese and Simplified Chinese using the maintained glossary.
4. Obtain native-language and clinical review for clinical content.
5. Run missing-key, rendering, and clinical SOAP snapshot tests in every locale.

## Locale-specific content

Drug labels and regulatory statements may differ by jurisdiction. They must eventually be represented as explicit regional profiles with their own evidence and reviewers; a language translation alone must not imply local regulatory approval.
