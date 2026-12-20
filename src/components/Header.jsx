import { useEffect, useState } from 'react';
import { navigation } from '../data/site';
import useScrolled from '../hooks/useScrolled';
import Logo from './Logo';
import Icon from './Icon';
import { currentPage, href } from '../utils/links';
import './Header.css';

export default function Header() {
  const scrolled = useScrolled(40);
  const page = currentPage();
  const [menuOpen, setMenuOpen] = useState(false);
  const [openSub, setOpenSub] = useState(null);

  // Blloko scroll-in e faqes kur menuja mobile është e hapur; mbyll me Escape.
  useEffect(() => {
    document.body.classList.toggle('no-scroll', menuOpen);
    const onKey = (e) => e.key === 'Escape' && setMenuOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  const closeMenu = () => {
    setMenuOpen(false);
    setOpenSub(null);
  };

  return (
    <header className={`header ${scrolled || menuOpen ? 'header--solid' : ''}`}>
      <a href="#main" className="skip-link">Kalo te përmbajtja</a>
      <div className="header__announcement">
        <span>Tepihë dhe perde për çdo ambient</span>
        <span className="header__divider" aria-hidden="true">·</span>
        <a href={href('#kontakti')}>Kërko ofertë falas</a>
      </div>

      <div className="header__bar container">
        <Logo />

        <nav className="nav" aria-label="Navigimi kryesor">
          <ul className="nav__list">
            {navigation.map((item) => (
              <li key={item.label} className={`nav__item ${item.children ? 'has-dropdown' : ''}`}>
                <a
                  href={href(item.href)}
                  className={`nav__link ${item.page === page ? 'is-current' : ''}`}
                  aria-current={item.page === page ? 'page' : undefined}
                >
                  {item.label}
                  {item.children && <Icon name="chevron" size={14} />}
                </a>
                {item.children && (
                  <div className="dropdown">
                    <ul>
                      {item.children.map((child) => (
                        <li key={child.label}>
                          <a href={href(child.href)}>{child.label}</a>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </li>
            ))}
          </ul>
        </nav>

        <div className="header__actions">
          <a href={href('#kontakti')} className="btn btn--dark btn--sm header__cta">
            Na kontakto
          </a>
          <button
            type="button"
            className="header__burger"
            aria-label={menuOpen ? 'Mbyll menunë' : 'Hap menunë'}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((v) => !v)}
          >
            <Icon name={menuOpen ? 'close' : 'menu'} size={24} />
          </button>
        </div>
      </div>

      <div id="mobile-menu" className={`mobile-menu ${menuOpen ? 'is-open' : ''}`} hidden={!menuOpen}>
        <nav aria-label="Navigimi në celular">
          <ul>
            {navigation.map((item, i) => (
              <li key={item.label} style={{ '--i': i }}>
                {item.children ? (
                  <>
                    <button
                      type="button"
                      className="mobile-menu__link"
                      aria-expanded={openSub === item.label}
                      onClick={() => setOpenSub(openSub === item.label ? null : item.label)}
                    >
                      {item.label}
                      <Icon name="plus" size={18} className={openSub === item.label ? 'is-rotated' : ''} />
                    </button>
                    <ul className={`mobile-menu__sub ${openSub === item.label ? 'is-open' : ''}`}>
                      {item.children.map((child) => (
                        <li key={child.label}>
                          <a href={href(child.href)} onClick={closeMenu}>{child.label}</a>
                        </li>
                      ))}
                    </ul>
                  </>
                ) : (
                  <a href={href(item.href)} className="mobile-menu__link" onClick={closeMenu}>
                    {item.label}
                  </a>
                )}
              </li>
            ))}
          </ul>
        </nav>
        <a href={href('#kontakti')} className="btn btn--dark btn--block" onClick={closeMenu}>
          Na kontakto
        </a>
      </div>
    </header>
  );
}
