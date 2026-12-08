import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { expertise } from "@/lib/data/home";

export function Expertise() {
  return (
    <section className="border-b border-line">
      <Container className="py-20 md:py-28">
        <Reveal>
          <p className="text-sm text-accent">{expertise.eyebrow}</p>
          <div className="mt-4 grid gap-8 lg:grid-cols-12">
            <h2 className="text-4xl leading-[1.05] font-medium tracking-[-0.04em] lg:col-span-6 lg:text-5xl">
              {expertise.title}
            </h2>
            <p className="text-lg leading-relaxed text-muted lg:col-span-5 lg:col-start-8">{expertise.text}</p>
          </div>
        </Reveal>
        <ol className="mt-14 grid gap-px overflow-hidden rounded-3xl border border-line bg-line md:grid-cols-3">
          {expertise.points.map((point, index) => (
            <li key={point.title} className="bg-paper p-7 md:p-8">
              <p className="font-mono text-xs text-faint">0{index + 1}</p>
              <h3 className="mt-6 text-2xl tracking-tight">{point.title}</h3>
              <p className="mt-3 text-sm leading-6 text-muted">{point.text}</p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
