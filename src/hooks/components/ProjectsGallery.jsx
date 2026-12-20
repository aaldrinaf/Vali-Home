import { useCallback, useEffect, useState } from 'react';
import { projects } from '../data/site';
import SectionHeading from './SectionHeading';
import SmartImage from './SmartImage';
import Reveal from './Reveal';
import Icon from './Icon';
import './ProjectsGallery.css';

export default function ProjectsGallery() {
  const [index, setIndex] = useState(null);
  const items = projects.items;
  const open = index !== null;

  const close = useCallback(() => setIndex(null), []);
  const step = useCallback(
    (dir) => setIndex((i) => (i === null ? i : (i + dir + items.length) % items.length)),
    [items.length],
  );

  useEffect(() => {
    if (!open) return undefined;
    document.body.classList.add('no-scroll');
    const onKey = (e) => {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowRight') step(1);
      if (e.key === 'ArrowLeft') step(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.classList.remove('no-scroll');
      window.removeEventListener('keydown', onKey);
    };
  }, [open, close, step]);

  const current = open ? items[index] : null;

  return (
    <section id="projekte" className="section projects" aria-labelledby="projects-title">
      <div className="container">
        <SectionHeading
          id="projects-title"
          eyebrow={projects.eyebrow}
          title={projects.title}
          text={projects.text}
          align="center"
        />
        <ul className="gallery">
          {items.map((item, i) => (
            <Reveal as="li" key={item.id} delay={(i % 3) * 120} className={`gallery__item gallery__item--${item.size}`}>
              <button type="button" className="gallery__btn" onClick={() => setIndex(i)} aria-label={`Hap fotografinë: ${item.alt}`}>
                <SmartImage src={item.image} alt={item.alt} className="gallery__image" />
                <span className="gallery__caption">
                  <span className="gallery__room">{item.room}</span>
                  <span className="gallery__title">{item.title}</span>
                </span>
                <span className="gallery__expand" aria-hidden="true">
                  <Icon name="expand" size={18} />
                </span>
              </button>
            </Reveal>
          ))}
        </ul>
      </div>

      {open && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={current.alt} onClick={close}>
          <button type="button" className="lightbox__close" onClick={close} aria-label="Mbyll" autoFocus>
            <Icon name="close" size={26} />
          </button>
          <button
            type="button"
            className="lightbox__nav lightbox__nav--prev"
            aria-label="Fotografia e mëparshme"
            onClick={(e) => { e.stopPropagation(); step(-1); }}
          >
            <Icon name="arrowLeft" size={24} />
          </button>
          <figure className="lightbox__figure" onClick={(e) => e.stopPropagation()}>
            <img key={current.id} src={current.image.replace(/w=\d+/, 'w=2000')} alt={current.alt} />
            <figcaption>
              <span>{current.room}</span> {current.title}
              <span className="lightbox__count">{index + 1} / {items.length}</span>
            </figcaption>
          </figure>
          <button
            type="button"
            className="lightbox__nav lightbox__nav--next"
            aria-label="Fotografia tjetër"
            onClick={(e) => { e.stopPropagation(); step(1); }}
          >
            <Icon name="arrow" size={24} />
          </button>
        </div>
      )}
    </section>
  );
}
