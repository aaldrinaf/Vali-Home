import { categoryLabels } from '../data/site';
import SmartImage from './SmartImage';
import Icon from './Icon';

export default function ProductCard({ product, onInquire }) {
  const label = categoryLabels[product.category];
  return (
    <article className="product-card">
      <div className="product-card__media">
        <SmartImage src={product.image} alt={product.alt} className="product-card__image" />
        <span className="product-card__badge">{label}</span>
        <button type="button" className="product-card__quick" onClick={onInquire}>
          Pyet për çmim
          <Icon name="arrow" size={16} />
        </button>
      </div>
      <div className="product-card__body">
        <p className="product-card__meta">
          {product.collection ? `Koleksioni ${product.collection}` : label}
        </p>
        <h3 className="product-card__title">{product.name}</h3>
        <div className="product-card__footer">
          <span className="product-card__price">Kërko ofertë</span>
          <button type="button" className="product-card__ask" onClick={onInquire} aria-label={`Pyet për ${product.name}`}>
            <Icon name="arrow" size={16} />
          </button>
        </div>
      </div>
    </article>
  );
}
