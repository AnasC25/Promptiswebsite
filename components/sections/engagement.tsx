import { Container } from "@/components/ui/container";
import { engagement } from "@/lib/data/home";
import { cn } from "@/lib/utils";

export function Engagement() {
  return (
    <section className="border-b border-line">
      <Container className="py-20 md:py-28">
        <div className="max-w-2xl">
          <p className="text-sm text-accent">{engagement.eyebrow}</p>
          <h2 className="mt-4 text-4xl leading-[1.05] font-medium tracking-[-0.04em] md:text-5xl">
            {engagement.title}
          </h2>
          <p className="mt-4 text-muted">{engagement.text}</p>
        </div>
        <div className="mt-12 grid gap-4 lg:grid-cols-3">
          {engagement.models.map((model) => (
            <article
              key={model.title}
              className={cn(
                "flex flex-col rounded-[28px] border p-7 md:p-8",
                model.emphasized ? "border-navy bg-navy text-paper lg:-translate-y-3" : "border-line bg-paper",
              )}
            >
              <h3 className="text-2xl leading-tight tracking-tight">{model.title}</h3>
              <p className={cn("mt-4 text-sm leading-6", model.emphasized ? "text-paper/75" : "text-muted")}>
                {model.text}
              </p>
              <p className={cn("mt-8 text-sm", model.emphasized ? "text-paper" : "text-foreground")}>{model.fit}</p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
