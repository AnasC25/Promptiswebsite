import Image from "next/image";
import { Container } from "@/components/ui/container";
import { clients } from "@/lib/data/clients";

export function ClientLogos() {
  return (
    <section className="border-b border-line bg-[#f7fbff]" aria-label="Clients">
      <Container className="py-10">
        <ul className="grid grid-cols-2 items-center gap-x-8 gap-y-8 sm:grid-cols-4 lg:grid-cols-8">
          {clients.map((client) => (
            <li
              key={client.name}
              className={
                client.plate === "dark"
                  ? "flex h-12 items-center justify-center rounded-xl bg-navy px-3"
                  : "flex h-12 items-center justify-center"
              }
            >
              <Image
                src={client.src}
                alt={client.name}
                width={270}
                height={100}
                className={
                  client.plate === "ink"
                    ? "max-h-10 w-auto max-w-full object-contain brightness-0"
                    : "max-h-10 w-auto max-w-full object-contain"
                }
              />
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
