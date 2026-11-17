export const SUPPORTED_LOCALES = ['ko', 'en', 'ja', 'zh-CN'] as const;
export type SupportedLocale = (typeof SUPPORTED_LOCALES)[number];

export const LOCALE_STORAGE_KEY = 'hz-cds.locale';
