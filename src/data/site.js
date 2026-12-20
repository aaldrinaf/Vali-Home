/**
 * VALI HOME – të dhënat e ballinës.
 *
 * Gjithçka që shfaqet në faqe merret nga ky skedar, që përmbajtja reale të
 * zëvendësohet pa prekur komponentët.
 *
 * RREGULL: Vlerat në kllapa katrore [ ... ] dhe elementet me `placeholder: true`
 * janë PLACEHOLDER. Zëvendësoji me të dhëna reale të VALI HOME.
 * Mos shto informacione (çmime, materiale, shërbime, komente) që nuk janë të vërteta.
 */

// Shfaq etiketën e vogël "Placeholder" mbi përmbajtjen e paverifikuar.
// Vendose `false` pasi të jenë futur të dhënat reale.
export const SHOW_PLACEHOLDER_TAGS = true;

// Imazhet: fotografi ilustruese nga Unsplash (licencë falas për përdorim komercial).
// Zëvendësoji me fotografitë origjinale të VALI HOME kur të jenë gati.
const unsplash = (id, w = 1600) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

export const company = {
  name: 'VALI HOME',
  tagline: 'Tepihë · Perde · Dekorim enterieri',
  shortDescription:
    '[Përshkrimi i shkurtër i VALI HOME – p.sh. kush jeni, ku ndodheni dhe çfarë ofroni.]',
  phones: [
    { number: '+383 49 197 564', href: 'tel:+38349197564' },
    { number: '+383 49 431 184', href: 'tel:+38349431184' },
  ],
  whatsapp: '38349197564', // numri kryesor i WhatsApp-it (të dy numrat janë në WhatsApp)
  email: '', // VALI HOME nuk ka email për momentin – kur shtohet, shfaqet automatikisht
  emailHref: '', // p.sh. 'mailto:info@valihome.com'
  address: 'Rr. Rrustem Hyseni Historiani',
  city: 'Vushtrri, Kosovë',
  mapUrl:
    'https://www.google.com/maps/search/?api=1&query=' +
    encodeURIComponent('Rrustem Hyseni Historiani, Vushtrri'),
  hours: [
    { days: 'E hënë – E shtunë', time: '09:00 – 20:00' },
    { days: 'E diel', time: 'Mbyllur' },
  ],
  socials: [
    { id: 'instagram', label: 'Instagram', url: 'https://www.instagram.com/valihome_' },
    { id: 'facebook', label: 'Facebook', url: 'https://www.facebook.com/ValiHomeVushtrri' },
    { id: 'tiktok', label: 'TikTok', url: 'https://www.tiktok.com/@valihome02' },
  ],
};

export const navigation = [
  {
    label: 'Tepihë',
    href: '#kategorite',
    children: [
      { label: 'Tepihë modernë', href: '#produktet' },
      { label: 'Tepihë klasikë', href: '#produktet' },
      { label: 'Tepihë për sallon', href: '#ambientet' },
      { label: 'Tepihë për korridor', href: '#ambientet' },
    ],
  },
  {
    label: 'Perde',
    href: '#kategorite',
    children: [
      { label: 'Perde dekorative', href: '#produktet' },
      { label: 'Perde të tejdukshme', href: '#produktet' },
      { label: 'Perde blackout', href: '#produktet' },
      { label: 'Perde me porosi', href: '#kontakti' },
    ],
  },
  { label: 'Inspirim', href: '#inspirim' },
  { label: 'Projekte', href: '#projekte' },
  { label: 'Pse ne', href: '#pse-vali-home' },
  { label: 'Kontakti', href: '#kontakti' },
];

export const hero = {
  eyebrow: 'Tepihë · Perde · Enterier',
  title: 'Hapësira që ndihen si shtëpi',
  text: 'Tepihë dhe perde të përzgjedhura për ambiente të ngrohta, elegante dhe plot karakter.',
  primaryCta: { label: 'Shiko tepihët', href: '#kategorite' },
  secondaryCta: { label: 'Shiko perdet', href: '#kategorite' },
  slides: [
    {
      image: unsplash('photo-1618221195710-dd6b41faaea6', 2000),
      alt: 'Sallon i ndritshëm me divan në tone neutrale dhe tepih të butë',
    },
    {
      image: unsplash('photo-1600607687939-ce8a6c25118c', 2000),
      alt: 'Sallon modern me dritë natyrale dhe tepih në tone neutrale',
    },
    {
      image: unsplash('photo-1600210492486-724fe5c67fb0', 2000),
      alt: 'Ambient i ndritshëm me tepih të butë dhe dritë dielli',
    },
  ],
};

export const categories = [
  {
    id: 'tepihe',
    title: 'Tepihë',
    text: 'Zbulo tepihë për çdo ambient të shtëpisë. Eksploro modele, ngjyra dhe madhësi për stilin që i përshtatet hapësirës tënde.',
    image: unsplash('photo-1600166898405-da9535204843', 1200),
    alt: 'Tepih me teksturë të butë në një sallon modern',
    href: '#produktet',
    cta: 'Eksploro tepihët',
    tags: ['Modernë', 'Klasikë', 'Minimalistë', 'Runner'],
  },
  {
    id: 'perde',
    title: 'Perde',
    text: 'Zbulo perde dekorative dhe funksionale. Gjej materiale, ngjyra dhe stile që plotësojnë pamjen e ambientit tënd.',
    image: unsplash('photo-1493809842364-78817add7ffb', 1200),
    alt: 'Perde të lehta që filtrojnë dritën natyrale në një dhomë',
    href: '#produktet',
    cta: 'Eksploro perdet',
    tags: ['Dekorative', 'Të tejdukshme', 'Blackout', 'Me porosi'],
  },
];

/**
 * Produktet e përzgjedhura – SHEMBUJ PLACEHOLDER.
 * Struktura ndjek modelin nga dokumenti 05 (id, slug, name, category, ...).
 * Materiali, madhësia dhe çmimi lihen bosh deri sa të jepen nga VALI HOME.
 */
export const featuredProducts = [
  {
    id: 1,
    slug: 'tepih-modern-beige',
    name: 'Tepih modern beige',
    category: 'tepih',
    style: 'Modern',
    colour: ['#D8C8B5', '#F5F1E8'],
    colourLabel: 'Beige',
    room: ['Sallon'],
    image: unsplash('photo-1616486338812-3dadae4b4ace', 900),
    alt: 'Tepih në tone beige në një sallon minimalist',
    placeholder: true,
  },
  {
    id: 2,
    slug: 'perde-e-tejdukshme-e-bardhe',
    name: 'Perde e tejdukshme',
    category: 'perde',
    style: 'Minimalist',
    colour: ['#FFFFFF', '#EFEAE0'],
    colourLabel: 'E bardhë',
    room: ['Sallon', 'Dhomë gjumi'],
    image: unsplash('photo-1505693416388-ac5ce068fe85', 900),
    alt: 'Perde e bardhë e tejdukshme pranë dritares',
    placeholder: true,
  },
  {
    id: 3,
    slug: 'tepih-klasik',
    name: 'Tepih klasik',
    category: 'tepih',
    style: 'Klasik',
    colour: ['#8A7968', '#A47C55'],
    colourLabel: 'Taupe / Bronz',
    room: ['Sallon', 'Korridor'],
    image: unsplash('photo-1615529182904-14819c35db37', 900),
    alt: 'Tepih me motive klasike në një ambient të ngrohtë',
    placeholder: true,
  },
  {
    id: 4,
    slug: 'perde-blackout',
    name: 'Perde blackout',
    category: 'perde',
    style: 'Modern',
    colour: ['#292724', '#5B544C'],
    colourLabel: 'Antracit',
    room: ['Dhomë gjumi'],
    image: unsplash('photo-1540518614846-7eded433c457', 900),
    alt: 'Dhomë gjumi me perde të errëta',
    placeholder: true,
  },
  {
    id: 5,
    slug: 'tepih-minimalist',
    name: 'Tepih minimalist',
    category: 'tepih',
    style: 'Minimalist',
    colour: ['#EFEAE0', '#BFB2A1'],
    colourLabel: 'Krem',
    room: ['Dhomë gjumi', 'Zyrë'],
    image: unsplash('photo-1600121848594-d8644e57abab', 900),
    alt: 'Tepih i thjeshtë në tone krem',
    placeholder: true,
  },
  {
    id: 6,
    slug: 'perde-dekorative',
    name: 'Perde dekorative',
    category: 'perde',
    style: 'Elegant',
    colour: ['#C9B79C', '#A47C55'],
    colourLabel: 'Bezhë e artë',
    room: ['Sallon'],
    image: unsplash('photo-1522708323590-d24dbb6b0267', 900),
    alt: 'Perde të gjata pranë dritares në një ambient elegant',
    placeholder: true,
  },
];

export const productFilters = [
  { id: 'all', label: 'Të gjitha' },
  { id: 'tepih', label: 'Tepihë' },
  { id: 'perde', label: 'Perde' },
];

/** Seksioni inspirues: "Shop the look" + "Zgjedh sipas ambientit". */
export const inspiration = {
  eyebrow: 'Inspirim për enterier',
  title: 'Gjej stilin për hapësirën tënde',
  text: 'Kombinimi i duhur i tepihut dhe perdes e transformon një dhomë. Kliko pikat në fotografi për të parë produktet në ambient.',
  look: {
    image: unsplash('photo-1616594039964-ae9021a400a0', 1800),
    alt: 'Dhomë gjumi me tepih me motive gjeometrike dhe perde të gjata',
    hotspots: [
      { id: 'h1', x: 24, y: 86, productId: 5 },
      { id: 'h2', x: 90, y: 40, productId: 6 },
    ],
  },
  rooms: [
    {
      id: 'sallon',
      label: 'Sallon',
      image: unsplash('photo-1556228453-efd6c1ff04f6', 900),
      alt: 'Sallon i ngrohtë dhe i ndritshëm',
    },
    {
      id: 'dhome-gjumi',
      label: 'Dhomë gjumi',
      image: unsplash('photo-1631049307264-da0ec9d70304', 900),
      alt: 'Dhomë gjumi e qetë me tekstile të buta',
    },
    {
      id: 'korridor',
      label: 'Korridor',
      image: unsplash('photo-1560448204-e02f11c3d0e2', 900),
      alt: 'Hapësirë e hapur dhe e ndriçuar me dekor minimalist',
    },
    {
      id: 'zyre',
      label: 'Zyrë',
      image: unsplash('photo-1524758631624-e2822e304c36', 900),
      alt: 'Zyrë moderne me dritë natyrale',
    },
  ],
};

/**
 * "Pse VALI HOME?" – PLACEHOLDER.
 * Mbaj vetëm pikat që VALI HOME i ofron realisht (shih listën e pyetjeve).
 */
export const whyUs = {
  eyebrow: 'Pse VALI HOME?',
  title: 'Më shumë se një dyqan – një partner për shtëpinë tënde',
  text: '[Një fjali për qasjen e VALI HOME ndaj klientëve – plotëso me tekstin tuaj.]',
  items: [
    {
      icon: 'swatch',
      title: 'Përzgjedhje e kujdesshme',
      text: 'Tepihë dhe perde të zgjedhura për cilësi, stil dhe jetëgjatësi.',
      placeholder: true,
    },
    {
      icon: 'ruler',
      title: 'Matje në vend',
      text: '[Konfirmo: a ofroni matje në shtëpi/objekt?]',
      placeholder: true,
    },
    {
      icon: 'needle',
      title: 'Perde me porosi',
      text: '[Konfirmo: a qepni dhe përshtatni perde sipas masave?]',
      placeholder: true,
    },
    {
      icon: 'chat',
      title: 'Këshillim personal',
      text: '[Konfirmo: a ofroni këshillim për ngjyra, materiale dhe kombinime?]',
      placeholder: true,
    },
  ],
};

/** Galeria e projekteve – fotografi ilustruese deri sa të vijnë projektet reale. */
export const projects = {
  eyebrow: 'Projektet tona',
  title: 'Ambiente të realizuara',
  text: 'Një përzgjedhje projektesh ku tepihët dhe perdet bëjnë diferencën. [Zëvendëso me projektet reale të VALI HOME.]',
  items: [
    {
      id: 'p1',
      title: '[Projekti 1]',
      room: 'Ngrënie',
      image: unsplash('photo-1617806118233-18e1de247200', 1400),
      alt: 'Ambient ngrënieje me tepih dhe perde në tone të çelëta',
      size: 'tall',
    },
    {
      id: 'p2',
      title: '[Projekti 2]',
      room: 'Sallon',
      image: unsplash('photo-1502672260266-1c1ef2d93688', 1400),
      alt: 'Sallon i ndritshëm me bimë dhe tepih të çelët',
      size: 'wide',
    },
    {
      id: 'p3',
      title: '[Projekti 3]',
      room: 'Sallon',
      image: unsplash('photo-1505691938895-1758d7feb511', 1400),
      alt: 'Sallon me jastëkë dekorativë dhe pikturë',
      size: 'normal',
    },
    {
      id: 'p4',
      title: '[Projekti 4]',
      room: 'Sallon',
      image: unsplash('photo-1484101403633-562f891dc89a', 1400),
      alt: 'Kënd i thjeshtë ndenjjeje me divan',
      size: 'normal',
    },
    {
      id: 'p5',
      title: '[Projekti 5]',
      room: 'Sallon',
      image: unsplash('photo-1586023492125-27b2c045efd7', 1400),
      alt: 'Ambient minimalist me kolltuk dhe tepih',
      size: 'wide',
    },
    {
      id: 'p6',
      title: '[Projekti 6]',
      room: 'Sallon',
      image: unsplash('photo-1513694203232-719a280e022f', 1400),
      alt: 'Kënd ndenjjeje minimalist me divan të errët',
      size: 'normal',
    },
  ],
};

export const contactCta = {
  eyebrow: 'Kërko ofertë',
  title: 'Le ta krijojmë së bashku ambientin tënd',
  text: 'Na trego çfarë kërkon – tepih, perde apo një zgjidhje të plotë për dhomën – dhe do të të kontaktojmë.',
  productOptions: ['Tepih', 'Perde', 'Tjetër'],
};

export const footer = {
  columns: [
    {
      title: 'Produktet',
      links: [
        { label: 'Tepihë', href: '#kategorite' },
        { label: 'Perde', href: '#kategorite' },
        { label: 'Të përzgjedhurat', href: '#produktet' },
      ],
    },
    {
      title: 'VALI HOME',
      links: [
        { label: 'Inspirim', href: '#inspirim' },
        { label: 'Projekte', href: '#projekte' },
        { label: 'Pse ne', href: '#pse-vali-home' },
        { label: 'Kontakti', href: '#kontakti' },
      ],
    },
  ],
};
