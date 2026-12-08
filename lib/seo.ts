import type { Metadata } from "next";
import { site } from "@/lib/data/site";
import { locales, type Locale } from "@/lib/i18n/config";

type PageMeta = {
  title: string;
  description: string;
  path: string;
  lang?: Locale;
};

export function pageMetadata({ title, description, path, lang }: PageMeta): Metadata {
  const languages = lang
    ? Object.fromEntries(locales.map((code) => [code, path.replace(`/${lang}`, `/${code}`)]))
    : undefined;

  return {
    title,
    description,
    alternates: { canonical: path, languages },
    openGraph: {
      title: `${title} · ${site.name}`,
      description,
      url: path,
      siteName: site.name,
      type: "website",
      locale: lang ?? "fr",
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} · ${site.name}`,
      description,
    },
  };
}
