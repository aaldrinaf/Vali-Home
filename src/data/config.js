/**
 * Konfigurimi i dërgimit të formularit të kontaktit.
 *
 * Opsioni A (i rekomanduar): vendos një endpoint (p.sh. Formspree, Web3Forms
 * ose backend-i juaj) që pranon POST me JSON. Mesazhet arrijnë në email.
 *
 * Opsioni B: nëse endpoint-i është bosh, formulari hap WhatsApp-in
 * (kur `company.whatsapp` është plotësuar) ose email-in (kur `company.emailHref` është plotësuar)
 * me mesazhin e para-plotësuar.
 */
export const FORM_ENDPOINT = ''; // p.sh. 'https://formspree.io/f/xxxxxxx'
