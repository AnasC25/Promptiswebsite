"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { Logo } from "@/components/layout/logo";
import { Container } from "@/components/ui/container";
import { locales, localizedPath, type Locale } from "@/lib/i18n/config";
import { cn } from "@/lib/utils";

type Item = { href: string; label: string };

export function Header({ lang, items }: { lang: Locale; items: Item[] }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const home = `/${lang}`;

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-40 border-b border-transparent bg-white/80 backdrop-blur-md">
      <Container className="flex h-[4.25rem] items-center justify-between gap-8">
        <Logo href={home} />
        <nav className="hidden items-center gap-6 lg:flex" aria-label="Primary">
          {items.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "text-sm transition-colors",
                isActive(pathname, item.href, home) ? "text-foreground" : "text-faint hover:text-foreground",
              )}
              aria-current={isActive(pathname, item.href, home) ? "page" : undefined}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-4">
          <LanguageSwitch lang={lang} pathname={pathname} />
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-navigation"
            onClick={() => setOpen((value) => !value)}
          >
            <span className="sr-only">{open ? "Close" : "Menu"}</span>
            {open ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </Container>
      {open ? (
        <nav id="mobile-navigation" className="border-t border-line bg-white lg:hidden" aria-label="Mobile">
          <Container className="flex flex-col py-2">
            {items.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="border-b border-line py-4 text-lg"
                aria-current={isActive(pathname, item.href, home) ? "page" : undefined}
              >
                {item.label}
              </Link>
            ))}
          </Container>
        </nav>
      ) : null}
    </header>
  );
}

function LanguageSwitch({ lang, pathname }: { lang: Locale; pathname: string }) {
  return (
    <div className="flex items-center gap-2 text-xs tracking-[0.12em]">
      {locales.map((code, index) => (
        <span key={code} className="flex items-center gap-2">
          {index > 0 ? <span className="text-line" aria-hidden="true">|</span> : null}
          <Link
            href={localizedPath(pathname, code)}
            hrefLang={code}
            lang={code}
            className={cn(code === lang ? "text-foreground" : "text-faint hover:text-foreground")}
            aria-current={code === lang ? "true" : undefined}
          >
            {code.toUpperCase()}
          </Link>
        </span>
      ))}
    </div>
  );
}

function isActive(pathname: string, href: string, home: string) {
  if (href === home) return pathname === home || pathname === `${home}/`;
  return pathname === href || pathname.startsWith(`${href}/`);
}
