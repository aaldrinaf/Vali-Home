import { FORM_ENDPOINT } from '../data/config';
import { company } from '../data/site';
import { buildInquiryText } from './validate';
import { whatsappLink } from './quote';

/**
 * Dërgon kërkesën. Kthen { ok, channel } ose hedh gabim.
 * channel: 'endpoint' | 'whatsapp' | 'email' | 'none'
 */
export async function submitInquiry(values) {
  const text = buildInquiryText(values);

  if (FORM_ENDPOINT) {
    const res = await fetch(FORM_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ ...values, _subject: 'Kërkesë për ofertë – VALI HOME' }),
    });
    if (!res.ok) throw new Error('Dërgimi dështoi');
    return { ok: true, channel: 'endpoint' };
  }

  const wa = whatsappLink(company.whatsapp, text);
  if (wa) {
    window.open(wa, '_blank', 'noopener');
    return { ok: true, channel: 'whatsapp' };
  }

  if (company.emailHref) {
    const subject = encodeURIComponent('Kërkesë për ofertë – VALI HOME');
    window.location.href = `${company.emailHref}?subject=${subject}&body=${encodeURIComponent(text)}`;
    return { ok: true, channel: 'email' };
  }

  // Asnjë kanal i konfiguruar ende (placeholder).
  return { ok: false, channel: 'none' };
}
