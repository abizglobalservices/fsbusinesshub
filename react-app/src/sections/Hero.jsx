import { useCallback, useEffect, useRef, useState } from 'react';
import { heroSlides, waLink } from '../data/siteData.js';
import fsLogoWhite from '../assets/fs-logo-white.webp';

const DURATION = 3000;

/* 3-slide hero (Business Setup / Freelance Permit / Family Visa),
   3s per slide, crossfade + Ken Burns (CSS), dots with progress ring,
   pauses on hover / hidden tab, later slide photos load lazily. */
export default function Hero() {
  const [index, setIndex] = useState(0);
  const [loaded, setLoaded] = useState(() => new Set([0]));
  const [paused, setPaused] = useState(false);
  const timerRef = useRef(null);
  const remainingRef = useRef(DURATION);
  const startRef = useRef(0);
  const indexRef = useRef(0);
  const reduceMotion = useRef(
    typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );

  const ensureBg = useCallback((i) => {
    setLoaded((prev) => (prev.has(i) ? prev : new Set(prev).add(i)));
  }, []);

  const schedule = useCallback(() => {
    clearTimeout(timerRef.current);
    if (reduceMotion.current) return;
    startRef.current = Date.now();
    timerRef.current = setTimeout(() => showSlide(indexRef.current + 1), remainingRef.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const showSlide = useCallback((i) => {
    const next = (i + heroSlides.length) % heroSlides.length;
    indexRef.current = next;
    setIndex(next);
    ensureBg(next);
    if (!reduceMotion.current) {
      setTimeout(() => ensureBg((next + 1) % heroSlides.length), 1000);
    }
    remainingRef.current = DURATION;
    schedule();
  }, [ensureBg, schedule]);

  useEffect(() => {
    schedule();
    const onVis = () => {
      if (document.hidden) {
        remainingRef.current -= Date.now() - startRef.current;
        clearTimeout(timerRef.current);
        setPaused(true);
      } else {
        setPaused(false);
        schedule();
      }
    };
    document.addEventListener('visibilitychange', onVis);
    return () => { clearTimeout(timerRef.current); document.removeEventListener('visibilitychange', onVis); };
  }, [schedule]);

  const pause = () => {
    remainingRef.current -= Date.now() - startRef.current;
    clearTimeout(timerRef.current);
    setPaused(true);
  };
  const resume = () => { setPaused(false); schedule(); };

  return (
    <section id="home" className={`hero${paused ? ' paused' : ''}`}
      onMouseEnter={pause} onMouseLeave={resume}>
      <div className="hero-slider" aria-hidden="true">
        {heroSlides.map((s, i) => (
          <div
            key={s.label}
            className={`slide${i === index ? ' active' : ''}`}
            style={loaded.has(i) ? { backgroundImage: `url('${s.bg}')` } : undefined}
          />
        ))}
      </div>
      <div className="hero-logo-bg" aria-hidden="true">
        <img src={fsLogoWhite} alt="" className="hero-bg-logo" width="800" height="680" />
      </div>
      <div className="hero-overlay" />
      <div className="container hero-content">
        {heroSlides.map((s, i) => (
          <div key={s.label} className={`hero-slide-content${i === index ? ' active' : ''}`}>
            <h1>{s.title}</h1>
            <p>{s.text}</p>
            <div className="hero-btns">
              <a href={waLink(s.wa)} className="btn-primary" target="_blank" rel="noopener">Get a Free Consultation</a>
              <a href="#services" className="btn-secondary">Explore Services</a>
            </div>
          </div>
        ))}
      </div>
      <div className="hero-bottom">
        <p className="hero-trust">DED Licensed - 10+ Years Experience - 5,000+ Happy Clients - Dubai, UAE</p>
        <div className="hero-dots" role="tablist" aria-label="Hero slides">
          {heroSlides.map((s, i) => (
            <button
              key={s.label} type="button"
              className={`hero-dot${i === index ? ' active' : ''}`}
              role="tab" aria-selected={i === index} aria-label={s.label}
              onClick={() => showSlide(i)}
            >
              <span className="hero-dot-track">
                <svg className="hero-dot-ring" viewBox="0 0 24 24" aria-hidden="true">
                  <circle cx="12" cy="12" r="10" />
                </svg>
              </span>
              <span className="hero-dot-label">{s.label}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
