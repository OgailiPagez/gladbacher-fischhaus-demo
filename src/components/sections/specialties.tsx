import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { specialties } from "@/lib/site";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";

export function Specialties() {
  return (
    <section className="bg-navy py-24 lg:py-32">
      <div className="container-x">
        <SectionHeading
          light
          eyebrow="Unsere Spezialitäten"
          title="Vom Meer auf Ihren Teller"
          intro="Sorgfältig ausgewählt, frisch zubereitet – entdecken Sie, wofür wir stehen."
        />

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {specialties.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.08} as="article">
              <Link
                href={s.href}
                className="group relative block aspect-[3/4] overflow-hidden rounded-2xl ring-1 ring-pearl/10 transition-[transform,box-shadow] duration-500 ease-out hover:-translate-y-1.5 hover:shadow-[0_34px_60px_-30px_rgba(0,0,0,0.7)]"
              >
                {/* TODO: Platzhalter durch professionelles Produktfoto ersetzen */}
                <Image
                  src={s.image}
                  alt={s.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/30 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6">
                  <div className="flex items-center justify-between">
                    <h3 className="text-2xl text-pearl">{s.title}</h3>
                    <ArrowUpRight className="h-5 w-5 text-gold transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" />
                  </div>
                  <p className="mt-2 max-h-0 overflow-hidden text-sm leading-relaxed text-pearl/0 transition-all duration-500 group-hover:max-h-24 group-hover:text-pearl/75">
                    {s.text}
                  </p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
