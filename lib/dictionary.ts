import { en, type Dictionary } from "@/messages/en";
import { ar } from "@/messages/ar";
import type { Locale } from "@/lib/i18n";

const dictionaries: Record<Locale, Dictionary> = {
  en,
  ar,
};

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}
