import { useEffect, useRef } from 'react';
import Globe from '../components/Globe.jsx';
import { countries, waLink } from '../data/siteData.js';

/* Visa Services: globe + 8 country cards. Card background photos
   lazy-load when near view (2.5s fallback), as in the original. */
export default function VisaServices() {
  const gridRef = useRef(null);

  useEffect(() => {
    const bgs = gridRef.current
      ? gridRef.current.querySelectorAll('.lazy-bg[data-bg]')
      : [];
    const loadBg = (el) => {
      if (!el.getAttribute('data-bg-loaded')) {
        el.style.backgroundImage = `url('${el.getAttribute('data-bg')}')`;
        el.setAttribute('data-bg-loaded', '1');
      }
    };
    let observer = null;
    if ('IntersectionObserver' in window) {
      observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) { loadBg(entry.target); observer.unobserve(entry.target); }
        });
      }, { rootMargin: '300px' });
      bgs.forEach((el) => observer.observe(el));
    }
    const t = setTimeout(() => bgs.forEach(loadBg), 2500);
    return () => { clearTimeout(t); if (observer) observer.disconnect(); };
  }, []);

  return (
    <section id="visa-services" className="section">
      <div className="container">
        <div className="section-header-row">
          <div className="section-header-text">
            <h2>Visa Services</h2>
            <p>Fast, reliable visa processing. We handle the paperwork.</p>
          </div>
          <a href="#visa-grid" className="view-all-link">View All Countries <i className="fas fa-arrow-right" /></a>
        </div>

        <Globe />

        <div className="visa-grid" id="visa-grid" ref={gridRef}>
          {countries.map((c) => (
            <div className="visa-card" key={c.name}>
              <div className="visa-img-container lazy-bg" data-bg={c.bg}>
                <img
                  className="flag" src={`https://flagcdn.com/w320/${c.flag}.png`}
                  alt={`${c.name} flag`} width="40" height="30" loading="lazy" decoding="async"
                />
                <div className="visa-badge">From AED {c.price}</div>
              </div>
              <div className="visa-content">
                <div className="visa-info-block">
                  <h3>{c.name} Visa</h3>
                  <span className="visa-sub-text">Tourist &amp; Business</span>
                </div>
                <div className="visa-footer">
                  <a href={waLink(`I'm interested in ${c.name} Visa`)} className="apply-link">
                    Apply <i className="fas fa-chevron-right" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
