import { Container } from "@/components/ui/container";
import { FaqList } from "@/components/sections/faq-list";
import { faq } from "@/lib/data/faq";

export function Faq() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };

  return (
    <section className="border-b border-line">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <Container className="grid gap-10 py-20 md:grid-cols-12 md:py-28">
        <div className="md:col-span-4">
          <p className="text-sm text-accent">Questions</p>
          <h2 className="mt-4 text-4xl leading-[1.05] font-medium tracking-[-0.04em]">
            Before you write to us.
          </h2>
        </div>
        <div className="md:col-span-7 md:col-start-6">
          <FaqList items={faq} />
        </div>
      </Container>
    </section>
  );
}
