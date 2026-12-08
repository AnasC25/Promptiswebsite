import Link from "next/link";
import { Logo } from "@/components/layout/logo";
import { Container } from "@/components/ui/container";
import { locales } from "@/lib/i18n/config";

export default function NotFound() {
  return (
    <Container className="py-28">
      <Logo href="/fr" />
      <p className="mt-10 text-sm text-accent">404</p>
      <h1 className="mt-4 max-w-xl text-5xl tracking-tight">Cette page n’est pas sur le site.</h1>
      <p className="mt-4 max-w-md text-muted">L’adresse a peut-être changé.</p>
      <ul className="mt-8 flex gap-4 text-sm">
        {locales.map((code) => (
          <li key={code}>
            <Link href={`/${code}`} className="underline underline-offset-4">
              {code.toUpperCase()}
            </Link>
          </li>
        ))}
      </ul>
    </Container>
  );
}
