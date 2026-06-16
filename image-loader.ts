// Eigener Image-Loader für den statischen Export auf GitHub Pages.
// next/image hängt den basePath bei unoptimierten Bildern NICHT automatisch an,
// deshalb stellen wir ihn hier voran. Lokal (kein basePath) bleibt alles unter "/".
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

export default function imageLoader({ src }: { src: string }): string {
  if (/^https?:\/\//.test(src)) return src; // externe URLs unverändert
  return `${basePath}${src}`;
}
