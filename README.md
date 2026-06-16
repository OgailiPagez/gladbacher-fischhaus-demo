# Gladbacher Fischhaus — Website (Demo)

Premium-Website für das **Gladbacher Fischhaus** (Bergisch Gladbach) — Fischrestaurant,
Sushi & eigene Frische-Fisch-Theke.

🔗 **Live-Demo:** https://ogailipagez.github.io/gladbacher-fischhaus-demo/

> Hinweis: Die Fotos sind aktuell hochwertige, lizenzfreie Platzhalter (Unsplash) und
> sollten vor dem finalen Live-Gang durch eigene Restaurant-Aufnahmen ersetzt werden.

## Tech-Stack

- Next.js 16 (App Router, statischer Export)
- TypeScript
- Tailwind CSS v4
- Framer Motion (dezente Animationen)
- next/font (Cormorant Garamond + Inter)

## Lokal starten

```bash
npm install
npm run dev
```

Die Seite läuft dann unter http://localhost:3000.

## Deployment

Automatisch über **GitHub Actions** → **GitHub Pages** bei jedem Push auf `main`
(siehe `.github/workflows/deploy.yml`). Der statische Export liegt nach dem Build in `out/`.
