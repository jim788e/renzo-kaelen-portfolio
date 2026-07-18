import { el } from "./el";
import { en } from "./en";
import type { Dictionary, Locale, PageKey } from "./types";

export type { Dictionary, Locale, PageKey };

const dictionaries: Readonly<Record<Locale, Dictionary>> = { el, en };

export function useDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}

/**
 * Route map — used by nav, language switcher and hreflang tags.
 * Add one entry per page. Greek slugs are transliterated; English slugs plain.
 */
export const routes: Readonly<Record<PageKey, Readonly<Record<Locale, string>>>> = {
  home: { el: "/el/", en: "/" },
  contact: { el: "/el/epikoinonia/", en: "/contact/" },
};

export const pageOrder: readonly PageKey[] = ["home", "contact"];
