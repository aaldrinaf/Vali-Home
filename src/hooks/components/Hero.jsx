import { useEffect, useState } from 'react';
import { hero } from '../data/site';
import Icon from './Icon';
import './Hero.css';

const SLIDE_MS = 6500;

export default function Hero() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const total = hero.slides.length;

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (paused || reduce || total < 2) return undefined;
    const t = setTimeout(() => setActive((a) => (a + 1) % total), SLIDE_MS);
    return () => clearTimeout(t);
  }, [active, paused, total]);

  return (
    <section
      id="top"
      className="hero"
      aria-roledescription="carousel"
      aria-label="Fotografi të ambienteve"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="hero__media">
        {hero.slides.map((slide, i) => (
          <div
            key={slide.image}
            className={`hero__slide ${i === active ? 'is-active' : ''}`}
            aria-hidden={i !== active}
          >
            <img
              src={slide.image}
              alt={slide.alt}
              loading={i === 0 ? 'eager' : 'lazy'}
              fetchPriority={i === 0 ? 'high' : undefined}
              decoding="async"
            />
          </div>
        ))}
        <div className="hero__overlay" />
      </div>

      <div className="hero__content container">
        <p className="eyebrow eyebrow--light hero__eyebrow">{hero.eyebrow}</p>
        <h1 className="hero__title">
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

      <div className="hero__controls container">
        <div className="hero__dots" role="tablist" aria-label="Zgjidh fotografinë">
          {hero.slides.map((slide, i) => (
            <button
              key={slide.image}
              type="button"
              role="tab"
              aria-selected={i === active}
              aria-label={`Fotografia ${i + 1} nga ${total}`}
              className={`hero__dot ${i === active ? 'is-active' : ''}`}
              onClick={() => setActive(i)}
            >
              <span style={{ animationDuration: `${SLIDE_MS}ms` }} />
            </button>
          ))}
        </div>
        <a href="#kategorite" className="hero__scroll">
          <span>Zbulo më shumë</span>
          <span className="hero__scroll-line" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
