# Vali-Home

Webfaqja e VALI HOME (tepihë, perde dhe dekorim enterieri), ndërtuar me React + Vite.

## Si ta nisësh

```bash
npm install
npm run dev      # serveri lokal: http://localhost:5173
npm run build    # versioni për publikim, në dosjen dist/
npm run preview  # shiko build-in lokalisht
npm run build:offline  # faqet në dosjen offline/, që hapen me dopio-klik
```

## Hapja me dopio-klik

`index.html` në rrënjë të projektit është skedari burimor për Vite dhe nuk hapet
drejtpërdrejt në shfletues. Për ta parë faqen pa server, hap
`offline/index.html` ose `offline/about.html` (krijohen me `npm run build:offline`).

## Faqet

- `index.html` – Ballina
- `about.html` – Rreth nesh

## Struktura

```
src/
  data/site.js        tekstet, kontaktet, produktet dhe imazhet e ballinës
  data/about.js       përmbajtja e faqes "Rreth nesh"
  pages/              faqet e tjera (About.jsx)
  data/config.js      ku dërgohet formulari i kontaktit (endpoint)
  components/         një komponent (+ CSS) për secilin seksion të ballinës
  hooks/              useReveal (animacionet në scroll), useScrolled (header-i)
  utils/              validimi dhe dërgimi i formularit, lidhja me WhatsApp
  styles/global.css   ngjyrat, tipografia, butonat dhe stilet e përbashkëta
```

## Placeholder-at

Vlerat në `[kllapa katrore]` te `src/data/site.js` dhe `src/data/about.js` janë të përkohshme. Etiketat
"Placeholder", "Shembull" dhe "Konfirmo" në faqe fiken me
`SHOW_PLACEHOLDER_TAGS = false` pasi të futen të dhënat reale.

## Fotografitë

Webfaqja përdor vetëm fotografi origjinale të VALI HOME (të optimizuara për web, pa të dhëna EXIF):

- `public/images/produkte/`, `public/images/projekte/` dhe `public/images/ambiente/` – fotot e produkteve, projekteve dhe seksioneve.
  Për të ndërruar një foto, zëvendëso skedarin duke ruajtur të njëjtin emër.
- `public/images/brand/dyqani.jpg` – fotoja e dyqanit (faqja Rreth nesh).
- `src/assets/logo-mark.png` – emblema e logos (zëvendësoje me versionin origjinal, mundësisht SVG).
