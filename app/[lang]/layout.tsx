import type { Metadata } from "next";
import { Suspense } from "react";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { WhatsAppButton } from "@/components/layout/whatsapp-button";
import { locales, localeDir, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { assertLocale } from "@/lib/i18n/locale";

type Params = { lang: string };

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { lang } = await params;
  if (!locales.includes(lang as Locale)) return {};
  const locale = lang as Locale;
  const dict = getDictionary(locale);
  return {
    title: { default: dict.metaTitle, template: "%s · Promptis" },
    description: dict.metaDescription,
    alternates: {
      canonical: `/${locale}`,
      languages: Object.fromEntries(locales.map((code) => [code, `/${code}`])),
    },
    openGraph: { title: dict.metaTitle, description: dict.metaDescription, locale },
  };
}

export default function LangLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<Params>;
}) {
  return (
    <Suspense fallback={<LayoutFallback />}>
      <LangFrame params={params}>{children}</LangFrame>
    </Suspense>
  );
}

function LayoutFallback() {
  return (
    <>
      <div className="h-[4.25rem] border-b border-transparent" />
      <main id="content" className="min-h-[50vh] flex-1" />
    </>
  );
}

async function LangFrame({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<Params>;
}) {
  const { lang: value } = await params;
  const lang = assertLocale(value);
  const dict = getDictionary(lang);
  const home = `/${lang}`;
  const items = [
    { href: `${home}/services`, label: dict.nav.services },
    { href: `${home}/solutions`, label: dict.nav.solutions },
    { href: `${home}/about`, label: dict.nav.about },
    { href: `${home}/contact`, label: dict.nav.contact },
  ];

  return (
    <>
      <script
        dangerouslySetInnerHTML={{
          __html: `document.documentElement.lang=${JSON.stringify(lang)};document.documentElement.dir=${JSON.stringify(localeDir(lang))};`,
        }}
      />
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50 focus:bg-foreground focus:px-4 focus:py-2 focus:text-white"
      >
        {dict.skip}
      </a>
      <Header lang={lang} items={items} />
      <main id="content" className="flex-1">
        {children}
      </main>
      <Footer lang={lang} dict={dict} />
      <WhatsAppButton label={dict.whatsapp.label} message={dict.whatsapp.message} />
    </>
  );
}
