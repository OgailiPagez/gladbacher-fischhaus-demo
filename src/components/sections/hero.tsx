"use client";

import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ChevronDown } from "lucide-react";
import { ButtonLink } from "@/components/ui/button-link";
import { openingHours } from "@/lib/site";

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  // sehr dezenter Parallax (max 8%)
  const y = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "8%"]);

  const ease = [0.22, 1, 0.36, 1] as const;

  return (
    <section ref={ref} className="relative flex min-h-[100svh] items-center overflow-hidden">
      {/* Hochauflösendes Hero-Foto. Vor dem Live-Gang ggf. durch eigenes
          Restaurant-/Seafood-Foto ersetzen (Pfad beibehalten). */}
      <motion.div style={{ y }} className="absolute inset-0 -z-10 scale-110">
        <Image
          src="/images/hero/hero-main.jpg"
          alt="Stimmungsvolle Küstenterrasse des Gladbacher Fischhauses bei Abendlicht"
          fill
          priority
          quality={85}
          sizes="100vw"
          className="object-cover object-center"
        />
      </motion.div>
      {/* Mehrschichtiger markenfarbiger Verlauf für luxuriöse Tiefe & Lesbarkeit */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy/90 via-navy/65 to-navy/30" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-navy via-navy/30 to-navy/45" />
      {/* feine Vignette */}
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(120%_120%_at_30%_40%,transparent_40%,rgba(10,31,47,0.45)_100%)]" />

      <div className="container-x w-full pt-28 pb-32">
        <div className="max-w-2xl">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease }}
            className="eyebrow text-gold"
          >
            Premium Seafood · Bergisch Gladbach
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.08, ease }}
            className="mt-5 text-pearl"
            style={{ fontSize: "clamp(2.75rem, 6vw, 4.75rem)", lineHeight: 1.05 }}
          >
            Frischer Fisch.
            <br />
            Feines Sushi.
            <br />
            <span className="text-gold">Echter Genuss.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.16, ease }}
            className="mt-7 max-w-xl text-lg leading-relaxed text-pearl/80"
          >
            Das Gladbacher Fischhaus verbindet frische Fischküche,
            Sushi-Spezialitäten und hochwertige Fischprodukte im Herzen von
            Bergisch Gladbach.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.24, ease }}
            className="mt-9 flex flex-col gap-3 sm:flex-row"
          >
            <ButtonLink href="/speisekarte" variant="gold">
              Speisekarte ansehen
            </ButtonLink>
            <ButtonLink
              href="/kontakt#reservierung"
              variant="outline"
              className="border-pearl/35 text-pearl hover:border-pearl hover:bg-pearl hover:text-navy"
            >
              Tisch reservieren
            </ButtonLink>
          </motion.div>
        </div>
      </div>

      {/* Öffnungs-Status-Leiste */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.4 }}
        className="absolute inset-x-0 bottom-0 border-t border-pearl/15 bg-navy/30 backdrop-blur-sm"
      >
        <div className="container-x flex items-center justify-between gap-4 py-4">
          <p className="hidden text-sm text-pearl/70 sm:block">
            Heute geöffnet · siehe Öffnungszeiten
          </p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-1 text-xs text-pearl/70">
            {openingHours.slice(0, 3).map((o) => (
              <span key={o.day}>
                <span className="text-pearl/50">{o.short}</span>{" "}
                <span className="text-pearl">{o.hours}</span>
              </span>
            ))}
          </div>
          <ChevronDown className="hidden h-5 w-5 animate-bounce text-gold sm:block" />
        </div>
      </motion.div>
    </section>
  );
}
