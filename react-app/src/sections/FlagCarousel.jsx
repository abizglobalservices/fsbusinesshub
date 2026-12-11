import { useEffect, useRef } from 'react';
import { flags } from '../data/siteData.js';

/* 3D flag carousel: CSS spin, drag to rotate with momentum (ported). */
export default function FlagCarousel() {
  const containerRef = useRef(null);
  const trackRef = useRef(null);

  useEffect(() => {
    const carouselContainer = containerRef.current;
    const carouselTrack = trackRef.current;
    if (!carouselTrack || !carouselContainer) return undefined;
    let isDragging = false;
    let previousX = 0;
    let currentAngle = 0;
    let velocity = 0;
    let lastTime = 0;
    let momentumId = null;
    const friction = 0.96;
    const sensitivity = 0.35;

    function stopCSSAnimation() {
      const matrix = window.getComputedStyle(carouselTrack).transform;
      carouselTrack.style.animation = 'none';
      if (matrix && matrix !== 'none') {
        const values = matrix.split('(')[1].split(')')[0].split(',');
        if (values.length === 16) {
          currentAngle = Math.atan2(parseFloat(values[8]), parseFloat(values[0])) * (180 / Math.PI);
        }
      }
      carouselTrack.style.transform = `rotateY(${currentAngle}deg)`;
    }
    function resumeCSSAnimation() {
      carouselTrack.style.animation = '';
      carouselTrack.style.transform = '';
    }
    function applyMomentum() {
      if (Math.abs(velocity) < 0.1) { velocity = 0; momentumId = null; resumeCSSAnimation(); return; }
      currentAngle += velocity;
      velocity *= friction;
      carouselTrack.style.transform = `rotateY(${currentAngle}deg)`;
      momentumId = requestAnimationFrame(applyMomentum);
    }
    function onDragStart(e) {
      isDragging = true;
      if (momentumId) { cancelAnimationFrame(momentumId); momentumId = null; }
      stopCSSAnimation();
      previousX = e.type.includes('touch') ? e.touches[0].clientX : e.clientX;
      lastTime = Date.now();
      velocity = 0;
      carouselContainer.style.cursor = 'grabbing';
    }
    function onDragMove(e) {
      if (!isDragging) return;
      e.preventDefault();
      const x = e.type.includes('touch') ? e.touches[0].clientX : e.clientX;
      const diff = x - previousX;
      currentAngle += diff * sensitivity;
      carouselTrack.style.transform = `rotateY(${currentAngle}deg)`;
      velocity = diff * sensitivity;
      previousX = x;
      lastTime = Date.now();
    }
    function onDragEnd() {
      if (!isDragging) return;
      isDragging = false;
      carouselContainer.style.cursor = 'grab';
      if (Math.abs(velocity) > 0.5) momentumId = requestAnimationFrame(applyMomentum);
      else resumeCSSAnimation();
    }
    carouselContainer.addEventListener('mousedown', onDragStart);
    window.addEventListener('mousemove', onDragMove);
    window.addEventListener('mouseup', onDragEnd);
    carouselContainer.addEventListener('touchstart', onDragStart, { passive: true });
    window.addEventListener('touchmove', onDragMove, { passive: false });
    window.addEventListener('touchend', onDragEnd);
    return () => {
      carouselContainer.removeEventListener('mousedown', onDragStart);
      window.removeEventListener('mousemove', onDragMove);
      window.removeEventListener('mouseup', onDragEnd);
      carouselContainer.removeEventListener('touchstart', onDragStart);
      window.removeEventListener('touchmove', onDragMove);
      window.removeEventListener('touchend', onDragEnd);
      if (momentumId) cancelAnimationFrame(momentumId);
    };
  }, []);

  return (
    <section className="flag-carousel-section">
      <div className="carousel-container" ref={containerRef}>
        <div className="carousel-track" ref={trackRef}>
          {flags.map(([code, name], i) => (
            <div key={code} className="carousel-item" style={{ '--i': i + 1 }}>
              <img src={`https://flagcdn.com/w320/${code}.png`} alt={name} width="320" height="240" loading="lazy" decoding="async" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
