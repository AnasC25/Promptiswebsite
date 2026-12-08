import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { Container } from "@/components/ui/container";
import { solutions } from "@/lib/data/solutions";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { assertLocale } from "@/lib/i18n/locale";
import { pageMetadata } from "@/lib/seo";

type Params = { lang: string };

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const lang = assertLocale((await params).lang);
  const dict = getDictionary(lang);
  return pageMetadata({ title: dict.nav.solutions, description: dict.solutionsPage.text, path: `/${lang}/solutions`, lang });
}

export default function SolutionsPage({ params }: { params: Promise<Params> }) {
  return (
    <Suspense fallback={null}>
      <Solutions params={params} />
    </Suspense>
  );
}

async function Solutions({ params }: { params: Promise<Params> }) {
  const lang = assertLocale((await params).lang);
  const dict = getDictionary(lang);

  return (
    <Container className="py-16 md:py-24">
      <p className="text-sm text-accent">{dict.solutionsPage.eyebrow}</p>
      <h1 className="mt-4 max-w-3xl text-[clamp(2.6rem,5vw,4.4rem)] leading-[0.96] font-medium tracking-[-0.045em]">
        {dict.solutionsPage.title}
      </h1>
      <p className="mt-5 max-w-xl text-muted">{dict.solutionsPage.text}</p>
      <div className="mt-14 divide-y divide-line border-y border-line">
        {solutions.map((solution, index) => {
          const copy = dict.solutions[index];
          if (!copy) return null;
          return (
            <article key={solution.slug} className="grid gap-8 py-12 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <h2 className="text-3xl tracking-tight">{copy.title}</h2>
                <p className="mt-4 text-muted">{copy.summary}</p>
              </div>
              <div className="lg:col-span-7">
                <p className="text-sm leading-7">{copy.body}</p>
                <p className="mt-6 text-xs tracking-[0.14em] text-faint uppercase">{dict.solutionsPage.fits}</p>
                <ul className="mt-3 space-y-2 text-sm">
                  {copy.fits.map((fit) => (
                    <li key={fit}>{fit}</li>
                  ))}
                </ul>
                <p className="mt-6 text-xs tracking-[0.14em] text-faint uppercase">{dict.solutionsPage.involves}</p>
                <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-sm">
                  {solution.serviceSlugs.map((slug) => (
                    <li key={slug}>
                      <Link href={`/${lang}/services/${slug}`} className="quiet-link hover:text-accent">
                        {dict.services[slug]?.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          );
        })}
      </div>
    </Container>
  );
}
