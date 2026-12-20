import { useState } from 'react';

/**
 * Imazh me lazy-loading, fade-in kur ngarkohet dhe sfond elegant
 * nëse fotografia nuk ngarkohet (p.sh. pa internet).
 */
export default function SmartImage({ src, alt, className = '', eager = false, sizes, ...rest }) {
  const [status, setStatus] = useState('loading');

  return (
    <span className={`smart-image is-${status} ${className}`.trim()}>
      {status !== 'error' && (
        <img
          src={src}
          alt={alt}
          loading={eager ? 'eager' : 'lazy'}
          fetchPriority={eager ? 'high' : undefined}
          decoding="async"
          sizes={sizes}
          onLoad={() => setStatus('loaded')}
          onError={() => setStatus('error')}
          {...rest}
        />
      )}
      {status === 'error' && (
        <span className="smart-image__fallback" role="img" aria-label={alt}>
          VALI HOME
        </span>
      )}
    </span>
  );
}
