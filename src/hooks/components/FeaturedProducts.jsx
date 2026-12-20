import { useMemo, useState } from 'react';
import { featuredProducts, productFilters } from '../data/site';
import { requestQuote } from '../utils/quote';
import SectionHeading from './SectionHeading';
import ProductCard from './ProductCard';
import './FeaturedProducts.css';

export default function FeaturedProducts() {
  const [filter, setFilter] = useState('all');

  const visible = useMemo(
    () => (filter === 'all' ? featuredProducts : featuredProducts.filter((p) => p.category === filter)),
    [filter],
  );

  return (
    <section id="produktet" className="section products" aria-labelledby="products-title">
      <div className="container">
        <div className="products__head">
          <SectionHeading
            id="products-title"
            eyebrow="Të përzgjedhurat"
            title="Produktet e përzgjedhura"
            text="Një vështrim në tepihët dhe perdet që i rekomandojmë për ambiente moderne dhe të ngrohta."
          />
          <div className="filter-tabs" role="group" aria-label="Filtro produktet">
            {productFilters.map((f) => (
              <button
                key={f.id}
                type="button"
                className={`filter-tabs__btn ${filter === f.id ? 'is-active' : ''}`}
                aria-pressed={filter === f.id}
                onClick={() => setFilter(f.id)}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        <ul className="products__grid" aria-live="polite">
          {visible.map((product, i) => (
            <li key={product.id} className="products__item" style={{ '--i': i }}>
              <ProductCard product={product} onInquire={() => requestQuote(product)} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
