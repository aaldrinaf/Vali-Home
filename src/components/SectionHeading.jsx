import Reveal from './Reveal';

export default function SectionHeading({ eyebrow, title, text, align = 'left', id, light = false }) {
  return (
    <Reveal className={`section-heading section-heading--${align} ${light ? 'section-heading--light' : ''}`}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2 id={id} className="section-title">{title}</h2>
      {text && <p className="section-text">{text}</p>}
    </Reveal>
  );
}
