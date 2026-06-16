import type { Metadata } from "next";
import Image from "next/image";
import { Check, Clock, Snowflake, Sparkles } from "lucide-react";
import { site, theke } from "@/lib/site";
import { PageHeader } from "@/components/ui/page-header";
import { Reveal } from "@/components/ui/reveal";
import { ButtonLink } from "@/components/ui/button-link";

export const metadata: Metadata = {
  title: "Frische-Fisch-Theke · Tagesfrischer Fisch",
  description:
    "Unsere Frische-Fisch-Theke in Bergisch Gladbach: tagesfrischer Fisch und Meeresfrüchte in bester Qualität – auch zum Mitnehmen.",
  alternates: { canonical: "/fischtheke" },
};

const trust = [
  {
    icon: Clock,
    title: "Tagesfrisch",
    text: "Unsere Ware wird laufend frisch angeliefert und sorgfältig geprüft.",
  },
  {
    icon: Snowflake,
    title: "Lückenlos gekühlt",
    text: "Durchgehende Frischekette – vom Fang bis in unsere Theke.",
  },
  {
    icon: Sparkles,
    title: "Beste Qualität",
    text: "Wir wählen aus, was wir auch selbst auf den Teller bringen würden.",
  },
];

export default function FischthekePage() {
  return (
    <>
      <PageHeader
        eyebrow="Frische-Fisch-Theke"
        title="Frische, die man sieht"
        intro="Was bei uns auf den Teller kommt, finden Sie auch an der Theke: tagesfrischen Fisch und Meeresfrüchte in bester Qualität – ideal für zu Hause."
      />

      {/* Bild + Vertrauen */}
      <section className="bg-pearl py-16 lg:py-24">
        <div className="container-x grid items-center gap-12 lg:grid-cols-2">
          <Reveal className="relative aspect-[4/3] overflow-hidden rounded-2xl">
            {/* TODO: Platzhalter durch echtes Foto der Theke ersetzen */}
            <Image
              src="/images/fischtheke/theke.jpg"
              alt="Frische-Fisch-Theke im Gladbacher Fischhaus"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </Reveal>

          <div>
            <Reveal>
              <p className="eyebrow mb-4">Unser Versprechen</p>
              <h2 className="text-3xl sm:text-4xl">
                Qualität, der Sie vertrauen können
              </h2>
              <p className="mt-5 leading-relaxed text-slate-soft">
                Frischer Fisch braucht keine Effekte – nur Sorgfalt. Unsere
                Theke führen wir mit demselben Anspruch wie unsere Küche: kurze
                Wege, konsequente Frische und ehrliche Beratung.
              </p>
            </Reveal>

            <div className="mt-10 space-y-6">
              {trust.map((t, i) => (
                <Reveal key={t.title} delay={i * 0.08} className="flex gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-teal/8 text-teal">
                    <t.icon className="h-5 w-5" strokeWidth={1.6} />
                  </span>
                  <div>
                    <h3 className="text-xl">{t.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-slate-soft">
                      {t.text}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Auswahl */}
      <section className="bg-navy py-16 lg:py-24">
        <div className="container-x">
          <Reveal className="max-w-2xl">
            <p className="eyebrow mb-4 text-gold">Heute in der Theke</p>
            <h2 className="text-3xl text-pearl sm:text-4xl">Unsere Auswahl</h2>
            <p className="mt-4 leading-relaxed text-pearl/70">
              Eine Auswahl unseres regelmäßigen Sortiments. Das tagesaktuelle
              Angebot variiert je nach Markt und Saison.
            </p>
          </Reveal>

          <div className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {theke.map((item, i) => (
              <Reveal
                key={item}
                delay={Math.min(i * 0.05, 0.3)}
                className="flex items-center gap-3 rounded-xl border border-pearl/12 bg-navy-700/50 px-5 py-4"
              >
                <Check className="h-4 w-4 shrink-0 text-gold" />
                <span className="text-pearl">{item}</span>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-14 flex flex-col items-start gap-4 rounded-2xl border border-pearl/12 bg-navy-700/40 p-8 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h3 className="text-2xl text-pearl">Vorbestellung & Mitnahme</h3>
              <p className="mt-2 max-w-md text-pearl/70">
                Reservieren Sie Ihren Wunschfisch vorab telefonisch – wir legen
                ihn für Sie zurück.
              </p>
            </div>
            <ButtonLink href={`tel:${site.contact.phoneHref}`} variant="gold">
              {site.contact.phone}
            </ButtonLink>
          </Reveal>
        </div>
      </section>
    </>
  );
}
