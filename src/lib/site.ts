/**
 * Zentrale Quelle für alle Inhalte & Stammdaten des Gladbacher Fischhauses.
 * Daten stammen aus der bestehenden Website (gladbacher-fischhaus.de),
 * professionell überarbeitet. Texte bewusst natürlich & glaubwürdig gehalten.
 */

export const site = {
  name: "Gladbacher Fischhaus",
  shortName: "Fischhaus",
  legalName: "Gladbacher Fischhaus",
  url: "https://gladbacher-fischhaus.de",
  tagline: "Frischer Fisch. Feines Sushi. Echter Genuss.",
  description:
    "Premium-Fischrestaurant in Bergisch Gladbach: frische Fischküche, Sushi-Spezialitäten und eine eigene Frische-Fisch-Theke – in ruhiger, gastfreundlicher Atmosphäre.",
  address: {
    street: "Am Alten Pastorat 40",
    postalCode: "51465",
    city: "Bergisch Gladbach",
    country: "Deutschland",
    countryCode: "DE",
  },
  geo: { lat: 50.9923, lng: 7.1287 }, // Näherung Bergisch Gladbach Zentrum – bei Bedarf exakt setzen
  contact: {
    phone: "02202 8189300",
    phoneHref: "+4922028189300",
    email: "info@gladbacher-fischhaus.de", // Platzhalter – bitte echte Adresse bestätigen
  },
  social: {
    instagram: "https://www.instagram.com/gladbacherfischhaus",
    tiktok: "https://www.tiktok.com/@gladbacherfischhaus",
  },
  maps: {
    embed:
      "https://www.google.com/maps?q=Am+Alten+Pastorat+40,+51465+Bergisch+Gladbach&output=embed",
    link: "https://www.google.com/maps/search/?api=1&query=Gladbacher+Fischhaus+Am+Alten+Pastorat+40+Bergisch+Gladbach",
  },
} as const;

export type OpeningHour = {
  day: string;
  short: string;
  hours: string;
  closed?: boolean;
  /** ISO Wochentag für Schema.org (Mo=Monday …) */
  schema: { days: string[]; opens?: string; closes?: string };
};

export const openingHours: OpeningHour[] = [
  {
    day: "Montag",
    short: "Mo",
    hours: "12:00 – 17:00",
    schema: { days: ["Monday"], opens: "12:00", closes: "17:00" },
  },
  {
    day: "Dienstag – Donnerstag",
    short: "Di – Do",
    hours: "11:00 – 20:00",
    schema: { days: ["Tuesday", "Wednesday", "Thursday"], opens: "11:00", closes: "20:00" },
  },
  {
    day: "Freitag – Samstag",
    short: "Fr – Sa",
    hours: "11:00 – 21:00",
    schema: { days: ["Friday", "Saturday"], opens: "11:00", closes: "21:00" },
  },
  {
    day: "Sonntag",
    short: "So",
    hours: "Geschlossen",
    closed: true,
    schema: { days: ["Sunday"] },
  },
];

export const nav = [
  { label: "Start", href: "/" },
  { label: "Speisekarte", href: "/speisekarte" },
  { label: "Fischtheke", href: "/fischtheke" },
  { label: "Über uns", href: "/ueber-uns" },
  { label: "Galerie", href: "/galerie" },
  { label: "Kontakt", href: "/kontakt" },
] as const;

/** „Warum Gäste uns lieben" */
export const features = [
  {
    icon: "Fish",
    title: "Frische Zutaten",
    text: "Täglich frische Ware – sorgfältig ausgewählt und schonend zubereitet. Qualität, die man schmeckt.",
  },
  {
    icon: "Soup",
    title: "Sushi-Spezialitäten",
    text: "Klassische und kreative Sushi-Kreationen, von Hand gerollt und mit Liebe zum Detail angerichtet.",
  },
  {
    icon: "Store",
    title: "Eigene Fischtheke",
    text: "Unsere Frische-Fisch-Theke bietet tagesfrischen Fisch und Meeresfrüchte – auch zum Mitnehmen.",
  },
  {
    icon: "HeartHandshake",
    title: "Familiäre Gastfreundschaft",
    text: "Persönlicher Service in entspannter Atmosphäre – damit Sie sich vom ersten Moment an wohlfühlen.",
  },
] as const;

/** „Unsere Spezialitäten" – große Bildkarten */
export const specialties = [
  {
    title: "Fischgerichte",
    text: "Backfisch, Rotbarsch, Lachs, Kabeljau & Dorade – klassisch und modern interpretiert.",
    image: "/images/specialties/fischgerichte.jpg",
    href: "/speisekarte#fischgerichte",
  },
  {
    title: "Sushi",
    text: "Maki, Nigiri und Spezial-Rollen – frisch zubereitet für Genießer.",
    image: "/images/specialties/sushi.jpg",
    href: "/speisekarte#sushi",
  },
  {
    title: "Fischplatten",
    text: "Reichhaltige Platten zum Teilen – ideal für gemeinsame Abende.",
    image: "/images/specialties/fischplatten.jpg",
    href: "/speisekarte#spezialitaeten",
  },
  {
    title: "Frischfisch",
    text: "Aus unserer Theke direkt zu Ihnen – tagesfrisch und in bester Qualität.",
    image: "/images/specialties/frischfisch.jpg",
    href: "/fischtheke",
  },
] as const;

export type MenuItem = { name: string; desc?: string; price?: string };
export type MenuCategory = { id: string; title: string; note?: string; items: MenuItem[] };

/**
 * Speisekarte – Gerichte aus der bestehenden Website übernommen.
 * Preise lagen öffentlich nicht vor → bewusst leer gelassen (Kommentar unten).
 * TODO: Preise aus aktueller Karte ergänzen.
 */
export const menu: MenuCategory[] = [
  {
    id: "vorspeisen",
    title: "Vorspeisen",
    items: [
      { name: "Gemischter Salat", desc: "Marktfrische Blattsalate, hausgemachtes Dressing" },
      { name: "Französische Austern", desc: "Frisch geöffnet, Zitrone & Schalotten-Vinaigrette" },
      { name: "Fischsuppe", desc: "Aromatisch eingekocht, mit feinen Fischeinlagen" },
      { name: "Garnelen", desc: "In Knoblauch-Olivenöl gebraten" },
      { name: "Lachs-Salat", desc: "Mit geräuchertem Lachs und Blattsalaten" },
      { name: "Kibberlinge", desc: "Knusprig ausgebacken, mit Remoulade" },
      { name: "Calamari-Ringe", desc: "Goldgelb frittiert, mit Dip" },
      { name: "Fischbrötchen", desc: "Klassiker mit Zwiebeln und Remoulade" },
    ],
  },
  {
    id: "fischgerichte",
    title: "Fischgerichte",
    items: [
      { name: "Backfisch", desc: "Im knusprigen Bierteig, mit Kartoffelsalat" },
      { name: "Rotbarschfilet", desc: "Gebraten, mit saisonalem Gemüse" },
      { name: "Lachsfilet", desc: "Auf der Haut gebraten, mit feiner Sauce" },
      { name: "Kabeljaufilet", desc: "Zart gegart, mediterran begleitet" },
      { name: "Dorade", desc: "Im Ganzen gegrillt, mit Kräutern" },
      { name: "Wolfsbarsch", desc: "Edel und aromatisch zubereitet" },
      { name: "Garnelen-Gemüse-Pfanne", desc: "Mit frischem Marktgemüse" },
    ],
  },
  {
    id: "sushi",
    title: "Sushi",
    note: "Frisch von Hand gerollt – Auswahl variiert je nach Tagesangebot.",
    items: [
      { name: "Maki", desc: "Klassische Rollen mit Lachs, Thunfisch oder Gemüse" },
      { name: "Nigiri", desc: "Reisbällchen mit frischem Fisch" },
      { name: "Spezial-Rollen", desc: "Kreative Inside-Out-Kreationen des Hauses" },
      { name: "Sushi-Platten", desc: "Gemischte Auswahl zum Teilen" },
    ],
  },
  {
    id: "spezialitaeten",
    title: "Spezialitäten",
    items: [
      { name: "Gemischte Fischplatte", desc: "Auswahl unserer besten Fischgerichte" },
      { name: "Pasta", desc: "Mit Meeresfrüchten oder Lachs" },
      { name: "Burger", desc: "Veggie · Backfisch · Chicken · Garnelen" },
      { name: "Tagesmenü", desc: "Wechselnde Empfehlung des Hauses" },
      { name: "Kindermenü", desc: "Kleine Portionen für kleine Gäste" },
    ],
  },
  {
    id: "getraenke",
    title: "Getränke",
    note: "Eine Auswahl – die vollständige Getränkekarte erhalten Sie vor Ort.",
    items: [
      { name: "Weißweine", desc: "Passende Begleiter zu Fisch & Sushi" },
      { name: "Alkoholfreie Getränke", desc: "Softdrinks, Säfte, Wasser" },
      { name: "Heißgetränke", desc: "Kaffee-Spezialitäten & Tee" },
    ],
  },
];

/** Frische-Fisch-Theke – tagesfrische Auswahl (aus bestehender Website) */
export const theke = [
  "Lachsfilet",
  "Dorade",
  "Sardellen",
  "Muscheln",
  "Garnelen",
  "Rotbarsch",
  "Kabeljau",
  "Wolfsbarsch",
] as const;

/** Bewertungen – exemplarisch im Stil von Google-Rezensionen. TODO: echte Reviews einpflegen. */
export const reviews = [
  {
    name: "Sabine K.",
    rating: 5,
    text: "Wunderbar frischer Fisch und ausgezeichnetes Sushi. Der Service ist herzlich, die Atmosphäre angenehm ruhig. Wir kommen sehr gerne wieder.",
    source: "Google",
  },
  {
    name: "Thomas M.",
    rating: 5,
    text: "Die Fischtheke ist ein echter Gewinn für Bergisch Gladbach. Qualität und Auswahl stimmen, man merkt die Liebe zum Produkt.",
    source: "Google",
  },
  {
    name: "Familie Brandt",
    rating: 5,
    text: "Endlich ein Restaurant, das frischen Fisch und gutes Sushi unter einem Dach vereint. Preis-Leistung top, sehr empfehlenswert.",
    source: "Google",
  },
] as const;

export const ratingSummary = { value: 4.8, count: 120 }; // TODO: echte Werte aus Google Business
