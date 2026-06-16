import type { Metadata } from "next";
import Image from "next/image";
import { PageHeader } from "@/components/ui/page-header";
import { Reveal } from "@/components/ui/reveal";
import { ButtonLink } from "@/components/ui/button-link";

export const metadata: Metadata = {
  title: "Über uns · Unsere Geschichte",
  description:
    "Das Gladbacher Fischhaus in Bergisch Gladbach – frische Fischküche, Sushi und eine eigene Frischetheke, geführt mit Leidenschaft für gutes Produkt.",
  alternates: { canonical: "/ueber-uns" },
};

const values = [
  { num: "01", title: "Frische zuerst", text: "Gutes Essen beginnt beim Einkauf. Wir wählen sorgfältig aus und verarbeiten frisch." },
  { num: "02", title: "Handwerk", text: "Vom Filetieren bis zum Sushi-Rollen – wir setzen auf echtes Können statt Abkürzungen." },
  { num: "03", title: "Gastfreundschaft", text: "Bei uns soll man sich wohlfühlen. Persönlich, unaufdringlich, herzlich." },
];

export default function UeberUnsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Über uns"
        title="Aus Freude am guten Fisch"
        intro="Das Gladbacher Fischhaus ist mehr als ein Restaurant – es ist die Idee, frische Fischküche, feines Sushi und eine echte Frischetheke an einem Ort zu vereinen."
      />

      {/* Geschichte */}
      <section className="bg-pearl py-16 lg:py-24">
        <div className="container-x grid items-center gap-12 lg:grid-cols-2">
          <Reveal className="relative aspect-[4/5] overflow-hidden rounded-2xl lg:aspect-[3/4]">
            {/* TODO: Platzhalter durch authentisches Foto (Restaurant/Inhaber) ersetzen */}
            <Image
              src="/images/about/story.jpg"
              alt="Im Gladbacher Fischhaus"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </Reveal>

          <div className="max-w-xl">
            <Reveal>
              <p className="eyebrow mb-4">Unsere Geschichte</p>
              <h2 className="text-3xl sm:text-4xl">
                Ein Haus für Fischliebhaber
              </h2>
            </Reveal>
            <Reveal delay={0.08}>
              <div className="mt-6 space-y-5 leading-relaxed text-slate-soft">
                <p>
                  Im Herzen von Bergisch Gladbach, Am Alten Pastorat, haben wir
                  einen Ort geschaffen, an dem sich alles um eines dreht: guten,
                  frischen Fisch. Was als Leidenschaft begann, ist heute ein
                  fester Treffpunkt für alle, die Qualität zu schätzen wissen.
                </p>
                <p>
                  Bei uns kommt zusammen, was zusammengehört: eine Küche, die
                  klassische Fischgerichte ebenso beherrscht wie feines Sushi,
                  und eine Frischetheke, an der Sie denselben Fisch mit nach
                  Hause nehmen können, den wir auch servieren.
                </p>
                <p>
                  Wir glauben nicht an große Worte, sondern an gute Produkte,
                  ehrliche Zubereitung und Gastgeber, die mit dem Herzen dabei
                  sind. Genau das möchten wir bei jedem Besuch spürbar machen.
                </p>
              </div>
            </Reveal>
            <Reveal delay={0.16} className="mt-8">
              <ButtonLink href="/kontakt#reservierung">Besuchen Sie uns</ButtonLink>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Werte */}
      <section className="bg-navy py-16 lg:py-24">
        <div className="container-x">
          <Reveal className="max-w-2xl">
            <p className="eyebrow mb-4 text-gold">Wofür wir stehen</p>
            <h2 className="text-3xl text-pearl sm:text-4xl">Unsere Haltung</h2>
          </Reveal>
          <div className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-pearl/10 bg-pearl/10 sm:grid-cols-3">
            {values.map((v, i) => (
              <Reveal key={v.num} delay={i * 0.08} className="bg-navy p-8 lg:p-10">
                <span className="font-[family-name:var(--font-display)] text-4xl text-gold/70">
                  {v.num}
                </span>
                <h3 className="mt-4 text-2xl text-pearl">{v.title}</h3>
                <p className="mt-3 leading-relaxed text-pearl/70">{v.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
