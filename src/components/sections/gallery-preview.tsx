import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/button-link";
import { Reveal } from "@/components/ui/reveal";

// Vorschau-Auswahl für die Startseite (Masonry-artiges Raster)
const preview = [
  { src: "/images/gallery/g1.jpg", alt: "Atmosphäre im Restaurant", span: "row-span-2" },
  { src: "/images/gallery/g2.jpg", alt: "Sushi-Kreationen", span: "" },
  { src: "/images/gallery/g4.jpg", alt: "Meeresfrüchte-Pfanne", span: "" },
  { src: "/images/gallery/g3.jpg", alt: "In der Küche", span: "" },
  { src: "/images/gallery/g6.jpg", alt: "Austern", span: "" },
];

export function GalleryPreview() {
  return (
    <section className="bg-navy py-24 lg:py-32">
      <div className="container-x">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <Reveal>
            <p className="eyebrow mb-4 text-gold">Ein Blick ins Restaurant</p>
            <h2 className="max-w-xl text-4xl leading-[1.1] text-pearl sm:text-5xl">
              Atmosphäre, die zum Verweilen einlädt
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <ButtonLink
              href="/galerie"
              variant="ghost"
              className="px-0 text-pearl hover:text-gold"
            >
              Galerie ansehen
              <ArrowUpRight className="h-4 w-4" />
            </ButtonLink>
          </Reveal>
        </div>

        <Reveal className="mt-12">
          <div className="grid auto-rows-[180px] grid-cols-2 gap-4 sm:auto-rows-[220px] lg:grid-cols-4">
            {preview.map((img, i) => (
              <div
                key={img.src}
                className={`group relative overflow-hidden rounded-xl ${img.span} ${
                  i === 0 ? "col-span-2 lg:col-span-1" : ""
                }`}
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  sizes="(max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-navy/0 transition-colors duration-300 group-hover:bg-navy/15" />
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
