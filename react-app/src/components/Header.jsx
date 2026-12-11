import { useEffect, useRef, useState } from 'react';
import logoHeader from '../assets/logo-header.webp';

const NAV = [
  ['#home', 'Home'], ['#visa-services', 'Permits'], ['#services', 'Services'],
  ['#packages', 'Packages'], ['#why-us', 'Why Us'], ['#testimonials', 'Reviews'],
];

/* Fixed header: shrinks on scroll, gold scroll-progress bar, mobile menu
   flush under the header at any height (top:100% in CSS). */
export default function Header() {
  const [open, setOpen] = useState(false);
  const [shrink, setShrink] = useState(false);
  const [shadow, setShadow] = useState(false);
  const progressRef = useRef(null);

  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement;
      const max = h.scrollHeight - h.clientHeight;
      const pct = max > 0 ? (h.scrollTop / max) * 100 : 0;
      if (progressRef.current) progressRef.current.style.width = `${pct}%`;
      setShrink(h.scrollTop > 80);
      setShadow(h.scrollTop > 50);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const barStyle = (i) => {
    if (!open) return undefined;
    if (i === 0) return { transform: 'rotate(-45deg) translate(-5px, 6px)' };
    if (i === 1) return { opacity: 0 };
    return { transform: 'rotate(45deg) translate(-5px, -6px)' };
  };

  return (
    <>
      <div id="scroll-progress" ref={progressRef} aria-hidden="true" />
      <header
        className={shrink ? 'shrink' : undefined}
        style={{ boxShadow: shadow ? '0 4px 10px rgba(0,0,0,0.1)' : '0 4px 6px rgba(0,0,0,0.1)' }}
      >
        <div className="container">
          <div className="logo">
            <img src={logoHeader} alt="FS Business Hub Logo" width="760" height="171" fetchPriority="high" />
          </div>
          <nav>
            <button
              className="menu-toggle" id="mobile-menu" type="button"
              aria-label="Open menu" aria-expanded={open} aria-controls="primary-nav"
              onClick={() => setOpen((v) => !v)}
            >
              {[0, 1, 2].map((i) => <span key={i} className="bar" style={barStyle(i)} />)}
            </button>
            <ul className={`nav-list${open ? ' active' : ''}`} id="primary-nav">
              {NAV.map(([href, label]) => (
                <li key={href}><a href={href} onClick={() => setOpen(false)}>{label}</a></li>
              ))}
              <li><a href="#contact-form" className="btn-primary" onClick={() => setOpen(false)}>Contact Us</a></li>
            </ul>
          </nav>
        </div>
      </header>
    </>
  );
}
