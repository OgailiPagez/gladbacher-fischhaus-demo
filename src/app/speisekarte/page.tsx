import type { Metadata } from "next";
import { Download } from "lucide-react";
import { menu, site } from "@/lib/site";
import { PageHeader } from "@/components/ui/page-header";
import { Reveal } from "@/components/ui/reveal";
import { ButtonLink } from "@/components/ui/button-link";

export const metadata: Metadata = {
  title: "Speisekarte · Fisch, Sushi & Spezialitäten",
  description:
    "Die Speisekarte des Gladbacher Fischhauses: Vorspeisen, frische Fischgerichte, Sushi-Spezialitäten und mehr in Bergisch Gladbach.",
  alternates: { canonical: "/speisekarte" },
};

export default function SpeisekartePage() {
  return (
    <>
      <PageHeader
        eyebrow="Speisekarte"
        title="Unsere Karte"
        intro="Frische Fischküche, von Hand gerolltes Sushi und ausgesuchte Spezialitäten. Unsere Karte wechselt saisonal – fragen Sie gern nach den Empfehlungen des Tages."
      />

      <section className="bg-pearl py-16 lg:py-24">
        <div className="container-x">
          {/* Kategorie-Sprungnavigation + PDF */}
          <div className="sticky top-20 z-30 -mx-6 mb-14 flex flex-wrap items-center justify-between gap-4 border-b border-navy/10 bg-pearl/90 px-6 py-4 backdrop-blur-md">
            <nav className="flex flex-wrap gap-x-6 gap-y-2">
              {menu.map((cat) => (
                <a
                  key={cat.id}
                  href={`#${cat.id}`}
                  className="text-sm font-medium text-slate-soft transition-colors hover:text-navy"
                >
                  {cat.title}
                </a>
              ))}
            </nav>
            {/* TODO: echte PDF unter /public/speisekarte.pdf hinterlegen */}
            <ButtonLink
              href="/speisekarte.pdf"
              variant="outline"
              className="px-5 py-2.5 text-xs"
            >
              <Download className="h-4 w-4" /> Als PDF
            </ButtonLink>
          </div>

          <div className="space-y-20">
            {menu.map((cat) => (
              <div key={cat.id} id={cat.id} className="scroll-mt-40">
                <Reveal>
                  <div className="mb-8 flex items-baseline gap-5">
                    <h2 className="text-3xl sm:text-4xl">{cat.title}</h2>
                    <span className="h-px flex-1 bg-navy/12" />
                  </div>
                  {cat.note && (
                    <p className="mb-8 max-w-xl text-sm italic text-slate-soft">
                      {cat.note}
                    </p>
                  )}
                </Reveal>

                <div className="grid gap-x-12 gap-y-7 lg:grid-cols-2">
                  {cat.items.map((item, i) => (
                    <Reveal
                      key={item.name}
                      delay={Math.min(i * 0.04, 0.2)}
                      className="flex items-baseline gap-3"
                    >
                      <div className="flex-1">
                        <div className="flex items-baseline gap-3">
                          <h3 className="font-[family-name:var(--font-display)] text-xl font-medium text-navy">
                            {item.name}
                          </h3>
                          <span className="h-px flex-1 translate-y-[-2px] border-b border-dotted border-navy/20" />
                          {item.price && (
                            <span className="font-medium text-teal">
                              {item.price}
                            </span>
                          )}
                        </div>
                        {item.desc && (
                          <p className="mt-1 text-sm leading-relaxed text-slate-soft">
                            {item.desc}
                          </p>
                        )}
                      </div>
                    </Reveal>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Preis-Hinweis (Preise lagen öffentlich nicht vor) */}
          <p className="mt-20 max-w-2xl text-sm text-slate-soft">
            Hinweis: Die aktuellen Preise erhalten Sie in unserer gedruckten
            Karte vor Ort. Für Allergene und Zusatzstoffe sprechen Sie uns gern
            an – telefonisch unter{" "}
            <a
              href={`tel:${site.contact.phoneHref}`}
              className="font-medium text-teal underline-offset-2 hover:underline"
            >
              {site.contact.phone}
            </a>
            .
          </p>
        </div>
      </section>
    </>
  );
}
