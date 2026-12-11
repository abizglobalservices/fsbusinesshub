import { Fragment, useEffect, useRef, useState } from 'react';

const STEPS = [
  ['1', 'Apply', 'Tell us what you need on WhatsApp or through the contact form. It takes a minute.'],
  ['2', 'Documents', 'We prepare, check and organise your documents and paperwork for you.'],
  ['3', 'Approval', 'We submit your application, follow up with the authorities and deliver your approval.'],
];

/* Vertical scroll timeline: step 1 first, each gold arrow draws
   top-to-bottom as the user scrolls, then the next step appears.
   Fail-safe kept: a step that has scrolled into view (or if the
   arrows were ever missing) is shown anyway, never hidden forever. */
export default function HowItWorks() {
  const sectionRef = useRef(null);
  const [visible, setVisible] = useState([false, false, false]);
  const [draw, setDraw] = useState([0, 0]);
  const [done, setDone] = useState([false, false]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return undefined;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) {
      setVisible([true, true, true]);
      setDraw([1, 1]);
      setDone([true, true]);
      return undefined;
    }
    const steps = section.querySelectorAll('.how-step');
    const arrows = section.querySelectorAll('.how-arrow');
    function updateHow() {
      const vh = window.innerHeight || 800;
      setVisible((prev) => {
        const next = [...prev];
        steps.forEach((st, i) => {
          if (st.getBoundingClientRect().top < vh * 0.85) next[i] = true;
        });
        if (arrows.length === 0) return [true, true, true];
        return next;
      });
      if (arrows.length === 0) return;
      const nextDraw = [0, 0];
      const nextDone = [false, false];
      arrows.forEach((a, i) => {
        const r = a.getBoundingClientRect();
        let p = (vh * 0.85 - r.top) / (r.height * 1.2);
        p = Math.max(0, Math.min(1, p));
        nextDraw[i] = Number(p.toFixed(3));
        if (p >= 1) {
          nextDone[i] = true;
          setVisible((prev) => {
            if (prev[i + 1]) return prev;
            const next = [...prev];
            next[i + 1] = true;
            return next;
          });
        }
      });
      setDraw(nextDraw);
      setDone(nextDone);
    }
    let ticking = false;
    function onScroll() {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => { updateHow(); ticking = false; });
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    updateHow();
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <section id="how-it-works" className="section how-section" ref={sectionRef}>
      <div className="container">
        <div className="section-header">
          <h2>How It Works</h2>
          <p>Three simple steps, we handle the rest.</p>
        </div>
        <div className="how-steps">
          {STEPS.map(([num, title, text], i) => (
            <Fragment key={num}>
              <div className={`how-step${visible[i] ? ' step-visible' : ''}`}>
                <div className="how-number">{num}</div>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
              {i < 2 && (
                <div
                  className={`how-arrow${done[i] ? ' done' : ''}`}
                  aria-hidden="true"
                  style={{ '--draw': draw[i] }}
                >
                  <span className="how-arrow-line"><span className="how-arrow-fill" /></span>
                  <span className="how-arrow-head" />
                </div>
              )}
            </Fragment>
          ))}
        </div>
      </div>
    </section>
  );
}
