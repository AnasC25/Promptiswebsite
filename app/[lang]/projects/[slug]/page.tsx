import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ProjectMedia } from "@/components/projects/project-media";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { categoryLabel, getProject, projects } from "@/lib/data/projects";
import { locales } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { assertLocale } from "@/lib/i18n/locale";
import { pageMetadata } from "@/lib/seo";

type Params = { lang: string; slug: string };

export function generateStaticParams() {
  return locales.flatMap((lang) => projects.map((project) => ({ lang, slug: project.slug })));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { lang: value, slug } = await params;
  const lang = assertLocale(value);
  const project = getProject(slug);
  const copy = getDictionary(lang).projects[slug];
  if (!project) return {};
  return pageMetadata({
    title: project.name,
    description: copy?.summary ?? project.summary,
    path: `/${lang}/projects/${slug}`,
    lang,
  });
}

export default function ProjectPage({ params }: { params: Promise<Params> }) {
  return (
    <Suspense fallback={null}>
      <Project params={params} />
    </Suspense>
  );
}

async function Project({ params }: { params: Promise<Params> }) {
  const { lang: value, slug } = await params;
  const lang = assertLocale(value);
  const project = getProject(slug);
  if (!project) notFound();
  const dict = getDictionary(lang);
  const copy = dict.projects[slug];
  const labels = dict.projectDetail;
  const categoryName = project.category
    ? (dict.projectsPage.filters[project.category] ?? categoryLabel(project.category))
    : labels.notFiled;
  const category =
    project.category === null
      ? labels.notFiled
      : `${categoryName}${project.categoryStatus === "provisional" ? ` · ${labels.provisional}` : ""}`;

  const challenge = project.challenge ? copy?.challenge || project.challenge : labels.pending;
  const solution = project.solution ? copy?.solution || project.solution : labels.pending;
  const delivered = project.services.length ? copy?.services || project.services.join(", ") : labels.pending;
  const technologies = project.technologies.length ? project.technologies.join(", ") : labels.pending;

  return (
    <Container className="py-16 md:py-24">
      <p className="text-sm text-faint">
        <Link href={`/${lang}`} className="hover:text-foreground">
          {dict.nav.home}
        </Link>
        <span aria-hidden="true"> / </span>
        {project.name}
      </p>
      <h1 className="mt-6 max-w-4xl text-[clamp(2.8rem,6vw,5rem)] leading-none font-medium tracking-[-0.045em]">
        {project.name}
      </h1>
      <p className="mt-6 max-w-2xl text-lg leading-8 text-muted">{copy?.summary ?? project.summary}</p>
      <div className="relative mt-10 aspect-[16/8] overflow-hidden border border-line">
        <ProjectMedia project={project} priority />
      </div>
      <dl className="mt-8 grid gap-6 border-y border-line py-6 sm:grid-cols-3">
        <div>
          <dt className="text-xs text-faint">{labels.industry}</dt>
          <dd className="mt-1">{copy?.industry ?? project.industry}</dd>
        </div>
        <div>
          <dt className="text-xs text-faint">{labels.category}</dt>
          <dd className="mt-1">{category}</dd>
        </div>
        <div>
          <dt className="text-xs text-faint">{labels.reference}</dt>
          <dd className="mt-1">
            {project.publicUrl ? (
              <a href={project.publicUrl} className="underline underline-offset-4" rel="noreferrer" target="_blank">
                {project.publicUrlLabel}
              </a>
            ) : (
              labels.notLinked
            )}
          </dd>
        </div>
      </dl>
      <div className="mt-12 grid gap-10 lg:grid-cols-2">
        <Record title={labels.challenge} body={challenge} />
        <Record title={labels.solution} body={solution} />
        <Record title={labels.services} body={delivered} />
        <Record title={labels.technologies} body={technologies} />
      </div>
      {project.gallery.length > 0 ? (
        <section className="mt-12">
          <h2 className="text-2xl tracking-tight">{labels.gallery}</h2>
          <ul className="mt-5 grid gap-4 md:grid-cols-3">
            {project.gallery.map((image) => (
              <li key={image.src} className="relative aspect-[4/3] overflow-hidden border border-line">
                <ProjectMedia project={{ ...project, logo: undefined, image: image.src }} />
              </li>
            ))}
          </ul>
        </section>
      ) : null}
      <div className="mt-12">
        <Button href={`/${lang}/contact`}>{labels.discuss}</Button>
      </div>
    </Container>
  );
}

function Record({ title, body }: { title: string; body: string }) {
  return (
    <section>
      <h2 className="text-sm tracking-[0.14em] text-faint uppercase">{title}</h2>
      <p className="mt-3 text-sm leading-7">{body}</p>
    </section>
  );
}
