import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { Container } from "@/components/ui/container";
import { services } from "@/lib/data/services";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { assertLocale } from "@/lib/i18n/locale";
import { pageMetadata } from "@/lib/seo";

type Params = { lang: string };

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const lang = assertLocale((await params).lang);
  const dict = getDictionary(lang);
  return pageMetadata({ title: dict.nav.about, description: dict.about.lead, path: `/${lang}/about`, lang });
}

export default function AboutPage({ params }: { params: Promise<Params> }) {
  return (
    <Suspense fallback={null}>
      <About params={params} />
    </Suspense>
  );
}

async function About({ params }: { params: Promise<Params> }) {
  const lang = assertLocale((await params).lang);
  const dict = getDictionary(lang);
  const about = dict.about;

  return (
    <Container className="py-16 md:py-24">
      <p className="text-sm text-accent">{about.eyebrow}</p>
      <h1 className="mt-4 max-w-4xl text-[clamp(2.6rem,5vw,4.6rem)] leading-[0.96] font-medium tracking-[-0.045em]">
        {about.title}
      </h1>
      <p className="mt-6 max-w-2xl text-lg leading-8 text-muted">{about.lead}</p>
      <p className="mt-4 max-w-2xl text-sm text-faint">{about.note}</p>
      <div className="mt-14 grid gap-10 border-t border-line pt-10 lg:grid-cols-3">
        <article>
          <h2 className="text-sm tracking-[0.14em] text-faint uppercase">{about.visionLabel}</h2>
          <p className="mt-3 text-sm leading-7">{about.vision}</p>
        </article>
        <article>
          <h2 className="text-sm tracking-[0.14em] text-faint uppercase">{about.missionLabel}</h2>
          <p className="mt-3 text-sm leading-7">{about.mission}</p>
        </article>
        <article>
          <h2 className="text-sm tracking-[0.14em] text-faint uppercase">{about.approachLabel}</h2>
          <p className="mt-3 text-sm leading-7">{about.approach}</p>
          <p className="mt-3 text-sm text-muted">{about.approachNote}</p>
        </article>
      </div>
      <section className="mt-16">
        <h2 className="text-3xl tracking-tight">{about.expertise}</h2>
        <p className="mt-3 max-w-xl text-sm text-muted">{about.expertiseText}</p>
        <ul className="mt-6 border-t border-line">
          {services.map((service) => (
            <li key={service.slug} className="border-b border-line">
              <Link href={`/${lang}/services/${service.slug}`} className="block py-4 hover:text-accent">
                {dict.services[service.slug]?.title}
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <section className="mt-16">
        <h2 className="text-3xl tracking-tight">{about.commitment}</h2>
        <ul className="mt-8 grid gap-8 md:grid-cols-2">
          {about.commitments.map((item) => (
            <li key={item.title}>
              <h3 className="text-lg">{item.title}</h3>
              <p className="mt-2 text-sm leading-6 text-muted">{item.text}</p>
            </li>
          ))}
        </ul>
      </section>
    </Container>
  );
}
