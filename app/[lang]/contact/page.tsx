import type { Metadata } from "next";
import { Suspense } from "react";
import { ContactForm } from "@/components/forms/contact-form";
import { Container } from "@/components/ui/container";
import { services } from "@/lib/data/services";
import { formatAddress, site } from "@/lib/data/site";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { assertLocale } from "@/lib/i18n/locale";
import { pageMetadata } from "@/lib/seo";

type Params = { lang: string };

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const lang = assertLocale((await params).lang);
  const dict = getDictionary(lang);
  return pageMetadata({ title: dict.nav.contact, description: dict.contact.text, path: `/${lang}/contact`, lang });
}

export default function ContactPage({ params }: { params: Promise<Params> }) {
  return (
    <Suspense fallback={null}>
      <Contact params={params} />
    </Suspense>
  );
}

async function Contact({ params }: { params: Promise<Params> }) {
  const lang = assertLocale((await params).lang);
  const dict = getDictionary(lang);
  const copy = dict.contact;
  const serviceLabels = Object.fromEntries(services.map((service) => [service.slug, dict.services[service.slug]?.title ?? service.title]));

  return (
    <Container className="grid gap-12 py-16 md:py-24 lg:grid-cols-[minmax(0,1fr)_280px] lg:gap-20">
      <div>
        <p className="text-sm text-accent">{copy.eyebrow}</p>
        <h1 className="mt-4 max-w-xl text-[clamp(2.6rem,5vw,4.4rem)] leading-[0.96] font-medium tracking-[-0.045em]">
          {copy.title}
        </h1>
        <p className="mt-5 max-w-lg text-muted">{copy.text}</p>
        <div className="mt-10">
          <Suspense fallback={null}>
            <ContactForm copy={copy} serviceLabels={serviceLabels} />
          </Suspense>
        </div>
      </div>
      <aside className="h-fit lg:sticky lg:top-24">
        <dl className="space-y-6 border-t border-line pt-6">
          <div>
            <dt className="text-xs text-faint">{copy.emailLabel}</dt>
            <dd className="mt-1">
              <a className="underline underline-offset-4" href={`mailto:${site.email}`}>
                {site.email}
              </a>
            </dd>
          </div>
          <div>
            <dt className="text-xs text-faint">{copy.phoneLabel}</dt>
            <dd className="mt-1">
              <a className="underline underline-offset-4" href={site.phoneHref}>
                {site.phoneDisplay}
              </a>
            </dd>
          </div>
          <div>
            <dt className="text-xs text-faint">{copy.studio}</dt>
            <dd className="mt-1 text-sm leading-6">{formatAddress()}</dd>
          </div>
        </dl>
      </aside>
    </Container>
  );
}
