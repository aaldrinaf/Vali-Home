import Header from '../components/Header';
import Footer from '../components/Footer';
import FloatingContact from '../components/FloatingContact';
import Reveal from '../components/Reveal';
import SectionHeading from '../components/SectionHeading';
import SmartImage from '../components/SmartImage';
import PlaceholderTag from '../components/PlaceholderTag';
import Icon from '../components/Icon';
import { company } from '../data/site';
import { aboutHero, story, offer, values, visit, aboutCta } from '../data/about';
import { href } from '../utils/links';
import { whatsappLink } from '../utils/quote';
import './About.css';

export default function About() {
  const wa = whatsappLink(company.whatsapp, 'Përshëndetje VALI HOME, kam një pyetje.');

  return (
    <>
      <Header />
      <main id="main">
        {/* Hero i faqes */}
        <section id="top" className="page-hero">
          <div className="container page-hero__content">
            <nav className="breadcrumbs" aria-label="Ku ndodhesh">
              <a href="index.html">Ballina</a>
              <span aria-hidden="true">/</span>
              <span aria-current="page">Rreth nesh</span>
            </nav>
            <p className="eyebrow eyebrow--light">{aboutHero.eyebrow}</p>
            <h1 className="page-hero__title">{aboutHero.title}</h1>
            <p className="page-hero__text">{aboutHero.text}</p>
          </div>
        </section>

        {/* Historia */}
        <section className="section story" aria-labelledby="story-title">
          <div className="container story__inner">
            <Reveal className="story__media">
              <SmartImage src={story.image} alt={story.alt} className="story__image" />
            </Reveal>
            <div className="story__body">
              <SectionHeading id="story-title" eyebrow={story.eyebrow} title={story.title} />
              <Reveal delay={120}>
                <PlaceholderTag show={story.placeholder} label="Plotëso historinë" />
                {story.paragraphs.map((p) => (
                  <p key={p} className="story__text">{p}</p>
                ))}
              </Reveal>
            </div>
          </div>
        </section>

        {/* Çfarë ofrojmë */}
        <section className="section offer" aria-labelledby="offer-title">
          <div className="container">
            <SectionHeading id="offer-title" eyebrow={offer.eyebrow} title={offer.title} align="center" />
            <ul className="offer__grid">
              {offer.items.map((item, i) => (
                <Reveal as="li" key={item.id} delay={i * 120} className="offer-card">
                  <a href={href(item.href)} className="offer-card__link">
                    <SmartImage src={item.image} alt={item.alt} className="offer-card__image" />
                    <div className="offer-card__body">
                      <h3 className="offer-card__title">{item.title}</h3>
                      <p className="offer-card__text">{item.text}</p>
                      <span className="link-arrow">
                        Shiko më shumë <Icon name="arrow" size={14} />
                      </span>
                    </div>
                  </a>
                </Reveal>
              ))}
            </ul>
          </div>
        </section>

        {/* Vlerat */}
        <section className="section values" aria-labelledby="values-title">
          <div className="container">
            <SectionHeading id="values-title" eyebrow={values.eyebrow} title={values.title} />
            <ol className="values__list">
              {values.items.map((v, i) => (
                <Reveal as="li" key={v.title} delay={i * 120} className="value">
                  <span className="value__num">0{i + 1}</span>
                  <h3 className="value__title">
                    {v.title} <PlaceholderTag show={v.placeholder} label="Konfirmo" />
                  </h3>
                  <p className="value__text">{v.text}</p>
                </Reveal>
              ))}
            </ol>
          </div>
        </section>

        {/* Na vizitoni */}
        <section className="section visit" aria-labelledby="visit-title">
          <div className="container visit__inner">
            <div className="visit__info">
              <SectionHeading id="visit-title" eyebrow={visit.eyebrow} title={visit.title} text={visit.text} />
              <Reveal as="dl" className="visit__details" delay={100}>
                <div>
                  <dt><Icon name="pin" size={18} /> Adresa</dt>
                  <dd>{company.address}, {company.city}</dd>
                </div>
                <div>
                  <dt><Icon name="clock" size={18} /> Orari</dt>
                  {company.hours.map((h) => (
                    <dd key={h.days}>{h.days}: {h.time}</dd>
                  ))}
                </div>
                <div>
                  <dt><Icon name="phone" size={18} /> Telefoni</dt>
                  {company.phones.map((ph) => (
                    <dd key={ph.href}><a href={ph.href}>{ph.number}</a></dd>
                  ))}
                </div>
              </Reveal>
              <Reveal className="visit__actions" delay={200}>
                {company.mapUrl && (
                  <a href={company.mapUrl} target="_blank" rel="noopener noreferrer" className="btn btn--dark">
                    Hap në Google Maps <Icon name="arrow" size={18} />
                  </a>
                )}
                {wa && (
                  <a href={wa} target="_blank" rel="noopener noreferrer" className="btn btn--outline-dark">
                    <Icon name="whatsapp" /> WhatsApp
                  </a>
                )}
              </Reveal>
            </div>
            <Reveal className="visit__media" delay={150}>
              <SmartImage src={visit.image} alt={visit.alt} className="visit__image" />
            </Reveal>
          </div>
        </section>

        {/* CTA */}
        <section className="about-cta" aria-labelledby="about-cta-title">
          <Reveal className="container about-cta__inner">
            <h2 id="about-cta-title" className="about-cta__title">{aboutCta.title}</h2>
            <p className="about-cta__text">{aboutCta.text}</p>
            <div className="about-cta__actions">
              <a href={href('#kontakti')} className="btn btn--light">
                Kërko ofertë <Icon name="arrow" size={18} />
              </a>
              {company.phones[0] && (
                <a href={company.phones[0].href} className="btn btn--outline-light">
                  <Icon name="phone" size={18} /> {company.phones[0].number}
                </a>
              )}
            </div>
          </Reveal>
        </section>
      </main>
      <Footer />
      <FloatingContact />
    </>
  );
}
