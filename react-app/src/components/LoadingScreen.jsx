import { useEffect, useState } from 'react';

const LETTERS = ['F', 'S', ' ', 'B', 'U', 'S', 'I', 'N', 'E', 'S', 'S', ' ', 'H', 'U', 'B'];

/* Loading screen spelling FS BUSINESS HUB; hides fast (300ms), as before. */
export default function LoadingScreen() {
  const [hidden, setHidden] = useState(false);
  const [gone, setGone] = useState(false);
  useEffect(() => {
    let done = false;
    const hide = () => {
      if (done) return;
      done = true;
      setHidden(true);
      setTimeout(() => setGone(true), 350);
    };
    const t = setTimeout(hide, 300);
    window.addEventListener('load', hide);
    return () => { clearTimeout(t); window.removeEventListener('load', hide); };
  }, []);
  if (gone) return null;
  return (
    <div id="loadingScreen" className={`loading-screen${hidden ? ' hide' : ''}`}>
      <div className="loader-content">
        <div className="loader-text">
          {LETTERS.map((ch, i) => (
            <span key={i} className={ch === ' ' ? 'loader-space' : undefined} style={{ '--d': i }}>
              {ch === ' ' ? '' : ch}
            </span>
          ))}
        </div>
        <div className="loader-bar"><div className="loader-bar-fill" /></div>
      </div>
    </div>
  );
}
