import { Reveal } from "./reveal";

type PageHeaderProps = {
  eyebrow?: string;
  title: string;
  intro?: string;
};

/** Einheitlicher Seitenkopf für Unterseiten (berücksichtigt fixe Navigation). */
export function PageHeader({ eyebrow, title, intro }: PageHeaderProps) {
  return (
    <section className="relative overflow-hidden bg-navy pt-36 pb-20 lg:pt-44 lg:pb-24">
      {/* dezenter Lichtschein, kein kitschiges Meeres-Motiv */}
      <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-gold/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-40 -left-24 h-96 w-96 rounded-full bg-teal/20 blur-3xl" />
      <div className="container-x relative">
        <Reveal className="max-w-2xl">
          {eyebrow && <p className="eyebrow mb-4 text-gold">{eyebrow}</p>}
          <h1 className="text-pearl" style={{ fontSize: "clamp(2.5rem, 5vw, 4rem)", lineHeight: 1.08 }}>
            {title}
          </h1>
          {intro && (
            <p className="mt-6 text-lg leading-relaxed text-pearl/75">{intro}</p>
          )}
        </Reveal>
      </div>
    </section>
  );
}
