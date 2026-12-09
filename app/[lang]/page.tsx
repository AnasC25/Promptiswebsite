import Link from "next/link";
import { Suspense } from "react";
import { ClientLogos } from "@/components/sections/client-logos";
import { TechStack } from "@/components/sections/tech-stack";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { services } from "@/lib/data/services";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { assertLocale } from "@/lib/i18n/locale";

type Params = { lang: string };

export default function HomePage({ params }: { params: Promise<Params> }) {
  return (
    <Suspense fallback={null}>
      <Home params={params} />
    </Suspense>
  );
}

async function Home({ params }: { params: Promise<Params> }) {
  const lang = assertLocale((await params).lang);
  const dict = getDictionary(lang);
  const home = `/${lang}`;

  return (
    <>
      <section className="hero-wash">
        <Container className="pt-16 pb-8 md:pt-24 md:pb-10">
          <h1 className="max-w-5xl text-[clamp(3.1rem,7.2vw,6.4rem)] leading-[0.92] font-medium tracking-[-0.05em]">
            {dict.hero.title}
          </h1>
          <p className="mt-8 max-w-xl text-base leading-7 text-muted">{dict.hero.text}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button href={`${home}/contact`}>{dict.hero.primary}</Button>
          </div>
          <dl className="mt-16 grid gap-8 border-t border-line/80 pt-8 sm:grid-cols-2 lg:grid-cols-4">
            {dict.facts.map((fact) => (
              <div key={fact.value}>
                <dt className="text-[clamp(1.6rem,2.4vw,2.1rem)] leading-none tracking-tight">{fact.value}</dt>
                {fact.label ? <dd className="mt-2 text-sm text-muted">{fact.label}</dd> : null}
              </div>
            ))}
          </dl>
        </Container>
      </section>
      <ClientLogos />
      <section>
        <Container className="py-20 md:py-28">
          <h2 className="max-w-xl text-[clamp(2rem,3.5vw,2.7rem)] leading-none tracking-[-0.04em]">{dict.servicesHome.title}</h2>
          <p className="mt-4 max-w-md text-sm leading-6 text-muted">{dict.servicesHome.text}</p>
          <ul className="mt-14 grid gap-x-10 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((service) => {
              const copy = dict.services[service.slug];
              return (
                <li key={service.slug}>
                  <h3 className="text-lg tracking-tight">{copy?.title ?? service.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-muted">{copy?.summary ?? service.summary}</p>
                  <Link href={`${home}/services/${service.slug}`} className="quiet-link mt-4 inline-block text-sm">
                    {dict.servicesHome.link}
                  </Link>
                </li>
              );
            })}
          </ul>
        </Container>
      </section>
      <section className="border-t border-line bg-[#f7f8fb]">
        <Container className="py-20 md:py-28">
          <div className="grid items-end gap-6 lg:grid-cols-12">
            <h2 className="text-[clamp(2.2rem,4vw,3.4rem)] leading-none tracking-[-0.04em] text-[#142033] lg:col-span-7">
              {dict.stack.title}
            </h2>
            <p className="max-w-md text-sm leading-6 text-muted lg:col-span-5">{dict.stack.text}</p>
          </div>
          <TechStack />
        </Container>
      </section>
      <section className="border-t border-line">
        <Container className="py-20 md:py-28">
          <h2 className="max-w-xl text-[clamp(2rem,3.5vw,2.7rem)] leading-none tracking-[-0.04em]">{dict.process.eyebrow}</h2>
          <ul className="mt-14 grid gap-x-16 gap-y-12 md:grid-cols-2">
            {dict.process.steps.map((step) => (
              <li key={step.title}>
                <h3 className="text-base font-medium">{step.title}</h3>
                <p className="mt-3 max-w-md text-sm leading-6 text-muted">{step.text}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>
      <section className="border-t border-line">
        <Container className="py-20 md:py-28">
          <h2 className="max-w-3xl text-[clamp(2.6rem,6vw,5rem)] leading-[0.95] font-medium tracking-[-0.045em]">
            {dict.cta.title}
          </h2>
          <p className="mt-6 max-w-md text-muted">{dict.cta.text}</p>
          <div className="mt-8">
            <Button href={`${home}/contact`}>{dict.cta.label}</Button>
          </div>
        </Container>
      </section>
    </>
  );
}
