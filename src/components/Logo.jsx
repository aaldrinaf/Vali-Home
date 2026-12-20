import { currentPage } from '../utils/links';

/**
 * Logo e VALI HOME: emblema (public/images/brand/logo-mark.png, si maskë që merr ngjyrën e tekstit)
 * + emri. Për cilësi më të mirë, zëvendëso PNG-në me versionin origjinal/SVG të emblemës.
 */
export default function Logo({ className = '' }) {
  return (
    <a href={currentPage() === 'home' ? '#top' : 'index.html'} className={`logo ${className}`.trim()} aria-label="VALI HOME – Ballina">
      <span className="logo__mark" aria-hidden="true" />
      <span className="logo__text">
        <span className="logo__name">VALI</span>
        <span className="logo__sub">HOME</span>
      </span>
    </a>
  );
}
