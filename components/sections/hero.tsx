import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { hero } from "@/lib/data/home";

const modules = [
  { label: "Product", detail: "Software & mobile" },
  { label: "Commerce", detail: "Web & stores" },
  { label: "Operations", detail: "ERP & automation" },
  { label: "Insight", detail: "Data & measurement" },
];

export function Hero() {
  return (
    <section className="overflow-hidden border-b border-line">
      <Container className="grid items-center gap-14 py-16 md:py-24 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:py-28">
        <div>
          <p className="text-sm text-accent">{hero.eyebrow}</p>
          <h1 className="mt-5 max-w-xl text-[clamp(2.7rem,6vw,5.15rem)] leading-[0.94] font-medium tracking-[-0.048em]">
            {hero.title}
          </h1>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-muted">{hero.text}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button href={hero.primary.href}>{hero.primary.label}</Button>
            <Button href={hero.secondary.href} variant="secondary">
              {hero.secondary.label}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>
        </div>
        <div className="relative" aria-hidden="true">
          <div className="absolute -top-10 -right-6 h-40 w-40 rounded-full bg-accent/15 blur-3xl" />
          <div className="relative rounded-[28px] border border-line bg-paper p-4 shadow-[0_30px_80px_-48px_rgba(16,20,31,0.7)] md:p-6">
            <div className="flex items-center justify-between border-b border-line pb-4">
              <p className="font-mono text-[11px] tracking-[0.18em] text-faint">SYSTEM MAP</p>
              <span className="h-2 w-2 rounded-full bg-accent" />
            </div>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {modules.map((module, index) => (
                <div
                  key={module.label}
                  className={index === 0 ? "drift rounded-2xl bg-navy p-4 text-paper sm:col-span-2" : "rounded-2xl border border-line bg-canvas p-4"}
                >
                  <p className={index === 0 ? "text-xs text-paper/55" : "text-xs text-faint"}>{module.detail}</p>
                  <p className="mt-2 text-lg tracking-tight">{module.label}</p>
                  <div className="mt-4 flex gap-1.5">
                    <span className={index === 0 ? "h-1.5 flex-1 rounded-full bg-white/80" : "h-1.5 w-10 rounded-full bg-accent"} />
                    <span className={index === 0 ? "h-1.5 w-8 rounded-full bg-white/30" : "h-1.5 w-6 rounded-full bg-line"} />
                    <span className={index === 0 ? "h-1.5 w-4 rounded-full bg-white/20" : "h-1.5 w-4 rounded-full bg-line"} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
