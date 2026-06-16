import Image from "next/image";
import Link from "next/link";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { nav, openingHours, site } from "@/lib/site";

// Marken-Icons sind in aktuellen lucide-react-Versionen entfernt → Inline-SVG
function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function TikTokIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M16.5 3c.3 2.1 1.5 3.4 3.5 3.6v2.4c-1.2.1-2.4-.2-3.5-.8v5.9c0 3-2.1 5.4-5.1 5.4S6.5 17 6.8 14.4c.2-2.2 1.9-3.9 4.1-4v2.5c-.4.1-.8.3-1.1.6-1 .9-.8 2.6.4 3.1 1.2.5 2.6-.3 2.6-1.8V3h3.7z" />
    </svg>
  );
}

export function Footer() {
  return (
    <footer className="bg-navy text-pearl/80">
      <div className="container-x py-16 lg:py-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.1fr]">
          {/* Marke */}
          <div>
            <Image
              src="/images/brand/logo-pearl.png"
              alt={site.name}
              width={200}
              height={78}
              className="h-auto w-[190px]"
            />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-pearl/65">
              Frische Fischküche, feines Sushi und eine eigene Frischetheke –
              im Herzen von Bergisch Gladbach.
            </p>
            <div className="mt-6 flex gap-3">
              <a
                href={site.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-pearl/15 transition-colors hover:border-gold hover:text-gold"
              >
                <InstagramIcon className="h-4.5 w-4.5" />
              </a>
              <a
                href={site.social.tiktok}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="TikTok"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-pearl/15 transition-colors hover:border-gold hover:text-gold"
              >
                <TikTokIcon className="h-4.5 w-4.5" />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-pearl">
              Entdecken
            </h3>
            <ul className="mt-5 space-y-3 text-sm">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-pearl/65 transition-colors hover:text-gold"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Kontakt */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-pearl">
              Kontakt
            </h3>
            <ul className="mt-5 space-y-4 text-sm">
              <li className="flex gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" strokeWidth={1.75} />
                <span className="text-pearl/65">
                  {site.address.street}
                  <br />
                  {site.address.postalCode} {site.address.city}
                </span>
              </li>
              <li>
                <a
                  href={`tel:${site.contact.phoneHref}`}
                  className="flex gap-3 text-pearl/65 transition-colors hover:text-gold"
                >
                  <Phone className="h-4 w-4 shrink-0 text-gold" strokeWidth={1.75} />
                  {site.contact.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${site.contact.email}`}
                  className="flex gap-3 text-pearl/65 transition-colors hover:text-gold"
                >
                  <Mail className="h-4 w-4 shrink-0 text-gold" strokeWidth={1.75} />
                  {site.contact.email}
                </a>
              </li>
            </ul>
          </div>

          {/* Öffnungszeiten */}
          <div>
            <h3 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-pearl">
              <Clock className="h-4 w-4 text-gold" strokeWidth={1.75} /> Öffnungszeiten
            </h3>
            <ul className="mt-5 space-y-2.5 text-sm">
              {openingHours.map((o) => (
                <li key={o.day} className="flex justify-between gap-4">
                  <span className="text-pearl/65">{o.short}</span>
                  <span className={o.closed ? "text-pearl/40" : "text-pearl"}>
                    {o.hours}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-pearl/10 pt-6 text-xs text-pearl/45 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {site.legalName}. Alle Rechte vorbehalten.
          </p>
          <div className="flex gap-6">
            <Link href="/impressum" className="transition-colors hover:text-pearl">
              Impressum
            </Link>
            <Link href="/datenschutz" className="transition-colors hover:text-pearl">
              Datenschutz
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
