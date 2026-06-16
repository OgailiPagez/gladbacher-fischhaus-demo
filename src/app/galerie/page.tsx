import type { Metadata } from "next";
import Image from "next/image";
import { PageHeader } from "@/components/ui/page-header";
import { Reveal } from "@/components/ui/reveal";

export const metadata: Metadata = {
  title: "Galerie · Restaurant, Gerichte & Atmosphäre",
  description:
    "Eindrücke aus dem Gladbacher Fischhaus: Restaurant, Sushi, Fischgerichte und Atmosphäre in Bergisch Gladbach.",
  alternates: { canonical: "/galerie" },
};

// Hinweis: kuratierte Beispielfotos. Vor dem Live-Gang durch eigene
// Aufnahmen aus dem Restaurant ersetzen (gleiche Pfade beibehalten).
const gallery = [
  { src: "/images/gallery/g1.jpg", alt: "Atmosphäre im Restaurant" },
  { src: "/images/gallery/g2.jpg", alt: "Frische Sushi-Kreationen" },
  { src: "/images/gallery/g3.jpg", alt: "Zubereitung in der Küche" },
  { src: "/images/gallery/g4.jpg", alt: "Meeresfrüchte-Pfanne" },
  { src: "/images/gallery/g5.jpg", alt: "Frische-Fisch-Theke" },
  { src: "/images/gallery/g6.jpg", alt: "Austern" },
  { src: "/images/gallery/g7.jpg", alt: "Gebratenes Fischfilet" },
  { src: "/images/gallery/g8.jpg", alt: "Terrasse am Wasser" },
  { src: "/images/gallery/g9.jpg", alt: "Lachs in feiner Sauce" },
];

export default function GaleriePage() {
  return (
    <>
      <PageHeader
        eyebrow="Galerie"
        title="Eindrücke"
        intro="Ein Blick auf unser Restaurant, unsere Küche und die Atmosphäre, die unsere Gäste schätzen."
      />

      <section className="bg-pearl py-16 lg:py-24">
        <div className="container-x">
          <div className="columns-1 gap-4 sm:columns-2 lg:columns-3 [&>*]:mb-4">
            {gallery.map((img, i) => (
              <Reveal
                key={img.src + i}
                delay={Math.min((i % 3) * 0.08, 0.16)}
                className="group relative block break-inside-avoid overflow-hidden rounded-xl"
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  width={800}
                  height={600}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="h-auto w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                />
                <div className="absolute inset-0 flex items-end bg-gradient-to-t from-navy/70 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <span className="p-5 text-sm font-medium text-pearl">
                    {img.alt}
                  </span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
