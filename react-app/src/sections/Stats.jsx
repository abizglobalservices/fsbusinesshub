import { useEffect, useRef, useState } from 'react';

function CountUp({ target, suffix }) {
  const ref = useRef(null);
  const [value, setValue] = useState(target);
  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let raf = 0;
    let started = false;
    const animate = () => {
      if (started) return;
      started = true;
      if (reduceMotion) { setValue(target); return; }
      let start = null;
      const duration = 1600;
      const step = (ts) => {
        if (!start) start = ts;
        const p = Math.min((ts - start) / duration, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        setValue(Math.max(1, Math.round(target * eased)));
        if (p < 1) raf = requestAnimationFrame(step);
        else setValue(target);
      };
      raf = requestAnimationFrame(step);
    };
    let obs = null;
    if ('IntersectionObserver' in window) {
      obs = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting) { animate(); obs.disconnect(); }
      }, { threshold: 0.5 });
      obs.observe(el);
    } else {
      animate();
    }
    return () => { cancelAnimationFrame(raf); if (obs) obs.disconnect(); };
  }, [target]);
  return (
    <h3 ref={ref} data-count={target} data-suffix={suffix}>
      {value.toLocaleString('en-US')}{suffix}
    </h3>
  );
}

export default function Stats() {
  return (
    <section className="stats-section">
      <div className="container">
        <div className="stat-item"><CountUp target={10} suffix="+" /><p>Years Experience</p></div>
        <div className="stat-item"><CountUp target={5000} suffix="+" /><p>Happy Clients</p></div>
        <div className="stat-item"><CountUp target={100} suffix="%" /><p>Satisfaction</p></div>
        <div className="stat-item"><h3>24/7</h3><p>Support</p></div>
      </div>
    </section>
  );
}
