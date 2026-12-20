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

// Të gjitha fotografitë janë të VALI HOME – në public/images/ (të optimizuara për web, pa të dhëna EXIF).
const img = (path) => `images/${path}`;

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
      { label: 'Koleksioni Luxora', href: '#produktet' },
      { label: 'Koleksioni Amore', href: '#produktet' },
      { label: 'Koleksioni Forma', href: '#produktet' },
      { label: 'Koleksioni Nazende', href: '#produktet' },
      { label: 'Koleksioni Ecoloop', href: '#produktet' },
      { label: 'Tepihë banjoje', href: '#produktet' },
    ],
  },
  {
    label: 'Perde',
    href: '#kategorite',
    children: [
      { label: 'Perde tyl', href: '#produktet' },
      { label: 'Perde të trasha', href: '#produktet' },
      { label: 'Roleta zebra', href: '#produktet' },
      { label: 'Roleta vertikale', href: '#produktet' },
      { label: 'Perde me porosi', href: '#kontakti' },
    ],
  },
  { label: 'Inspirim', href: '#inspirim' },
  { label: 'Projekte', href: '#projekte' },
  { label: 'Rreth nesh', href: 'about.html', page: 'about' },
  { label: 'Kontakti', href: '#kontakti' },
];

export const hero = {
  eyebrow: 'Tepihë · Perde · Enterier',
  title: 'Hapësira që ndihen si shtëpi',
  text: 'Tepihë dhe perde të përzgjedhura për ambiente të ngrohta, elegante dhe plot karakter.',
  primaryCta: { label: 'Shiko tepihët', href: '#kategorite' },
  secondaryCta: { label: 'Shiko perdet', href: '#kategorite' },
  images: [
    { image: img('ambiente/hero-1.jpg'), alt: 'Tepih Nazende në një sallon të ngrohtë' },
    { image: img('ambiente/hero-2.jpg'), alt: 'Perde tyl e bardhë e vendosur nga VALI HOME' },
    { image: img('ambiente/hero-3.jpg'), alt: 'Tepih Luxora me forma organike, parë nga lart' },
    { image: img('ambiente/hero-4.jpg'), alt: 'Perde jeshile të trasha me tyl dhe jastëkë' },
  ],
};

export const categories = [
  {
    id: 'tepihe',
    title: 'Tepihë',
    text: 'Koleksione tepihësh modernë dhe klasikë për çdo ambient të shtëpisë – nga salloni te banjoja.',
    images: [
      { image: img('ambiente/kat-tepih-1.jpg'), alt: 'Tepih Luxora me motive leopardi' },
      { image: img('ambiente/kat-tepih-2.jpg'), alt: 'Tepih Luxora me rrathë' },
      { image: img('ambiente/kat-tepih-3.jpg'), alt: 'Tepih Modern i mbështjellë' },
      { image: img('ambiente/kat-tepih-4.jpg'), alt: 'Tepih Ecoloop' },
    ],
    href: '#produktet',
    cta: 'Eksploro tepihët',
    tags: ['Luxora', 'Nisantas', 'Forma', 'Amore', 'Nazende', 'Humayun', 'Ecoloop', 'Modern', 'Tuana', 'Ipekçe'],
  },
  {
    id: 'perde',
    title: 'Perde & roleta',
    text: 'Perde tyl dhe perde të trasha që i qepim sipas masave dhe i montojmë vetë, si dhe roleta zebra e vertikale.',
    images: [
      { image: img('ambiente/kat-perde-1.jpg'), alt: 'Perde jeshile kadife me tyl' },
      { image: img('ambiente/kat-perde-2.jpg'), alt: 'Pëlhurë perdeje me teksturë' },
      { image: img('ambiente/kat-perde-3.jpg'), alt: 'Perde në ngjyra të ndryshme' },
      { image: img('ambiente/kat-perde-4.jpg'), alt: 'Perde dekorative me tyl të qëndisur' },
    ],
    href: '#produktet',
    cta: 'Eksploro perdet',
    tags: ['Tyl', 'Perde të trasha', 'Roleta zebra', 'Roleta vertikale', 'Me porosi'],
  },
];

/**
 * Produktet e përzgjedhura – produkte reale të VALI HOME (nga Facebook).
 * Struktura ndjek modelin nga dokumenti 05. Materiali, madhësia dhe çmimi
 * nuk shfaqen derisa të jepen nga VALI HOME ("Kërko ofertë").
 */
const product = (id, slug, name, category, collection, alt) => ({
  id,
  slug,
  name,
  category,
  collection,
  image: img(`produkte/${slug}.jpg`),
  alt,
});

export const featuredProducts = [
  product(1, 'tepih-luxora', 'Tepih Luxora', 'tepih', 'Luxora', 'Tepih Luxora me forma organike në një sallon të ndritshëm'),
  product(2, 'tepih-amore', 'Tepih Amore', 'tepih', 'Amore', 'Tepih Amore me vija organike në tone gri'),
  product(3, 'tepih-forma', 'Tepih Forma', 'tepih', 'Forma', 'Tepih Forma në tone të çelëta krem'),
  product(4, 'tepih-nazende', 'Tepih Nazende', 'tepih', 'Nazende', 'Tepih Nazende në tone krem me bordurë'),
  product(5, 'tepih-modern', 'Tepih Modern', 'tepih', 'Modern', 'Tepih Modern në tone gri dhe portokalli'),
  product(6, 'tepih-ecoloop', 'Tepih Ecoloop', 'tepih', 'Ecoloop', 'Tepih Ecoloop në tone natyrale bezhë'),
  product(7, 'tepih-banjo-ipekce', 'Tepih banjoje Ipekçe', 'tepih', 'Ipekçe Home', 'Tepihë banjoje Ipekçe në disa ngjyra'),
  product(8, 'jastek-terra', 'Jastëk Terra', 'jastek', 'Terra', 'Jastëkë dekorativë Terra në jeshile, bezhë dhe gri'),
  product(9, 'perde-tyl', 'Perde tyl', 'perde', null, 'Perde tyl e bardhë në një dhomë'),
  product(10, 'perde-te-trasha', 'Perde të trasha', 'perde', null, 'Perde të trasha bezhë të kombinuara me tyl të bardhë'),
  product(11, 'roleta-zebra', 'Roleta zebra', 'roleta', null, 'Roleta zebra gri në një zyrë'),
  product(12, 'roleta-vertikale', 'Roleta vertikale', 'roleta', null, 'Roleta vertikale bezhë në një zyrë'),
];

export const categoryLabels = {
  tepih: 'Tepih',
  perde: 'Perde',
  roleta: 'Roleta',
  jastek: 'Jastëk',
};

export const productFilters = [
  { id: 'all', label: 'Të gjitha' },
  { id: 'tepih', label: 'Tepihë' },
  { id: 'perde', label: 'Perde' },
  { id: 'roleta', label: 'Roleta' },
  { id: 'jastek', label: 'Jastëkë' },
];

/** Seksioni inspirues: "Shop the look" + "Zgjedh sipas ambientit". */
export const inspiration = {
  eyebrow: 'Punime reale',
  title: 'Gjej stilin për hapësirën tënde',
  text: 'Këto fotografi janë bërë në ambiente reale, pas vendosjes së perdeve dhe tepihëve nga VALI HOME. Kliko pikën në fotografi për të parë produktin.',
  roomsTitle: 'Sipas ambientit',
  roomsText: 'Perde dhe roleta të vendosura nga ne në shtëpi, zyre dhe lokale.',
  badge: 'Pas vendosjes',
  look: {
    image: img('ambiente/look.jpg'),
    alt: 'Sallon me perde tyl dhe tepih, pas vendosjes nga VALI HOME',
    hotspots: [{ id: 'h1', x: 48, y: 24, productId: 9 }],
  },
  rooms: [
    { id: 'sallon', label: 'Sallon', image: img('ambiente/dhoma-sallon.jpg'), alt: 'Dhomë ndenjjeje me perde tyl të vendosura nga VALI HOME' },
    { id: 'zyre', label: 'Zyrë', image: img('ambiente/dhoma-zyre.jpg'), alt: 'Zyrë me perde tyl të vendosura nga VALI HOME' },
    { id: 'lokal', label: 'Lokal', image: img('ambiente/dhoma-lokal.jpg'), alt: 'Lokal me roleta zebra të vendosura nga VALI HOME' },
    { id: 'shkolle', label: 'Shkollë', image: img('ambiente/dhoma-shkolle.jpg'), alt: 'Klasë me perde të vendosura nga VALI HOME' },
  ],
};

/** "Pse VALI HOME?" – shërbime të konfirmuara nga VALI HOME. */
export const whyUs = {
  eyebrow: 'Pse VALI HOME?',
  title: 'Më shumë se një dyqan – një partner për shtëpinë tënde',
  text: 'Nga zgjedhja e tepihut deri te matja, qepja dhe montimi i perdeve – kujdesemi për gjithçka.',
  items: [
    {
      icon: 'swatch',
      title: 'Koleksione të shumta',
      text: 'Nga Luxora e Nisantas te Humayun dhe Ecoloop – tepihë modernë dhe klasikë, perde, roleta dhe jastëkë dekorativë.',
      placeholder: false,
    },
    {
      icon: 'needle',
      title: 'Perde me porosi',
      text: 'Vijmë në shtëpi për t’i marrë masat dhe i qepim vetë perdet sipas tyre.',
      placeholder: false,
    },
    {
      icon: 'ruler',
      title: 'Montim',
      text: 'Perdet dhe roletat i montojmë ne – ju i gjeni gati në vend.',
      placeholder: false,
    },
    {
      icon: 'chat',
      title: 'Këshillim personal',
      text: 'Ju ndihmojmë të zgjidhni ngjyrat, materialet dhe kombinimet e duhura për ambientin tuaj.',
      placeholder: false,
    },
  ],
};

/** Galeria e projekteve – punime reale të VALI HOME (nga Facebook). */
const project = (id, file, title, room, alt) => ({ id, title, room, image: img(`projekte/${file}.jpg`), alt });

export const projects = {
  eyebrow: 'Projektet tona',
  title: 'Ambiente të realizuara',
  text: 'Disa nga perdet dhe roletat e vendosura nga VALI HOME në shtëpi, zyre dhe objekte.',
  items: [
    project('p1', 'perde-tyl-dhome-gjumi', 'Perde tyl', 'Dhomë gjumi', 'Perde tyl e bardhë në një dhomë gjumi'),
    project('p2', 'perde-jeshile', 'Perde të trasha dhe tyl', 'Dhomë', 'Perde jeshile kadife me tyl të bardhë'),
    project('p3', 'roleta-zebra-lokal', 'Roleta zebra', 'Lokal', 'Roleta zebra në një lokal'),
    project('p4', 'perde-dekorative-tyl', 'Perde dekorative', 'Sallon', 'Perde dekorative kafe me tyl të qëndisur'),
    project('p5', 'perde-tyl-zyre', 'Perde tyl', 'Zyrë', 'Perde tyl në një zyrë'),
    project('p6', 'roleta-vertikale-zyre', 'Roleta vertikale', 'Zyrë', 'Roleta vertikale bezhë në një zyrë'),
    project('p7', 'perde-klase', 'Perde', 'Klasë', 'Perde bezhë dhe të kuqe në një klasë'),
    project('p8', 'perde-tyl-dhome', 'Perde tyl', 'Dhomë', 'Perde tyl në një dhomë gjumi'),
  ],
};

export const contactCta = {
  eyebrow: 'Kërko ofertë',
  title: 'Le ta krijojmë së bashku ambientin tënd',
  text: 'Na trego çfarë kërkon – tepih, perde apo një zgjidhje të plotë për dhomën – dhe do të të kontaktojmë.',
  productOptions: ['Tepih', 'Perde', 'Roleta', 'Jastëk', 'Tjetër'],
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
        { label: 'Rreth nesh', href: 'about.html' },
        { label: 'Pse ne', href: '#pse-vali-home' },
        { label: 'Kontakti', href: '#kontakti' },
      ],
    },
  ],
};
