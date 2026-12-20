import { company } from '../data/site';
import { whatsappLink } from '../utils/quote';
import useScrolled from '../hooks/useScrolled';
import Icon from './Icon';

/** Butoni lundrues i WhatsApp-it – shfaqet vetëm kur numri është plotësuar. */
export default function FloatingContact() {
  const visible = useScrolled(500);
  const href = whatsappLink(company.whatsapp, 'Përshëndetje VALI HOME, kam një pyetje.');
  if (!href) return null;
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`floating-wa ${visible ? 'is-visible' : ''}`}
      aria-label="Na shkruani në WhatsApp"
    >
      <Icon name="whatsapp" size={26} />
    </a>
  );
}
