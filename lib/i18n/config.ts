export const locales = ["fr", "en", "ar", "es"] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "fr";

export function isLocale(value: string): value is Locale {
  return locales.includes(value as Locale);
}

export function localeDir(locale: Locale) {
  return locale === "ar" ? "rtl" : "ltr";
}

export function localizedPath(pathname: string, locale: Locale) {
  const segments = pathname.split("/");
  if (isLocale(segments[1] ?? "")) {
    segments[1] = locale;
    const next = segments.join("/");
    return next === "" ? `/${locale}` : next;
  }
  if (pathname === "/") return `/${locale}`;
  return `/${locale}${pathname}`;
}
