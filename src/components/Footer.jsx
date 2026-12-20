import { company, footer } from '../data/site';
import Logo from './Logo';
import Icon from './Icon';
import { href } from '../utils/links';
import './Footer.css';

const year = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__top">
        <div className="footer__brand">
          <Logo className="logo--light" />
          <p className="footer__tagline">{company.tagline}</p>
          <p className="footer__desc">{company.shortDescription}</p>
          <ul className="footer__socials" aria-label="Rrjetet sociale">
            {company.socials.map((s) => (
              <li key={s.id}>
                <a
                  href={s.url || '#'}
                  aria-label={s.url ? s.label : `${s.label} (së shpejti)`}
                  target={s.url ? '_blank' : undefined}
                  rel={s.url ? 'noopener noreferrer' : undefined}
                  onClick={s.url ? undefined : (e) => e.preventDefault()}
                  title={s.url ? s.label : `${s.label} – linku do të shtohet`}
                >
                  <Icon name={s.id} size={20} />
                </a>
              </li>
            ))}
          </ul>
        </div>

        {footer.columns.map((col) => (
          <nav key={col.title} className="footer__col" aria-label={col.title}>
            <h3 className="footer__heading">{col.title}</h3>
            <ul>
              {col.links.map((l) => (
                <li key={l.label}>
                  <a href={href(l.href)}>{l.label}</a>
                </li>
              ))}
            </ul>
          </nav>
        ))}

        <div className="footer__col">
          <h3 className="footer__heading">Kontakti</h3>
          <ul className="footer__contact">
            {company.phones.map((ph) => (
              <li key={ph.href}>
                <Icon name="phone" size={16} /> <a href={ph.href}>{ph.number}</a>
              </li>
            ))}
            {company.email && (
              <li><Icon name="mail" size={16} /> {company.email}</li>
            )}
            <li><Icon name="pin" size={16} /> {company.address}, {company.city}</li>
            {company.hours.map((h) => (
              <li key={h.days}><Icon name="clock" size={16} /> {h.days}: {h.time}</li>
            ))}
          </ul>
        </div>
      </div>

      <div className="footer__wordmark" aria-hidden="true">VALI HOME</div>

      <div className="container footer__bottom">
        <p>© {year} {company.name}. Të gjitha të drejtat e rezervuara.</p>
        <p className="footer__legal">
          <a href="#top">Politika e privatësisë</a>
          <span aria-hidden="true">·</span>
          <a href="#top" className="footer__totop">
            Kthehu lart <Icon name="arrow" size={14} className="rotate-up" />
          </a>
        </p>
      </div>
    </footer>
  );
}
