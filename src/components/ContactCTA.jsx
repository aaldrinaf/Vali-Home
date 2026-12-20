import { useEffect, useId, useRef, useState } from 'react';
import { company, contactCta } from '../data/site';
import { QUOTE_EVENT, whatsappLink } from '../utils/quote';
import { validateInquiry } from '../utils/validate';
import { submitInquiry } from '../utils/submitInquiry';
import SectionHeading from './SectionHeading';
import Reveal from './Reveal';
import Icon from './Icon';
import './ContactCTA.css';

const initial = {
  name: '',
  phone: '',
  email: '',
  product: '',
  dimensions: '',
  message: '',
  consent: false,
};

function FieldError({ id, message }) {
  if (!message) return null;
  return (
    <span id={id} className="form__error" role="alert">
      {message}
    </span>
  );
}

const categoryToOption = { tepih: 'Tepih', perde: 'Perde', roleta: 'Roleta', jastek: 'Jastëk' };

export default function ContactCTA() {
  const uid = useId();
  const [values, setValues] = useState(initial);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | success | error | unconfigured
  const formRef = useRef(null);

  // Plotëso formularin automatikisht kur klikohet "Pyet për çmim" te një produkt.
  useEffect(() => {
    const onQuote = (e) => {
      const p = e.detail;
      setValues((v) => ({
        ...v,
        product: categoryToOption[p.category] || 'Tjetër',
        message: `Përshëndetje, jam i/e interesuar për "${p.name}". Ju lutem më dërgoni më shumë informata dhe çmimin.`,
      }));
      setStatus('idle');
    };
    window.addEventListener(QUOTE_EVENT, onQuote);
    return () => window.removeEventListener(QUOTE_EVENT, onQuote);
  }, []);

  const update = (field) => (e) => {
    const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    setValues((v) => ({ ...v, [field]: value }));
    if (errors[field]) setErrors((err) => ({ ...err, [field]: undefined }));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    const found = validateInquiry(values);
    setErrors(found);
    if (Object.keys(found).length) {
      const first = formRef.current?.querySelector(`[name="${Object.keys(found)[0]}"]`);
      first?.focus();
      return;
    }
    setStatus('sending');
    try {
      const res = await submitInquiry(values);
      if (res.ok) {
        setStatus('success');
        setValues(initial);
      } else {
        setStatus('unconfigured');
      }
    } catch {
      setStatus('error');
    }
  };

  const field = (name) => ({
    id: `${uid}-${name}`,
    name,
    value: values[name],
    onChange: update(name),
    'aria-invalid': Boolean(errors[name]),
    'aria-describedby': errors[name] ? `${uid}-${name}-err` : undefined,
  });

  const wa = whatsappLink(company.whatsapp, 'Përshëndetje VALI HOME, kam një pyetje.');

  return (
    <section id="kontakti" className="section contact" aria-labelledby="contact-title">
      <div className="container contact__inner">
        <div className="contact__info">
          <SectionHeading
            id="contact-title"
            eyebrow={contactCta.eyebrow}
            title={contactCta.title}
            text={contactCta.text}
            light
          />
          <Reveal as="ul" className="contact__list" delay={120}>
            <li>
              <Icon name="phone" />
              <span className="contact__phones">
                {company.phones.map((ph) => (
                  <a key={ph.href} href={ph.href}>{ph.number}</a>
                ))}
              </span>
            </li>
            {company.email && (
              <li>
                <Icon name="mail" />
                {company.emailHref ? <a href={company.emailHref}>{company.email}</a> : <span>{company.email}</span>}
              </li>
            )}
            <li>
              <Icon name="pin" />
              {company.mapUrl ? (
                <a href={company.mapUrl} target="_blank" rel="noopener noreferrer">
                  {company.address}, {company.city}
                </a>
              ) : (
                <span>{company.address}, {company.city}</span>
              )}
            </li>
            <li>
              <Icon name="clock" />
              <span>{company.hours.map((h) => `${h.days}: ${h.time}`).join(' · ')}</span>
            </li>
          </Reveal>
          {wa && (
            <a href={wa} target="_blank" rel="noopener noreferrer" className="btn btn--outline-light">
              <Icon name="whatsapp" /> Shkruaj në WhatsApp
            </a>
          )}
        </div>

        <Reveal className="contact__card" delay={150}>
          {status === 'success' ? (
            <div className="form__success" role="status">
              <span className="form__success-icon" aria-hidden="true">✓</span>
              <h3>Faleminderit!</h3>
              <p>Kërkesa jote u dërgua. Do të të kontaktojmë sa më shpejt.</p>
              <button type="button" className="btn btn--dark" onClick={() => setStatus('idle')}>
                Dërgo një kërkesë tjetër
              </button>
            </div>
          ) : (
            <form ref={formRef} className="form" onSubmit={onSubmit} noValidate>
              <h3 className="form__title">Formulari i kërkesës</h3>
              <div className="form__row">
                <div className="form__field">
                  <label htmlFor={`${uid}-name`}>Emri dhe mbiemri *</label>
                  <input type="text" autoComplete="name" {...field('name')} />
                  <FieldError id={`${uid}-name-err`} message={errors.name} />
                </div>
                <div className="form__field">
                  <label htmlFor={`${uid}-phone`}>Telefoni *</label>
                  <input type="tel" autoComplete="tel" inputMode="tel" {...field('phone')} />
                  <FieldError id={`${uid}-phone-err`} message={errors.phone} />
                </div>
              </div>
              <div className="form__row">
                <div className="form__field">
                  <label htmlFor={`${uid}-email`}>Email (opsional)</label>
                  <input type="email" autoComplete="email" {...field('email')} />
                  <FieldError id={`${uid}-email-err`} message={errors.email} />
                </div>
                <div className="form__field">
                  <label htmlFor={`${uid}-product`}>Produkti *</label>
                  <select {...field('product')}>
                    <option value="">Zgjidh…</option>
                    {contactCta.productOptions.map((o) => (
                      <option key={o} value={o}>{o}</option>
                    ))}
                  </select>
                  <FieldError id={`${uid}-product-err`} message={errors.product} />
                </div>
              </div>
              <div className="form__field">
                <label htmlFor={`${uid}-dimensions`}>Dimensionet (opsionale)</label>
                <input type="text" placeholder="p.sh. 200 × 300 cm ose gjerësia e dritares" {...field('dimensions')} />
              </div>
              <div className="form__field">
                <label htmlFor={`${uid}-message`}>Mesazhi *</label>
                <textarea rows={4} {...field('message')} />
                <FieldError id={`${uid}-message-err`} message={errors.message} />
              </div>
              <div className="form__field form__field--check">
                <input
                  type="checkbox"
                  id={`${uid}-consent`}
                  name="consent"
                  checked={values.consent}
                  onChange={update('consent')}
                  aria-invalid={Boolean(errors.consent)}
                  aria-describedby={errors.consent ? `${uid}-consent-err` : undefined}
                />
                <label htmlFor={`${uid}-consent`}>
                  Pajtohem që VALI HOME të më kontaktojë në lidhje me këtë kërkesë.
                </label>
                <FieldError id={`${uid}-consent-err`} message={errors.consent} />
              </div>

              {status === 'error' && (
                <p className="form__notice form__notice--error" role="alert">
                  Ndodhi një gabim gjatë dërgimit. Provo sërish ose na telefono.
                </p>
              )}
              {status === 'unconfigured' && (
                <p className="form__notice" role="alert">
                  Formulari është gati, por kanali i dërgimit ende nuk është lidhur
                  (WhatsApp). Ju lutem na kontaktoni në telefon.
                </p>
              )}

              <button type="submit" className="btn btn--dark btn--block" disabled={status === 'sending'}>
                {status === 'sending' ? 'Duke dërguar…' : 'Dërgo kërkesën'}
                {status !== 'sending' && <Icon name="arrow" size={18} />}
              </button>
            </form>
          )}
        </Reveal>
      </div>
    </section>
  );
}
