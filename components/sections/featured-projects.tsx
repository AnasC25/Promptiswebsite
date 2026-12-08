import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ProjectMedia } from "@/components/projects/project-media";
import { Container } from "@/components/ui/container";
import { getFeaturedProjects } from "@/lib/data/projects";

export function FeaturedProjects() {
  const featured = getFeaturedProjects();
  const [lead, ...rest] = featured;

  if (!lead) return null;

  return (
    <section className="border-b border-line">
      <Container className="py-20 md:py-28">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-sm text-accent">Selected references</p>
            <h2 className="mt-3 max-w-xl text-4xl leading-[1.05] font-medium tracking-[-0.04em] md:text-5xl">
              Work we can name.
            </h2>
          </div>
          <Link href="/projects" className="inline-flex items-center gap-2 text-sm font-medium">
            All projects
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
        <p className="mt-6 max-w-2xl text-sm leading-6 text-muted">
          These are client references. Case-study detail is published only when it can be stated accurately. Nothing here is a fabricated result.
        </p>
        <div className="mt-10 grid gap-5 lg:grid-cols-12">
          <Link
            href={`/projects/${lead.slug}`}
            className="group overflow-hidden rounded-[28px] border border-line bg-paper lg:col-span-7"
          >
            <div className="relative aspect-[16/11]">
              <ProjectMedia project={lead} priority />
            </div>
            <div className="flex items-end justify-between gap-4 p-6">
              <div>
                <p className="text-xs text-faint">{lead.industry}</p>
                <h3 className="mt-1 text-2xl tracking-tight">{lead.name}</h3>
              </div>
              <ArrowUpRight className="h-5 w-5 text-faint group-hover:text-foreground" aria-hidden="true" />
            </div>
          </Link>
          <div className="grid gap-5 lg:col-span-5">
            {rest.map((project) => (
              <Link
                key={project.slug}
                href={`/projects/${project.slug}`}
                className="group grid grid-cols-[118px_1fr] overflow-hidden rounded-[24px] border border-line bg-paper sm:grid-cols-[160px_1fr]"
              >
                <div className="relative min-h-28">
                  <ProjectMedia project={project} />
                </div>
                <div className="flex flex-col justify-center p-4 sm:p-5">
                  <p className="text-xs text-faint">{project.industry}</p>
                  <h3 className="mt-1 text-xl tracking-tight">{project.name}</h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
