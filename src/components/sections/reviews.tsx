import { Star } from "lucide-react";
import { ratingSummary, reviews } from "@/lib/site";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";

function Stars({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5" aria-label={`${rating} von 5 Sternen`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className="h-4 w-4 text-gold"
          fill={i < rating ? "currentColor" : "none"}
          strokeWidth={1.5}
        />
      ))}
    </div>
  );
}

export function Reviews() {
  return (
    <section className="bg-pearl-200 py-24 lg:py-32">
      <div className="container-x">
        <SectionHeading
          eyebrow="Bewertungen"
          title="Was unsere Gäste sagen"
          intro={`Durchschnittlich ${ratingSummary.value.toLocaleString("de-DE")} von 5 Sternen aus über ${ratingSummary.count} Google-Bewertungen.`}
        />

        <div className="mt-16 grid gap-6 lg:grid-cols-3">
          {reviews.map((r, i) => (
            <Reveal
              key={r.name}
              delay={i * 0.08}
              as="article"
              className="flex flex-col rounded-2xl border border-navy/8 bg-white p-8 shadow-[0_1px_3px_rgba(10,31,47,0.06)] transition-[transform,box-shadow] duration-300 ease-out hover:-translate-y-1 hover:shadow-[0_26px_46px_-28px_rgba(10,31,47,0.4)]"
            >
              <Stars rating={r.rating} />
              <blockquote className="mt-5 flex-1 text-[1.05rem] leading-relaxed text-slate">
                „{r.text}"
              </blockquote>
              <footer className="mt-6 flex items-center gap-3 border-t border-navy/10 pt-5">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-navy font-[family-name:var(--font-display)] text-lg text-pearl">
                  {r.name.charAt(0)}
                </span>
                <div>
                  <p className="text-sm font-medium text-navy">{r.name}</p>
                  <p className="text-xs text-slate-soft">via {r.source}</p>
                </div>
              </footer>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
