import SmartImage from './SmartImage';
import PlaceholderTag from './PlaceholderTag';
import Icon from './Icon';

const categoryLabel = { tepih: 'Tepih', perde: 'Perde' };

export default function ProductCard({ product, onInquire }) {
  return (
    <article className="product-card">
      <div className="product-card__media">
        <SmartImage src={product.image} alt={product.alt} className="product-card__image" />
        <span className="product-card__badge">{categoryLabel[product.category]}</span>
        <PlaceholderTag show={product.placeholder} label="Shembull" />
        <button type="button" className="product-card__quick" onClick={onInquire}>
          Pyet për çmim
          <Icon name="arrow" size={16} />
        </button>
      </div>
      <div className="product-card__body">
        <div className="product-card__meta">
          <span>{product.style}</span>
          <span aria-hidden="true">·</span>
          <span>{product.room.join(', ')}</span>
        </div>
        <h3 className="product-card__title">{product.name}</h3>
        <div className="product-card__footer">
          <span className="product-card__swatches" aria-label={`Ngjyra: ${product.colourLabel}`}>
            {product.colour.map((c) => (
              <span key={c} className="swatch" style={{ background: c }} aria-hidden="true" />
            ))}
            <span className="product-card__colour">{product.colourLabel}</span>
          </span>
          <span className="product-card__price">Kërko ofertë</span>
        </div>
      </div>
    </article>
  );
}
