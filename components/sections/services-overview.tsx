import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { services } from "@/lib/data/services";

export function ServicesOverview() {
  return (
    <section className="border-b border-line">
      <Container className="py-20 md:py-28">
        <div className="grid gap-6 md:grid-cols-12 md:items-end">
          <h2 className="text-4xl leading-[1.05] font-medium tracking-[-0.04em] md:col-span-6 md:text-5xl">
            What we take on.
          </h2>
          <p className="text-muted md:col-span-4 md:col-start-9">
            Nine practices, one standard. Open any of them for the outcomes, the typical work, and the tools we actually use.
          </p>
        </div>
        <ul className="mt-12 border-t border-line">
          {services.map((service, index) => (
            <li key={service.slug}>
              <Link
                href={`/services/${service.slug}`}
                className="group grid gap-3 border-b border-line py-6 transition-colors hover:bg-paper md:grid-cols-12 md:items-baseline md:gap-6 md:px-3"
              >
                <span className="font-mono text-xs text-faint md:col-span-1">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="text-2xl tracking-tight md:col-span-4">{service.title}</span>
                <span className="text-sm leading-6 text-muted md:col-span-6">{service.summary}</span>
                <ArrowUpRight
                  className="hidden h-5 w-5 text-faint transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground md:col-span-1 md:justify-self-end md:block"
                  aria-hidden="true"
                />
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
