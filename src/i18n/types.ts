export type Locale = "en" | "zh";

export type LocalizedString = {
  en: string;
  zh: string;
};

export function t(value: LocalizedString, locale: Locale): string {
  return value[locale] ?? value.en;
}
