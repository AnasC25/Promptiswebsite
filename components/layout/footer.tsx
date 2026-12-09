import Link from "next/link";
import { Logo } from "@/components/layout/logo";
import { Container } from "@/components/ui/container";
import { services } from "@/lib/data/services";
import { formatAddress, site } from "@/lib/data/site";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/types";

export function Footer({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const home = `/${lang}`;
  const items = [
    { href: home, label: dict.nav.home },
    { href: `${home}/services`, label: dict.nav.services },
    { href: `${home}/solutions`, label: dict.nav.solutions },
    { href: `${home}/about`, label: dict.nav.about },
    { href: `${home}/contact`, label: dict.nav.contact },
  ];

  return (
    <footer className="border-t-4 border-accent bg-white">
      <Container className="grid gap-12 py-16 md:grid-cols-12">
        <div className="md:col-span-4">
          <Logo href={home} />
          <p className="mt-5 max-w-xs text-sm leading-6 text-muted">{dict.footer.blurb}</p>
        </div>
        <div className="md:col-span-2">
          <p className="text-xs tracking-[0.16em] text-faint uppercase">{dict.footer.navigate}</p>
          <ul className="mt-4 space-y-2">
            {items.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-sm hover:text-accent">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="md:col-span-3">
          <p className="text-xs tracking-[0.16em] text-faint uppercase">{dict.footer.services}</p>
          <ul className="mt-4 space-y-2">
            {services.map((service) => (
              <li key={service.slug}>
                <Link href={`${home}/services/${service.slug}`} className="text-sm hover:text-accent">
                  {dict.services[service.slug]?.title ?? service.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="md:col-span-3">
          <p className="text-xs tracking-[0.16em] text-faint uppercase">{dict.footer.contact}</p>
          <ul className="mt-4 space-y-2 text-sm">
            <li>
              <a className="hover:text-accent" href={`mailto:${site.email}`}>
                {site.email}
              </a>
            </li>
            <li>
              <a className="hover:text-accent" href={site.phoneHref}>
                {site.phoneDisplay}
              </a>
            </li>
            <li className="leading-6 text-muted">{formatAddress()}</li>
          </ul>
        </div>
      </Container>
      <Container className="border-t border-line py-5 text-xs text-faint">© 2026 Promptis</Container>
    </footer>
  );
}
