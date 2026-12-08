import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { Container } from "@/components/ui/container";
import { services } from "@/lib/data/services";
import { locales } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { assertLocale } from "@/lib/i18n/locale";
import { pageMetadata } from "@/lib/seo";

type Params = { lang: string };

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const lang = assertLocale((await params).lang);
  const dict = getDictionary(lang);
  return pageMetadata({ title: dict.nav.services, description: dict.servicesPage.text, path: `/${lang}/services`, lang });
}

export default function ServicesPage({ params }: { params: Promise<Params> }) {
  return (
    <Suspense fallback={null}>
      <Services params={params} />
    </Suspense>
  );
}

async function Services({ params }: { params: Promise<Params> }) {
  const lang = assertLocale((await params).lang);
  const dict = getDictionary(lang);

  return (
    <Container className="py-16 md:py-24">
      <p className="text-sm text-accent">{dict.servicesPage.eyebrow}</p>
      <h1 className="mt-4 max-w-3xl text-[clamp(2.6rem,5vw,4.4rem)] leading-[0.96] font-medium tracking-[-0.045em]">
        {dict.servicesPage.title}
      </h1>
      <p className="mt-5 max-w-xl text-muted">{dict.servicesPage.text}</p>
      <ol className="mt-14 border-t border-line">
        {services.map((service, index) => {
          const copy = dict.services[service.slug];
          return (
            <li key={service.slug} className="border-b border-line">
              <Link href={`/${lang}/services/${service.slug}`} className="group grid gap-3 py-7 md:grid-cols-12">
                <span className="text-sm text-faint md:col-span-1">{String(index + 1).padStart(2, "0")}</span>
                <span className="text-2xl tracking-tight group-hover:text-accent md:col-span-4">{copy?.title}</span>
                <span className="text-sm leading-6 text-muted md:col-span-7">{copy?.summary}</span>
              </Link>
            </li>
          );
        })}
      </ol>
    </Container>
  );
}

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}
