import { ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { ButtonLink } from "@/components/ui/button-link";

// Kuratierte Highlights für die Startseite (Auszug der vollen Speisekarte).
const highlights = [
  {
    category: "Vorspeisen",
    items: [
      { name: "Französische Austern", desc: "Frisch geöffnet, Zitrone & Schalotten-Vinaigrette" },
      { name: "Fischsuppe", desc: "Aromatisch eingekocht, mit feinen Fischeinlagen" },
      { name: "Garnelen", desc: "In Knoblauch-Olivenöl gebraten" },
    ],
  },
  {
    category: "Hauptgerichte",
    items: [
      { name: "Dorade", desc: "Im Ganzen gegrillt, mit Kräutern", signature: true },
      { name: "Lachsfilet", desc: "Auf der Haut gebraten, mit feiner Sauce" },
      { name: "Wolfsbarsch", desc: "Edel und aromatisch zubereitet" },
    ],
  },
  {
    category: "Sushi",
    items: [
      { name: "Spezial-Rollen", desc: "Kreative Inside-Out-Kreationen des Hauses" },
      { name: "Nigiri", desc: "Reisbällchen mit frischem Fisch" },
      { name: "Sushi-Platten", desc: "Gemischte Auswahl zum Teilen" },
    ],
  },
  {
    category: "Spezialitäten",
    items: [
      { name: "Gemischte Fischplatte", desc: "Auswahl unserer besten Fischgerichte" },
      { name: "Garnelen-Gemüse-Pfanne", desc: "Mit frischem Marktgemüse" },
      { name: "Tagesmenü", desc: "Wechselnde Empfehlung des Hauses" },
    ],
  },
];

export function MenuPreview() {
  return (
    <section className="bg-pearl py-24 lg:py-32">
      <div className="container-x">
        <SectionHeading
          eyebrow="Aus unserer Küche"
          title="Eine Auswahl, die Lust auf mehr macht"
          intro="Wenige Highlights aus unserer Karte – frisch zubereitet, ehrlich serviert. Die vollständige Auswahl entdecken Sie in der Speisekarte."
        />

        <Reveal className="mx-auto mt-16 max-w-5xl">
          <div className="relative rounded-3xl border border-navy/10 bg-white px-6 py-12 shadow-[0_24px_60px_-30px_rgba(10,31,47,0.35)] sm:px-12 lg:px-16">
            {/* feine Eckakzente in Gold */}
            <span className="pointer-events-none absolute left-6 top-6 h-6 w-6 border-l border-t border-gold/50" />
            <span className="pointer-events-none absolute right-6 top-6 h-6 w-6 border-r border-t border-gold/50" />
            <span className="pointer-events-none absolute bottom-6 left-6 h-6 w-6 border-b border-l border-gold/50" />
            <span className="pointer-events-none absolute bottom-6 right-6 h-6 w-6 border-b border-r border-gold/50" />

            <div className="grid gap-x-16 gap-y-12 md:grid-cols-2">
              {highlights.map((group) => (
                <div key={group.category}>
                  <div className="mb-6 flex items-center gap-4">
                    <h3 className="font-[family-name:var(--font-display)] text-2xl font-semibold text-navy">
                      {group.category}
                    </h3>
                    <span className="h-px flex-1 bg-gradient-to-r from-gold/60 to-transparent" />
                  </div>
                  <ul className="space-y-5">
                    {group.items.map((item) => (
                      <li key={item.name}>
                        <div className="flex items-baseline gap-3">
                          <span className="font-[family-name:var(--font-display)] text-lg font-medium text-navy">
                            {item.name}
                          </span>
                          {"signature" in item && item.signature && (
                            <span className="rounded-full bg-gold/15 px-2.5 py-0.5 text-[0.65rem] font-medium uppercase tracking-wider text-teal">
                              Empfehlung
                            </span>
                          )}
                        </div>
                        <p className="mt-1 text-sm leading-relaxed text-slate-soft">
                          {item.desc}
                        </p>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.1} className="mt-12 flex justify-center">
          <ButtonLink href="/speisekarte">
            Komplette Speisekarte ansehen
            <ArrowRight className="h-4 w-4" />
          </ButtonLink>
        </Reveal>
      </div>
    </section>
  );
}
