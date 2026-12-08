import { ar } from "@/lib/i18n/ar";
import type { Locale } from "@/lib/i18n/config";
import { en } from "@/lib/i18n/en";
import { es } from "@/lib/i18n/es";
import { fr } from "@/lib/i18n/fr";
import type { Dictionary } from "@/lib/i18n/types";

const dictionaries: Record<Locale, Dictionary> = { fr, en, ar, es };

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}
