import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/page-header";

export const metadata: Metadata = {
  title: "Datenschutz",
  description: "Datenschutzerklärung des Gladbacher Fischhauses.",
  robots: { index: false, follow: true },
};

// GERÜST: Bitte vollständige, DSGVO-konforme Datenschutzerklärung ergänzen
// (u. a. Verantwortlicher, Kontaktformular, Google Maps, Hosting, Rechte).
export default function DatenschutzPage() {
  return (
    <>
      <PageHeader eyebrow="Rechtliches" title="Datenschutz" />
      <section className="bg-pearl py-16 lg:py-24">
        <div className="container-x max-w-2xl space-y-6 text-slate-soft">
          <p>
            Der Schutz Ihrer persönlichen Daten ist uns wichtig. Diese Seite
            informiert über Art, Umfang und Zweck der Verarbeitung
            personenbezogener Daten auf dieser Website.
          </p>
          <p className="rounded-lg border border-gold/40 bg-gold/5 p-4 text-sm">
            Hinweis: Dies ist ein Platzhalter. Vor Veröffentlichung ist eine
            vollständige, DSGVO-konforme Datenschutzerklärung erforderlich –
            insbesondere zu Kontakt-/Reservierungsformular, eingebundener
            Google-Maps-Karte, Hosting und Betroffenenrechten. Bitte rechtlich
            prüfen lassen.
          </p>
        </div>
      </section>
    </>
  );
}
