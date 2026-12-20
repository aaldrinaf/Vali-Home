/**
 * VALI HOME – përmbajtja e faqes "Rreth nesh" (about.html).
 * Tekstet në [kllapa katrore] dhe elementet me `placeholder: true` janë PLACEHOLDER:
 * zëvendësoji me historinë dhe vlerat reale të VALI HOME. Mos shto fakte që nuk janë të vërteta
 * (vite përvoje, numër klientësh, garanci, etj.).
 */
const img = (path) => `images/${path}`;

export const aboutHero = {
  eyebrow: 'Rreth nesh',
  title: 'VALI HOME',
  text: 'Tepihë, perde dhe dekorim enterieri në Vushtrri – për shtëpi që ndihen të ngrohta dhe elegante.',
};

export const story = {
  eyebrow: 'Historia jonë',
  title: 'Një dyqan i ndërtuar rreth shtëpisë',
  paragraphs: [
    '[Historia e VALI HOME: kur dhe si filloi biznesi, kush qëndron pas tij dhe çfarë ju motivon.]',
    '[Si ka ndryshuar oferta ndër vite dhe çfarë e dallon VALI HOME sot.]',
  ],
  image: img('ambiente/nazende.jpg'),
  alt: 'Tepih Nazende i VALI HOME',
  placeholder: true,
};

export const offer = {
  eyebrow: 'Çfarë ofrojmë',
  title: 'Gjithçka për tekstilet e shtëpisë tënde',
  items: [
    {
      id: 'tepihe',
      title: 'Tepihë',
      text: 'Koleksionet Luxora, Nisantas, Forma, Humayun, Ecoloop e të tjera – si dhe tepihë banjoje.',
      image: img('ambiente/luxora.jpg'),
      alt: 'Tepih Luxora me forma organike',
      href: '#kategorite',
    },
    {
      id: 'perde',
      title: 'Perde & roleta',
      text: 'Perde tyl dhe të trasha të qepura sipas masave, roleta zebra e vertikale – të gjitha me montim nga ne.',
      image: img('ambiente/kat-perde-1.jpg'),
      alt: 'Perde jeshile kadife me tyl të bardhë',
      href: '#kategorite',
    },
    {
      id: 'dekorim',
      title: 'Dekorim enterieri',
      text: 'Jastëkë dekorativë nga koleksioni Terra dhe kombinime tepihësh e perdesh për një ambient të plotë.',
      image: img('ambiente/terra.jpg'),
      alt: 'Jastëkë dekorativë Terra',
      href: '#inspirim',
    },
  ],
};

export const values = {
  eyebrow: 'Vlerat tona',
  title: 'Si punojmë',
  items: [
    { title: 'Cilësi', text: '[Si e zgjidhni mallin dhe çfarë standardesh ndiqni.]', placeholder: true },
    { title: 'Shërbim', text: '[Si kujdeseni për klientin para dhe pas blerjes.]', placeholder: true },
    { title: 'Këshillim', text: '[Si i ndihmoni klientët të zgjedhin ngjyrat, materialet dhe madhësitë.]', placeholder: true },
  ],
};

export const visit = {
  eyebrow: 'Na vizitoni',
  title: 'Ejani në dyqan',
  text: 'Shikoni nga afër materialet, ngjyrat dhe teksturat – dhe merrni ide për ambientin tuaj.',
  image: img('brand/dyqani.jpg'),
  alt: 'Dyqani VALI HOME – Tepiha & Perde – në Vushtrri',
};

export const aboutCta = {
  title: 'Gati për ta transformuar ambientin tënd?',
  text: 'Na shkruaj ose na telefono – të ndihmojmë të gjesh tepihun apo perden e duhur.',
};
