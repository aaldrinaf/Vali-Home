import { hero } from '../data/site';
import Icon from './Icon';
import './Hero.css';

export default function Hero() {
  return (
    <section id="top" className="hero" aria-labelledby="hero-title">
      <div className="hero__inner container">
        <div className="hero__content">
          <p className="eyebrow eyebrow--light hero__eyebrow">{hero.eyebrow}</p>
          <h1 id="hero-title" className="hero__title">
            {hero.title.split(' ').map((word, i) => (
              <span key={`${word}-${i}`} className="hero__word" style={{ '--w': i }}>
                {word}&nbsp;
              </span>
            ))}
          </h1>
          <p className="hero__text">{hero.text}</p>
          <div className="hero__actions">
            <a href={hero.primaryCta.href} className="btn btn--light">
              {hero.primaryCta.label}
              <Icon name="arrow" size={18} />
            </a>
            <a href={hero.secondaryCta.href} className="btn btn--outline-light">
              {hero.secondaryCta.label}
            </a>
          </div>
        </div>

        <div className="hero__mosaic">
          {hero.images.map((item, i) => (
            <figure key={item.image} className="hero__tile" style={{ '--t': i }}>
              <img
                src={item.image}
                alt={item.alt}
                loading={i < 2 ? 'eager' : 'lazy'}
                decoding="async"
              />
            </figure>
          ))}
        </div>
      </div>

      <a href="#kategorite" className="hero__scroll container">
        <span>Zbulo më shumë</span>
        <span className="hero__scroll-line" aria-hidden="true" />
      </a>
    </section>
  );
}
