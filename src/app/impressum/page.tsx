import type { Metadata } from "next";
import { site } from "@/lib/site";
import { PageHeader } from "@/components/ui/page-header";

export const metadata: Metadata = {
  title: "Impressum",
  description: "Impressum des Gladbacher Fischhauses.",
  robots: { index: false, follow: true },
};

// GERÜST: Bitte vollständige, rechtlich geprüfte Angaben (§5 TMG) ergänzen.
export default function ImpressumPage() {
  return (
    <>
      <PageHeader eyebrow="Rechtliches" title="Impressum" />
      <section className="bg-pearl py-16 lg:py-24">
        <div className="container-x max-w-2xl space-y-8 text-slate-soft">
          <div>
            <h2 className="mb-2 text-xl text-navy">Angaben gemäß § 5 TMG</h2>
            <p>
              {site.legalName}
              <br />
              {site.address.street}
              <br />
              {site.address.postalCode} {site.address.city}
            </p>
          </div>
          <div>
            <h2 className="mb-2 text-xl text-navy">Kontakt</h2>
            <p>
              Telefon: {site.contact.phone}
              <br />
              E-Mail: {site.contact.email}
            </p>
          </div>
          <p className="rounded-lg border border-gold/40 bg-gold/5 p-4 text-sm">
            Hinweis: Dieses Impressum ist ein Platzhalter. Bitte vor
            Veröffentlichung um Inhaber, Umsatzsteuer-ID, zuständige
            Aufsichtsbehörde und Verantwortlichen i.S.d. § 18 MStV ergänzen und
            rechtlich prüfen lassen.
          </p>
        </div>
      </section>
    </>
  );
}
