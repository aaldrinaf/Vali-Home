/** Validimi i formularit të kërkesës për ofertë. Kthen objekt me gabimet sipas fushës. */
export function validateInquiry(values) {
  const errors = {};
  if (!values.name.trim() || values.name.trim().length < 2) {
    errors.name = 'Shkruaj emrin tënd.';
  }
  const phone = values.phone.replace(/[\s()-]/g, '');
  if (!phone) {
    errors.phone = 'Shkruaj numrin e telefonit.';
  } else if (!/^\+?\d{8,15}$/.test(phone)) {
    errors.phone = 'Numri i telefonit nuk duket i saktë.';
  }
  if (values.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email.trim())) {
    errors.email = 'Adresa e email-it nuk është e saktë.';
  }
  if (!values.product) {
    errors.product = 'Zgjidh produktin që të intereson.';
  }
  if (!values.message.trim() || values.message.trim().length < 10) {
    errors.message = 'Shkruaj një mesazh të shkurtër (të paktën 10 shkronja).';
  }
  if (!values.consent) {
    errors.consent = 'Duhet të pajtohesh që të të kontaktojmë.';
  }
  return errors;
}

export function buildInquiryText(values) {
  return [
    'Kërkesë për ofertë – VALI HOME',
    `Emri: ${values.name}`,
    `Telefoni: ${values.phone}`,
    values.email && `Email: ${values.email}`,
    `Produkti: ${values.product}`,
    values.dimensions && `Dimensionet: ${values.dimensions}`,
    `Mesazhi: ${values.message}`,
  ]
    .filter(Boolean)
    .join('\n');
}
