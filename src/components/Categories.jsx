import { categories } from '../data/site';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';
import SmartImage from './SmartImage';
import Icon from './Icon';
import './Categories.css';

export default function Categories() {
  return (
    <section id="kategorite" className="section categories" aria-labelledby="categories-title">
      <div className="container">
        <SectionHeading
          id="categories-title"
          eyebrow="Kategoritë kryesore"
          title="Dy elemente që i japin jetë çdo dhome"
          align="center"
        />
        <div className="categories__grid">
          {categories.map((cat, i) => (
            <Reveal key={cat.id} as="article" delay={i * 150} className="category-card">
              <a href={cat.href} className="category-card__link" aria-label={`${cat.cta} – ${cat.title}`}>
                <div className="category-card__collage">
                  {cat.images.map((item) => (
                    <SmartImage key={item.image} src={item.image} alt={item.alt} className="category-card__image" />
                  ))}
                </div>
                <div className="category-card__body">
                  <span className="category-card__index">0{i + 1}</span>
                  <h3 className="category-card__title">{cat.title}</h3>
                  <p className="category-card__text">{cat.text}</p>
                  <ul className="category-card__tags" aria-label="Nënkategori">
                    {cat.tags.map((tag) => (
                      <li key={tag}>{tag}</li>
                    ))}
                  </ul>
                  <span className="category-card__cta">
                    {cat.cta}
                    <Icon name="arrow" size={18} />
                  </span>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
