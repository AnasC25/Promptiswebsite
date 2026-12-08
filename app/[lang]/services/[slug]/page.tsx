import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { getService, services } from "@/lib/data/services";
import { locales } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { assertLocale } from "@/lib/i18n/locale";
import { pageMetadata } from "@/lib/seo";

type Params = { lang: string; slug: string };

export function generateStaticParams() {
  return locales.flatMap((lang) => services.map((service) => ({ lang, slug: service.slug })));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { lang: value, slug } = await params;
  const lang = assertLocale(value);
  const service = getService(slug);
  const copy = getDictionary(lang).services[slug];
  if (!service || !copy) return {};
  return pageMetadata({ title: copy.title, description: copy.summary, path: `/${lang}/services/${slug}`, lang });
}

export default function ServicePage({ params }: { params: Promise<Params> }) {
  return (
    <Suspense fallback={null}>
      <Service params={params} />
    </Suspense>
  );
}

async function Service({ params }: { params: Promise<Params> }) {
  const { lang: value, slug } = await params;
  const lang = assertLocale(value);
  const service = getService(slug);
  const dict = getDictionary(lang);
  const copy = dict.services[slug];
  if (!service || !copy) notFound();
  const labels = dict.serviceDetail;

  return (
    <Container className="py-16 md:py-24">
      <p className="text-sm text-faint">
        <Link href={`/${lang}/services`} className="hover:text-foreground">
          {labels.back}
        </Link>
        <span aria-hidden="true"> / </span>
        {copy.title}
      </p>
      <h1 className="mt-6 max-w-4xl text-[clamp(2.6rem,5vw,4.6rem)] leading-[0.96] font-medium tracking-[-0.045em]">
        {copy.title}
      </h1>
      <p className="mt-6 max-w-2xl text-lg leading-8 text-muted">{copy.description}</p>
      <div className="mt-14 grid gap-12 border-t border-line pt-10 lg:grid-cols-3">
        <List title={labels.changes} items={copy.benefits} />
        <List title={labels.shows} items={copy.useCases} />
        <List title={labels.technologies} items={copy.technologies} />
      </div>
      <div className="mt-16 border border-line p-8">
        <p className="max-w-xl text-muted">{labels.quoteText}</p>
        <div className="mt-6">
          <Button href={`/${lang}/contact?service=${service.slug}`}>{labels.quote}</Button>
        </div>
      </div>
    </Container>
  );
}

function List({ title, items }: { title: string; items: string[] }) {
  return (
    <section>
      <h2 className="text-sm tracking-[0.14em] text-faint uppercase">{title}</h2>
      <ul className="mt-4 space-y-3">
        {items.map((item) => (
          <li key={item} className="text-sm leading-6">
            {item}
          </li>
        ))}
      </ul>
    </section>
  );
}
