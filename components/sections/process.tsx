import { Container } from "@/components/ui/container";
import { process } from "@/lib/data/home";

export function Process() {
  return (
    <section className="border-b border-line">
      <Container className="py-20 md:py-28">
        <p className="text-sm text-accent">{process.eyebrow}</p>
        <h2 className="mt-4 max-w-lg text-4xl leading-[1.05] font-medium tracking-[-0.04em] md:text-5xl">
          {process.title}
        </h2>
        <ol className="mt-14 grid gap-10 md:grid-cols-4">
          {process.steps.map((step, index) => (
            <li key={step.title} className="relative">
              <p className="font-mono text-sm text-accent">0{index + 1}</p>
              <h3 className="mt-4 text-2xl tracking-tight">{step.title}</h3>
              <p className="mt-3 text-sm leading-6 text-muted">{step.text}</p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
