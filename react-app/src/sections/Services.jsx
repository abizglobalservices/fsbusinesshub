import { useCallback, useEffect, useRef, useState } from 'react';
import { services, waLink } from '../data/siteData.js';

/* Services slider: 6 cards, autoplay 5s + loop on desktop (same
   visible behaviour as the original Swiper setup), swipe/drag to
   move; on phones the cards stack vertically (CSS). */
export default function Services() {
  const [index, setIndex] = useState(0);
  const [animate, setAnimate] = useState(true);
  const [isDesktop, setIsDesktop] = useState(
    () => typeof window !== 'undefined' && window.innerWidth > 768,
  );
  const timerRef = useRef(null);
  const dragRef = useRef(null);
  const count = services.length;

  const restart = useCallback(() => {
    clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setAnimate(true);
      setIndex((i) => i + 1);
    }, 5000);
  }, []);

  useEffect(() => {
    const onResize = () => setIsDesktop(window.innerWidth > 768);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => {
    if (!isDesktop) {
      clearInterval(timerRef.current);
      setIndex(0);
      return undefined;
    }
    restart();
    return () => clearInterval(timerRef.current);
  }, [isDesktop, restart]);

  const onTransitionEnd = () => {
    if (index >= count) {
      setAnimate(false);
      setIndex(0);
    }
  };

  const onPointerDown = (e) => { dragRef.current = e.clientX; };
  const onPointerUp = (e) => {
    if (dragRef.current == null || !isDesktop) return;
    const diff = e.clientX - dragRef.current;
    dragRef.current = null;
    if (Math.abs(diff) < 40) return;
    setAnimate(true);
    setIndex((i) => {
      const next = diff < 0 ? i + 1 : i - 1;
      return Math.max(0, Math.min(count, next));
    });
    restart();
  };

  const slides = [...services, services[0]];

  return (
    <section id="services" className="services-slider-section">
      <div className="container">
        <div
          className="services-slider-container swiper"
          style={{ overflow: 'hidden', paddingBottom: '50px' }}
          onPointerDown={onPointerDown}
          onPointerUp={onPointerUp}
        >
          <div
            className="swiper-wrapper"
            onTransitionEnd={onTransitionEnd}
            style={isDesktop ? {
              transform: `translateX(calc(${-index * 100}% - ${index * 30}px))`,
              transition: animate ? 'transform .45s ease' : 'none',
            } : undefined}
          >
            {slides.map((s, i) => (
              <div
                className={`swiper-slide${i === count ? ' swiper-slide-clone' : ''}`}
                key={`${s.titleB}-${i}`}
                aria-hidden={i === count || undefined}
              >
                <div className="modern-service-card">
                  <div className="modern-service-content">
                    <div className="modern-badge" style={s.badgeStyle}>
                      <i className={s.icon} style={s.iconStyle} /> {s.badge}
                    </div>
                    <h2 className="modern-service-title">{s.titleA} <span>{s.titleB}</span></h2>
                    <p className="modern-service-desc">{s.desc}</p>
                    <a href={waLink(s.wa)} className="modern-btn-primary">
                      <i className="fab fa-whatsapp" /> Apply Now
                    </a>
                  </div>
                  <div className="modern-service-image-container">
                    <img
                      src={s.img} width={s.imgW} height={s.imgH} alt={s.imgAlt}
                      className="modern-card-image" loading="lazy" decoding="async"
                    />
                  </div>
                  <div className="modern-service-features">
                    <div className="modern-features-box">
                      <h3>{s.listTitle}</h3>
                      <ul className="modern-feature-list">
                        {s.features.map((f) => (
                          <li className="modern-feature-item" key={f}>
                            <div className="modern-feature-icon"><i className="fas fa-check" /></div> {f}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="swiper-pagination services-swiper-pagination" style={{ display: 'none' }} hidden aria-hidden="true" />
      </div>
    </section>
  );
}
