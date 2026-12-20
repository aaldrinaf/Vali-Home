import { whyUs } from '../data/site';
import SectionHeading from './SectionHeading';
import Reveal from './Reveal';
import Icon from './Icon';
import PlaceholderTag from './PlaceholderTag';
import './WhyUs.css';

export default function WhyUs() {
  return (
    <section id="pse-vali-home" className="section why" aria-labelledby="why-title">
      <div className="container why__inner">
        <div className="why__intro">
          <SectionHeading id="why-title" eyebrow={whyUs.eyebrow} title={whyUs.title} text={whyUs.text} />
          <Reveal delay={150}>
            <a href="#kontakti" className="btn btn--dark">
              Rezervo një konsultë
              <Icon name="arrow" size={18} />
            </a>
          </Reveal>
        </div>
        <ul className="why__grid">
          {whyUs.items.map((item, i) => (
            <Reveal as="li" key={item.title} delay={i * 120} className="why-card">
              <span className="why-card__icon">
                <Icon name={item.icon} size={28} strokeWidth={1.25} />
              </span>
              <h3 className="why-card__title">
                {item.title} <PlaceholderTag show={item.placeholder} label="Konfirmo" />
              </h3>
              <p className="why-card__text">{item.text}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
