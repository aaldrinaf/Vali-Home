/** Logo tekstuale e përkohshme – zëvendësohet me logon zyrtare (SVG) të VALI HOME. */
export default function Logo({ className = '' }) {
  return (
    <a href="#top" className={`logo ${className}`.trim()} aria-label="VALI HOME – Ballina">
      <span className="logo__mark" aria-hidden="true">V</span>
      <span className="logo__text">
        <span className="logo__name">VALI</span>
        <span className="logo__sub">HOME</span>
      </span>
    </a>
  );
}
