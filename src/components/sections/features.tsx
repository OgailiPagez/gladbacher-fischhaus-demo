import { Fish, HeartHandshake, Soup, Store, type LucideIcon } from "lucide-react";
import { features } from "@/lib/site";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { SpotlightCard } from "@/components/ui/spotlight-card";

const icons: Record<string, LucideIcon> = {
  Fish,
  Soup,
  Store,
  HeartHandshake,
};

export function Features() {
  return (
    <section className="bg-pearl py-24 lg:py-32">
      <div className="container-x">
        <SectionHeading
          eyebrow="Warum Gäste uns lieben"
          title="Qualität, die man schmeckt"
          intro="Vier Versprechen, die unseren Anspruch ausmachen – vom Einkauf bis zum Teller."
        />

        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((f, i) => {
            const Icon = icons[f.icon];
            return (
              <Reveal key={f.title} delay={i * 0.08} className="h-full">
                <SpotlightCard className="h-full rounded-2xl border border-navy/10 bg-white p-8">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-teal/8 text-teal transition-colors duration-300 group-hover/spot:bg-gold/15 group-hover/spot:text-navy">
                    <Icon className="h-6 w-6" strokeWidth={1.6} />
                  </span>
                  <h3 className="mt-6 text-2xl">{f.title}</h3>
                  <p className="mt-3 text-[0.95rem] leading-relaxed text-slate-soft">
                    {f.text}
                  </p>
                  {/* feiner Goldstrich als Akzent */}
                  <span className="mt-6 block h-px w-10 bg-gold/50 transition-all duration-300 group-hover/spot:w-16" />
                </SpotlightCard>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
