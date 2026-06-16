import { Clock, MapPin, Phone } from "lucide-react";
import { openingHours, site } from "@/lib/site";
import { ButtonLink } from "@/components/ui/button-link";
import { Reveal } from "@/components/ui/reveal";

export function ContactCta() {
  return (
    <section className="bg-navy py-24 lg:py-32">
      <div className="container-x">
        <div className="grid items-center gap-14 lg:grid-cols-2">
          <Reveal>
            <p className="eyebrow text-gold">Kontakt & Reservierung</p>
            <h2 className="mt-4 text-4xl text-pearl sm:text-5xl">
              Reservieren Sie Ihren Tisch
            </h2>
            <p className="mt-5 max-w-md text-lg leading-relaxed text-pearl/75">
              Ob ruhiges Abendessen oder gemeinsamer Anlass – wir freuen uns auf
              Ihren Besuch. Reservieren Sie bequem telefonisch oder online.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/kontakt#reservierung" variant="gold">
                Online reservieren
              </ButtonLink>
              <a
                href={`tel:${site.contact.phoneHref}`}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-pearl/30 px-7 py-3.5 text-sm font-medium text-pearl transition-colors duration-200 hover:border-pearl hover:bg-pearl hover:text-navy"
              >
                <Phone className="h-4 w-4" /> {site.contact.phone}
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="rounded-2xl border border-pearl/12 bg-navy-700/60 p-8 sm:p-10">
            <ul className="space-y-7">
              <li className="flex gap-4">
                <MapPin className="mt-1 h-5 w-5 shrink-0 text-gold" strokeWidth={1.6} />
                <div>
                  <p className="text-sm font-medium uppercase tracking-wider text-pearl/55">
                    Adresse
                  </p>
                  <p className="mt-1 text-pearl">
                    {site.address.street}, {site.address.postalCode}{" "}
                    {site.address.city}
                  </p>
                </div>
              </li>
              <li className="flex gap-4">
                <Clock className="mt-1 h-5 w-5 shrink-0 text-gold" strokeWidth={1.6} />
                <div className="w-full">
                  <p className="text-sm font-medium uppercase tracking-wider text-pearl/55">
                    Öffnungszeiten
                  </p>
                  <ul className="mt-2 space-y-1.5">
                    {openingHours.map((o) => (
                      <li
                        key={o.day}
                        className="flex justify-between gap-4 text-sm"
                      >
                        <span className="text-pearl/70">{o.day}</span>
                        <span className={o.closed ? "text-pearl/40" : "text-pearl"}>
                          {o.hours}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
