/**
 * Lidhjet ndërmjet faqeve.
 * Çdo faqe HTML ka atributin data-page në <html> (p.sh. "home", "about").
 * Lidhjet e ballinës ("#kontakti") në faqet e tjera kthehen në "index.html#kontakti".
 * Përdoren lidhje relative që faqja të punojë edhe kur hapet me dopio-klik.
 */
export const currentPage = () =>
  (typeof document !== 'undefined' && document.documentElement.dataset.page) || 'home';

export function href(target) {
  if (!target) return target;
  if (target.startsWith('#') && currentPage() !== 'home') return `index.html${target}`;
  return target;
}
