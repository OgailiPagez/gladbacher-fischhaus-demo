import { openingHours, ratingSummary, site } from "@/lib/site";

/**
 * Strukturierte Daten (Schema.org) für lokales SEO.
 * Restaurant + LocalBusiness mit Adresse, Öffnungszeiten, Geo & Bewertung.
 */
export function RestaurantJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    "@id": `${site.url}/#restaurant`,
    name: site.name,
    description: site.description,
    url: site.url,
    telephone: site.contact.phoneHref,
    email: site.contact.email,
    servesCuisine: ["Fisch", "Sushi", "Meeresfrüchte", "Seafood"],
    priceRange: "€€",
    image: [`${site.url}/images/source/slider.webp`],
    address: {
      "@type": "PostalAddress",
      streetAddress: site.address.street,
      postalCode: site.address.postalCode,
      addressLocality: site.address.city,
      addressCountry: site.address.countryCode,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: site.geo.lat,
      longitude: site.geo.lng,
    },
    hasMap: site.maps.link,
    sameAs: [site.social.instagram, site.social.tiktok],
    menu: `${site.url}/speisekarte`,
    acceptsReservations: true,
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: ratingSummary.value,
      reviewCount: ratingSummary.count,
    },
    openingHoursSpecification: openingHours
      .filter((o) => !o.closed && o.schema.opens)
      .map((o) => ({
        "@type": "OpeningHoursSpecification",
        dayOfWeek: o.schema.days,
        opens: o.schema.opens,
        closes: o.schema.closes,
      })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
