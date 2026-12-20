import { useState } from 'react';
import { inspiration, featuredProducts, categoryLabels } from '../data/site';
import { requestQuote } from '../utils/quote';
import SectionHeading from './SectionHeading';
import SmartImage from './SmartImage';
import Reveal from './Reveal';
import Icon from './Icon';
import './Inspiration.css';

const byId = Object.fromEntries(featuredProducts.map((p) => [p.id, p]));

export default function Inspiration() {
  const [activeSpot, setActiveSpot] = useState(null);
  const { look, rooms } = inspiration;

  return (
    <section id="inspirim" className="section inspiration" aria-labelledby="inspiration-title">
      <div className="container">
        <div className="inspiration__intro">
          <SectionHeading
            id="inspiration-title"
            eyebrow={inspiration.eyebrow}
            title={inspiration.title}
            text={inspiration.text}
          />
        </div>

        <div className="inspiration__body">
        {/* Shop the look – pika interaktive mbi fotografi */}
        <Reveal className="look">
          <SmartImage src={look.image} alt={look.alt} className="look__image" />
          <span className="installed-badge">{inspiration.badge}</span>
          {look.hotspots.map((spot) => {
            const product = byId[spot.productId];
            if (!product) return null;
            const open = activeSpot === spot.id;
            const flip = spot.x > 60;
            return (
              <div
                key={spot.id}
                className={`hotspot ${open ? 'is-open' : ''} ${flip ? 'hotspot--flip' : ''}`}
                style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
              >
                <button
                  type="button"
                  className="hotspot__dot"
                  aria-expanded={open}
                  aria-label={`Shiko produktin: ${product.name}`}
                  onClick={() => setActiveSpot(open ? null : spot.id)}
                >
                  <Icon name="plus" size={16} strokeWidth={2} />
                </button>
                <div className="hotspot__card" role="dialog" aria-label={product.name} hidden={!open}>
                  <SmartImage src={product.image} alt="" className="hotspot__thumb" />
                  <div>
                    <p className="hotspot__cat">{categoryLabels[product.category]}</p>
                    <p className="hotspot__name">{product.name}</p>
                    <button type="button" className="link-arrow" onClick={() => requestQuote(product)}>
                      Pyet për çmim <Icon name="arrow" size={14} />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
          <p className="look__hint">
            <Icon name="plus" size={14} /> Kliko pikën për të parë produktin
          </p>
        </Reveal>

        {/* Zgjedh sipas ambientit */}
        <div id="ambientet" className="rooms">
          <Reveal className="rooms__head">
            <h3 className="rooms__title">{inspiration.roomsTitle}</h3>
            <p className="rooms__text">{inspiration.roomsText}</p>
          </Reveal>
          <ul className="rooms__grid">
            {rooms.map((room, i) => (
              <Reveal as="li" key={room.id} delay={i * 100} className="room-card">
                <a href="#projekte" className="room-card__link">
                  <SmartImage src={room.image} alt={room.alt} className="room-card__image" />
                  <span className="installed-badge installed-badge--sm">{inspiration.badge}</span>
                  <span className="room-card__label">
                    {room.label}
                    <Icon name="arrow" size={16} />
                  </span>
                </a>
              </Reveal>
            ))}
          </ul>
        </div>
        </div>
      </div>
    </section>
  );
}
