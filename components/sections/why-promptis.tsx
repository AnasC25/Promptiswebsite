import { Container } from "@/components/ui/container";
import { whyPromptis } from "@/lib/data/home";

export function WhyPromptis() {
  return (
    <section className="border-b border-line bg-paper">
      <Container className="grid gap-12 py-20 md:py-28 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p className="text-sm text-accent">{whyPromptis.eyebrow}</p>
          <h2 className="mt-4 text-4xl leading-[1.05] font-medium tracking-[-0.04em]">
            {whyPromptis.title}
          </h2>
        </div>
        <ul className="lg:col-span-7 lg:col-start-6">
          {whyPromptis.points.map((point) => (
            <li key={point.title} className="border-t border-line py-5 last:border-b">
              <h3 className="text-lg tracking-tight">{point.title}</h3>
              <p className="mt-1.5 max-w-lg text-sm leading-6 text-muted">{point.text}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
