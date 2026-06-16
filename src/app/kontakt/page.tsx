import type { Metadata } from "next";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { openingHours, site } from "@/lib/site";
import { PageHeader } from "@/components/ui/page-header";
import { Reveal } from "@/components/ui/reveal";
import { ReservationForm } from "@/components/sections/reservation-form";

export const metadata: Metadata = {
  title: "Kontakt & Reservierung",
  description:
    "Kontakt zum Gladbacher Fischhaus: Adresse, Telefon, Öffnungszeiten und Tischreservierung in Bergisch Gladbach.",
  alternates: { canonical: "/kontakt" },
};

export default function KontaktPage() {
  return (
    <>
      <PageHeader
        eyebrow="Kontakt & Reservierung"
        title="Wir freuen uns auf Sie"
        intro="Reservieren Sie Ihren Tisch oder schreiben Sie uns. Sie finden uns zentral in Bergisch Gladbach, Am Alten Pastorat."
      />

      <section className="bg-pearl py-16 lg:py-24">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.15fr]">
          {/* Infos */}
          <div>
            <Reveal>
              <h2 className="text-3xl sm:text-4xl">So erreichen Sie uns</h2>
              <p className="mt-4 leading-relaxed text-slate-soft">
                Für Reservierungen und Vorbestellungen erreichen Sie uns am
                schnellsten telefonisch.
              </p>
            </Reveal>

            <div className="mt-9 space-y-6">
              <Reveal className="flex gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-teal/8 text-teal">
                  <MapPin className="h-5 w-5" strokeWidth={1.6} />
                </span>
                <div>
                  <p className="text-sm font-medium uppercase tracking-wider text-slate-soft">
                    Adresse
                  </p>
                  <p className="mt-1 text-navy">
                    {site.address.street}
                    <br />
                    {site.address.postalCode} {site.address.city}
                  </p>
                </div>
              </Reveal>

              <Reveal delay={0.06} className="flex gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-teal/8 text-teal">
                  <Phone className="h-5 w-5" strokeWidth={1.6} />
                </span>
                <div>
                  <p className="text-sm font-medium uppercase tracking-wider text-slate-soft">
                    Telefon
                  </p>
                  <a
                    href={`tel:${site.contact.phoneHref}`}
                    className="mt-1 block text-navy transition-colors hover:text-teal"
                  >
                    {site.contact.phone}
                  </a>
                </div>
              </Reveal>

              <Reveal delay={0.12} className="flex gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-teal/8 text-teal">
                  <Mail className="h-5 w-5" strokeWidth={1.6} />
                </span>
                <div>
                  <p className="text-sm font-medium uppercase tracking-wider text-slate-soft">
                    E-Mail
                  </p>
                  <a
                    href={`mailto:${site.contact.email}`}
                    className="mt-1 block text-navy transition-colors hover:text-teal"
                  >
                    {site.contact.email}
                  </a>
                </div>
              </Reveal>

              <Reveal delay={0.18} className="flex gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-teal/8 text-teal">
                  <Clock className="h-5 w-5" strokeWidth={1.6} />
                </span>
                <div className="w-full max-w-xs">
                  <p className="text-sm font-medium uppercase tracking-wider text-slate-soft">
                    Öffnungszeiten
                  </p>
                  <ul className="mt-2 space-y-1.5">
                    {openingHours.map((o) => (
                      <li key={o.day} className="flex justify-between gap-4 text-sm">
                        <span className="text-slate-soft">{o.day}</span>
                        <span className={o.closed ? "text-slate-soft/60" : "font-medium text-navy"}>
                          {o.hours}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            </div>
          </div>

          {/* Reservierungsformular */}
          <div id="reservierung" className="scroll-mt-28">
            <Reveal>
              <p className="eyebrow mb-4">Tisch reservieren</p>
              <h2 className="mb-7 text-3xl sm:text-4xl">Ihre Anfrage</h2>
            </Reveal>
            <Reveal delay={0.08}>
              <ReservationForm />
            </Reveal>
          </div>
        </div>
      </section>

      {/* Karte */}
      <section aria-label="Standort auf der Karte" className="h-[420px] w-full">
        <iframe
          title={`Standort ${site.name}`}
          src={site.maps.embed}
          width="100%"
          height="100%"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="block h-full w-full grayscale-[0.2]"
        />
      </section>
    </>
  );
}
