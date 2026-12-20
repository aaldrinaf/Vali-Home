# Vali-Home

Webfaqja e VALI HOME (tepihë, perde dhe dekorim enterieri), ndërtuar me React + Vite.

## Si ta nisësh

```bash
npm install
npm run dev      # serveri lokal: http://localhost:5173
npm run build    # versioni për publikim, në dosjen dist/
npm run preview  # shiko build-in lokalisht
```

## Struktura

```
src/
  data/site.js        të gjitha tekstet, kontaktet, produktet dhe imazhet e ballinës
  data/config.js      ku dërgohet formulari i kontaktit (endpoint)
  components/         një komponent (+ CSS) për secilin seksion të ballinës
  hooks/              useReveal (animacionet në scroll), useScrolled (header-i)
  utils/              validimi dhe dërgimi i formularit, lidhja me WhatsApp
  styles/global.css   ngjyrat, tipografia, butonat dhe stilet e përbashkëta
```

## Placeholder-at

Vlerat në `[kllapa katrore]` te `src/data/site.js` janë të përkohshme. Etiketat
"Placeholder", "Shembull" dhe "Konfirmo" në faqe fiken me
`SHOW_PLACEHOLDER_TAGS = false` pasi të futen të dhënat reale.
Fotografitë janë ilustruese nga Unsplash dhe duhen zëvendësuar me fotot e VALI HOME.
