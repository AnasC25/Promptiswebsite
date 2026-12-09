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
  const serviceTones = ["#0b7fe0", "#1493c9", "#0e9f8e", "#3b6fe0", "#12b3a8", "#1d7ed8", "#0f9cb5", "#2a6fdb", "#0b8fbe"];

  return (
    <>
      <section className="hero-wash">
        <div className="hero-orb hero-orb-a" aria-hidden="true" />
        <div className="hero-orb hero-orb-b" aria-hidden="true" />
        <div className="hero-orb hero-orb-c" aria-hidden="true" />
        <Container className="relative pt-16 pb-8 md:pt-24 md:pb-10">
          <p className="text-sm font-medium tracking-[0.16em] text-accent uppercase">{dict.kicker}</p>
          <h1 className="mt-5 max-w-5xl text-[clamp(3.1rem,7.2vw,6.4rem)] leading-[0.92] font-medium tracking-[-0.05em]">
            {dict.hero.title}
          </h1>
          <p className="mt-8 max-w-xl text-base leading-7 text-muted">{dict.hero.text}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button href={`${home}/contact`}>{dict.hero.primary}</Button>
          </div>
          <dl className="mt-16 grid gap-8 border-t border-line/80 pt-8 sm:grid-cols-2 lg:grid-cols-4">
            {dict.facts.map((fact, index) => (
              <div key={fact.value} className="border-s-2 border-accent/70 ps-4">
                <dt className={`text-[clamp(1.6rem,2.4vw,2.1rem)] leading-none tracking-tight ${index === 0 ? "text-accent" : "text-foreground"}`}>
                  {fact.value}
                </dt>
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
          <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service, index) => {
              const copy = dict.services[service.slug];
              const tone = serviceTones[index % serviceTones.length];
              return (
                <li key={service.slug} className="service-card p-6" style={{ borderTop: `3px solid ${tone}` }}>
                  <p className="font-mono text-xs" style={{ color: tone }}>
                    {String(index + 1).padStart(2, "0")}
                  </p>
                  <h3 className="mt-3 text-lg tracking-tight">{copy?.title ?? service.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-muted">{copy?.summary ?? service.summary}</p>
                  <Link href={`${home}/services/${service.slug}`} className="mt-5 inline-block text-sm font-medium text-accent">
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
      <section className="border-t border-line bg-[#f3fbfb]">
        <Container className="py-20 md:py-28">
          <h2 className="max-w-xl text-[clamp(2rem,3.5vw,2.7rem)] leading-none tracking-[-0.04em]">{dict.process.eyebrow}</h2>
          <ul className="mt-14 grid gap-4 md:grid-cols-2">
            {dict.process.steps.map((step, index) => (
              <li key={step.title} className="bg-white p-6 ring-1 ring-[#d7eef0]">
                <p className="font-mono text-sm text-cyan">{String(index + 1).padStart(2, "0")}</p>
                <h3 className="mt-4 text-xl tracking-tight">{step.title}</h3>
                <p className="mt-3 max-w-md text-sm leading-6 text-muted">{step.text}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>
      <section className="cta-band">
        <Container className="py-20 md:py-28">
          <h2 className="max-w-3xl text-[clamp(2.6rem,6vw,5rem)] leading-[0.95] font-medium tracking-[-0.045em] text-white">
            {dict.cta.title}
          </h2>
          <p className="mt-6 max-w-md text-white/80">{dict.cta.text}</p>
          <div className="mt-8">
            <Button href={`${home}/contact`} variant="light">
              {dict.cta.label}
            </Button>
          </div>
        </Container>
      </section>
    </>
  );
}
