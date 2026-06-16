"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, Phone, X } from "lucide-react";
import { nav, site } from "@/lib/site";
import { cn } from "@/lib/utils";
import { ButtonLink } from "@/components/ui/button-link";

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  // Dunkler Header (über Hero) vs. heller Header (gescrollt)
  const dark = !scrolled && !open;

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        scrolled || open
          ? "bg-pearl/90 backdrop-blur-md shadow-[0_1px_0_rgba(10,31,47,0.08)]"
          : "bg-gradient-to-b from-navy/40 to-transparent",
      )}
    >
      <nav className="container-x flex h-24 items-center justify-between">
        {/* Logo als Markenanker – mit großzügigem Weißraum */}
        <Link
          href="/"
          aria-label={`${site.name} – Startseite`}
          className="relative block h-11 w-[150px] shrink-0 sm:h-12 sm:w-[170px]"
        >
          <Image
            src="/images/brand/logo-pearl.png"
            alt={site.name}
            fill
            priority
            sizes="170px"
            className={cn(
              "object-contain object-left transition-opacity duration-500",
              dark ? "opacity-100" : "opacity-0",
            )}
          />
          <Image
            src="/images/brand/logo-navy.png"
            alt={site.name}
            fill
            priority
            sizes="170px"
            className={cn(
              "object-contain object-left transition-opacity duration-500",
              dark ? "opacity-0" : "opacity-100",
            )}
          />
        </Link>

        {/* Desktop-Navigation */}
        <ul className="hidden items-center gap-9 lg:flex">
          {nav.map((item) => {
            const active =
              item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={cn(
                    "relative py-1 text-sm font-medium tracking-wide transition-colors duration-300",
                    dark
                      ? active
                        ? "text-pearl"
                        : "text-pearl/75 hover:text-pearl"
                      : active
                        ? "text-navy"
                        : "text-slate-soft hover:text-navy",
                  )}
                >
                  {item.label}
                  <span
                    className={cn(
                      "absolute -bottom-1 left-0 h-px bg-gold transition-all duration-300",
                      active ? "w-full" : "w-0",
                    )}
                  />
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="hidden items-center gap-5 lg:flex">
          <a
            href={`tel:${site.contact.phoneHref}`}
            className={cn(
              "flex items-center gap-2 text-sm font-medium transition-colors duration-300",
              dark ? "text-pearl hover:text-gold" : "text-navy hover:text-teal",
            )}
          >
            <Phone className="h-4 w-4" strokeWidth={1.75} />
            {site.contact.phone}
          </a>
          <ButtonLink href="/kontakt#reservierung" variant="gold">
            Reservieren
          </ButtonLink>
        </div>

        {/* Mobile-Toggle */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label={open ? "Menü schließen" : "Menü öffnen"}
          className={cn(
            "flex h-11 w-11 cursor-pointer items-center justify-center rounded-full transition-colors lg:hidden",
            dark ? "text-pearl hover:bg-pearl/10" : "text-navy hover:bg-navy/5",
          )}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      {/* Mobiles Overlay-Menü */}
      <div
        className={cn(
          "fixed inset-0 top-24 z-40 origin-top bg-pearl px-6 pb-10 pt-6 transition-all duration-300 lg:hidden",
          open
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none -translate-y-2 opacity-0",
        )}
      >
        <ul className="flex flex-col divide-y divide-navy/10">
          {nav.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="block py-4 font-[family-name:var(--font-display)] text-2xl text-navy"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
        <div className="mt-8 flex flex-col gap-3">
          <ButtonLink href="/kontakt#reservierung" variant="gold" className="w-full">
            Tisch reservieren
          </ButtonLink>
          <a
            href={`tel:${site.contact.phoneHref}`}
            className="flex items-center justify-center gap-2 py-2 text-sm font-medium text-navy"
          >
            <Phone className="h-4 w-4" /> {site.contact.phone}
          </a>
        </div>
      </div>
    </header>
  );
}
