import { useCallback, useEffect, useRef, useState } from 'react';
import { testimonials } from '../data/siteData.js';

/* Testimonials slider: auto-advance 5s, prev/next, dots,
   pause on hover, no auto-advance under reduced motion. */
export default function Testimonials() {
  const [idx, setIdx] = useState(0);
  const timerRef = useRef(null);
  const reduceMotion = useRef(
    typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );

  const show = useCallback((i) => {
    setIdx(((i % testimonials.length) + testimonials.length) % testimonials.length);
  }, []);

  const restart = useCallback(() => {
    if (reduceMotion.current) return;
    clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setIdx((prev) => (prev + 1) % testimonials.length);
    }, 5000);
  }, []);

  useEffect(() => {
    restart();
    return () => clearInterval(timerRef.current);
  }, [restart]);

  const go = (i) => { show(i); restart(); };

  return (
    <section id="testimonials" className="section testimonials-section">
      <div className="container">
        <div className="section-header">
          <h2>What Our Clients Say</h2>
          <p>Feedback from the businesses and families we help across the UAE.</p>
        </div>
        <div
          className="testimonials-slider" id="testimonials-slider"
          onMouseEnter={() => clearInterval(timerRef.current)}
          onMouseLeave={restart}
        >
          {testimonials.map((t, i) => (
            <div key={t.name} className={`testimonial-slide${i === idx ? ' active' : ''}`}>
              <div className="testimonial-stars" aria-label="5 out of 5 stars">&#9733;&#9733;&#9733;&#9733;&#9733;</div>
              <p className="testimonial-text">{t.text}</p>
              <p className="testimonial-name">{t.name}</p>
              <p className="testimonial-role">{t.role}</p>
            </div>
          ))}
        </div>
        <div className="testimonial-controls">
          <button type="button" className="nav-btn" aria-label="Previous review" onClick={() => go(idx - 1)}>
            <i className="fas fa-chevron-left" />
          </button>
          <div className="testimonial-dots" id="testimonial-dots">
            {testimonials.map((t, i) => (
              <button
                key={t.name} type="button"
                className={`testimonial-dot${i === idx ? ' active' : ''}`}
                aria-label={`Show review ${i + 1}`}
                aria-selected={i === idx}
                onClick={() => go(i)}
              />
            ))}
          </div>
          <button type="button" className="nav-btn" aria-label="Next review" onClick={() => go(idx + 1)}>
            <i className="fas fa-chevron-right" />
          </button>
        </div>
      </div>
    </section>
  );
}
