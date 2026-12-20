/**
 * Lidh butonat "Pyet për çmim" me formularin e kontaktit:
 * dërgon një event me produktin dhe e çon përdoruesin te seksioni i kontaktit.
 */
export const QUOTE_EVENT = 'vali:request-quote';

export function requestQuote(product) {
  window.dispatchEvent(new CustomEvent(QUOTE_EVENT, { detail: product }));
  document.getElementById('kontakti')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

/** Ndërton linkun e WhatsApp me mesazh të para-plotësuar (vetëm nëse numri është vendosur). */
export function whatsappLink(number, message = '') {
  if (!number) return '';
  const text = message ? `?text=${encodeURIComponent(message)}` : '';
  return `https://wa.me/${number.replace(/\D/g, '')}${text}`;
}
