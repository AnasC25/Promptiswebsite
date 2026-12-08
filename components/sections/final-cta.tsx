import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { closingCta } from "@/lib/data/home";

export function FinalCta() {
  return (
    <section className="bg-navy text-paper">
      <Container className="flex flex-col items-start gap-8 py-20 md:flex-row md:items-end md:justify-between md:py-28">
        <div className="max-w-xl">
          <h2 className="text-4xl leading-[1.05] font-medium tracking-[-0.04em] md:text-5xl">
            {closingCta.title}
          </h2>
          <p className="mt-4 text-paper/70">{closingCta.text}</p>
        </div>
        <Button href={closingCta.href} variant="light">
          {closingCta.label}
        </Button>
      </Container>
    </section>
  );
}
