import { useEffect } from 'react';

/* Scroll reveal, ported from the original fs-animations.js + script.js:
   every section fades up (fs-reveal/fs-visible) and individual cards pop
   up (reveal/visible, gated on html.js-anim). Reduced motion: all shown. */
export default function useReveal() {
  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    document.documentElement.classList.add('js-anim');

    const sectionTargets = document.querySelectorAll(
      'section, footer .footer-grid, .disclaimer-card, .paperwork-card, .contact-grid',
    );
    sectionTargets.forEach((el) => el.classList.add('fs-reveal'));

    const cardTargets = document.querySelectorAll(
      '.section-header, .modern-service-card, .visa-card, .package-card, .stat-item, ' +
        '.contact-info-card, .contact-form-card, .special-offer-box, .disclaimer-box, .paperwork-card',
    );
    if (!reduceMotion) cardTargets.forEach((el) => el.classList.add('reveal'));

    if (reduceMotion || !('IntersectionObserver' in window)) {
      sectionTargets.forEach((el) => el.classList.add('fs-visible'));
      cardTargets.forEach((el) => el.classList.add('visible'));
      return undefined;
    }
    const sectionObs = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add('fs-visible'); sectionObs.unobserve(e.target); }
      }),
      { threshold: 0.08, rootMargin: '0px 0px -30px 0px' },
    );
    sectionTargets.forEach((el) => sectionObs.observe(el));

    const cardObs = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add('visible'); cardObs.unobserve(e.target); }
      }),
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
    );
    cardTargets.forEach((el) => cardObs.observe(el));

    return () => { sectionObs.disconnect(); cardObs.disconnect(); };
  }, []);
}
