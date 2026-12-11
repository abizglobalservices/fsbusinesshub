import { useEffect, useRef, useState } from 'react';
import { countries } from '../data/siteData.js';

const DEFAULT_LABEL = 'Drag the globe · tap a gold marker or a country below';

/* Photorealistic Three.js globe (NASA Blue Marble public-domain texture,
   own code). Three.js is lazy-loaded only when the section nears
   the viewport. Gold markers are clickable; country chips rotate the
   globe exactly to the marker and pause auto-rotate for 10s. */
export default function Globe() {
  const wrapRef = useRef(null);
  const canvasRef = useRef(null);
  const selectRef = useRef(null);
  const [label, setLabel] = useState(DEFAULT_LABEL);
  const [activeChip, setActiveChip] = useState(null);
  const [fallback, setFallback] = useState(false);

  useEffect(() => {
    const globeWrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!globeWrap || !canvas) return undefined;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let started = false;
    let disposed = false;
    let cleanup = null;

    async function initGlobe() {
      if (started || disposed) return;
      started = true;
      let THREE = window.THREE;
      if (!THREE) {
        // Lazy-load Three.js (same CDN build the original site used)
        // only when the globe section approaches the viewport.
        try {
          await new Promise((resolve, reject) => {
            const script = document.createElement('script');
            script.src = 'https://cdnjs.cloudflare.com/ajax/libs/three.js/0.152.2/three.min.js';
            script.onload = resolve;
            script.onerror = reject;
            document.head.appendChild(script);
          });
          THREE = window.THREE;
        } catch {
          setFallback(true);
          return;
        }
      }
      if (!THREE) { setFallback(true); return; }
      if (disposed) return;

      const places = countries.map((c) => ({
        name: c.globeName || c.name, chip: c.name, lat: c.lat, lon: c.lon, price: c.price,
      }));
      const R = 1.12;
      function latLonToVec(lat, lon, r) {
        const phi = (90 - lat) * Math.PI / 180;
        const theta = (lon + 180) * Math.PI / 180;
        return new THREE.Vector3(
          -r * Math.sin(phi) * Math.cos(theta),
          r * Math.cos(phi),
          r * Math.sin(phi) * Math.sin(theta),
        );
      }
      const size = globeWrap.clientWidth > 400 ? 300 : Math.max(240, (globeWrap.clientWidth || 300) - 32);
      const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(size, size);
      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
      camera.position.z = 4.3;
      const group = new THREE.Group();
      scene.add(group);

      // NASA Blue Marble texture (public domain, NASA Visible Earth).
      const TEX = 'https://unpkg.com/three-globe/example/img/';
      const earthMat = new THREE.MeshPhongMaterial({
        color: 0x223344, shininess: 12, specular: new THREE.Color(0x2a2a2a),
      });
      const globe = new THREE.Mesh(new THREE.SphereGeometry(R, 64, 48), earthMat);
      group.add(globe);
      let clouds = null;
      const loader = new THREE.TextureLoader();
      loader.setCrossOrigin('anonymous');
      const srgb = (tex) => {
        if (tex && THREE.SRGBColorSpace) tex.colorSpace = THREE.SRGBColorSpace;
        return tex;
      };
      loader.load(TEX + 'earth-blue-marble.jpg', (tex) => {
        earthMat.map = srgb(tex); earthMat.color.set(0xffffff); earthMat.needsUpdate = true;
      }, undefined, () => {
        // Texture failed: fall back to the wireframe look, never blank.
        globe.material = new THREE.MeshBasicMaterial({
          color: 0x1a1a1a, wireframe: true, transparent: true, opacity: 0.28,
        });
        setFallback(true);
      });
      loader.load(TEX + 'earth-topology.png', (tex) => {
        earthMat.bumpMap = tex; earthMat.bumpScale = 0.05; earthMat.needsUpdate = true;
      });
      loader.load(TEX + 'earth-water.png', (tex) => {
        earthMat.specularMap = tex; earthMat.needsUpdate = true;
      });
      loader.load(TEX + 'earth-clouds.png', (tex) => {
        clouds = new THREE.Mesh(
          new THREE.SphereGeometry(R * 1.018, 48, 32),
          new THREE.MeshLambertMaterial({ map: srgb(tex), transparent: true, opacity: 0.45, depthWrite: false }),
        );
        group.add(clouds);
      });

      scene.add(new THREE.AmbientLight(0x7788aa, 0.85));
      const sun = new THREE.DirectionalLight(0xffffff, 1.5);
      sun.position.set(5, 2, 4);
      scene.add(sun);

      const atmo = new THREE.Mesh(
        new THREE.SphereGeometry(R * 1.18, 48, 32),
        new THREE.ShaderMaterial({
          vertexShader: 'varying vec3 vN; void main(){ vN = normalize(normalMatrix * normal); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
          fragmentShader: 'varying vec3 vN; void main(){ float i = pow(0.62 - dot(vN, vec3(0.0, 0.0, 1.0)), 3.0); gl_FragColor = vec4(0.35, 0.6, 1.0, 1.0) * i; }',
          blending: THREE.AdditiveBlending, side: THREE.BackSide, transparent: true,
        }),
      );
      scene.add(atmo);

      const markerMat = new THREE.MeshBasicMaterial({ color: 0xf7b731 });
      const markers = [];
      places.forEach((p) => {
        const m = new THREE.Mesh(new THREE.SphereGeometry(0.05, 12, 12), markerMat);
        m.position.copy(latLonToVec(p.lat, p.lon, R * 1.03));
        m.userData = { name: p.name, chip: p.chip, lat: p.lat, lon: p.lon, price: p.price };
        group.add(m);
        markers.push(m);
      });
      const home = new THREE.Mesh(
        new THREE.SphereGeometry(0.065, 12, 12),
        new THREE.MeshBasicMaterial({ color: 0xffffff }),
      );
      home.position.copy(latLonToVec(24.45, 54.38, R * 1.03));
      home.userData = { name: 'UAE', lat: 24.45, lon: 54.38, home: true };
      group.add(home);
      markers.push(home);

      let visible = false;
      let dragging = false;
      let lastX = 0;
      let lastY = 0;
      let velX = 0;
      let rotY = 0.6;
      let rotX = 0.15;
      let animating = false;
      let targetRotY = 0.6;
      let targetRotX = 0.15;
      let autoPauseUntil = 0;
      let raf = 0;

      function resize() {
        const s = globeWrap.clientWidth > 400 ? 300 : Math.max(240, (globeWrap.clientWidth || 300) - 32);
        renderer.setSize(s, s);
      }
      window.addEventListener('resize', resize);

      function selectPlace(name, chip, lat, lon, price, isHome) {
        // Exact centring: rotate Y so the longitude faces the camera,
        // then tilt X by latitude (Euler XYZ applies Y first, then X).
        const v = latLonToVec(lat, lon, 1);
        targetRotY = Math.atan2(-v.x, v.z);
        targetRotX = lat * Math.PI / 180;
        animating = true;
        autoPauseUntil = Date.now() + 10000;
        markers.forEach((m) => m.scale.setScalar(m.userData.name === name ? 1.7 : 1));
        setLabel(isHome ? 'UAE · Our home base' : `${name} · Visa from AED ${price}`);
        setActiveChip(isHome ? null : chip);
      }
      selectRef.current = (c) => selectPlace(c.globeName || c.name, c.name, c.lat, c.lon, c.price, false);

      let downX = 0;
      let downY = 0;
      const onPointerDown = (e) => {
        animating = false; dragging = true;
        lastX = e.clientX; lastY = e.clientY;
        downX = e.clientX; downY = e.clientY;
        canvas.setPointerCapture(e.pointerId);
      };
      const onPointerMove = (e) => {
        if (!dragging) return;
        velX = (e.clientX - lastX) * 0.005;
        rotY += velX;
        rotX += (e.clientY - lastY) * 0.003;
        rotX = Math.max(-1.1, Math.min(1.1, rotX));
        lastX = e.clientX; lastY = e.clientY;
      };
      const raycaster = new THREE.Raycaster();
      const onPointerUp = (e) => {
        dragging = false;
        // Click a gold marker (not a drag): select it, show its name above.
        if (Math.abs(e.clientX - downX) > 6 || Math.abs(e.clientY - downY) > 6) return;
        const rect = canvas.getBoundingClientRect();
        const mx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        const my = -((e.clientY - rect.top) / rect.height) * 2 + 1;
        raycaster.setFromCamera({ x: mx, y: my }, camera);
        const hits = raycaster.intersectObjects(markers);
        if (hits.length) {
          const u = hits[0].object.userData;
          selectPlace(u.name, u.chip, u.lat, u.lon, u.price, !!u.home);
        }
      };
      const onPointerCancel = () => { dragging = false; };
      canvas.addEventListener('pointerdown', onPointerDown);
      canvas.addEventListener('pointermove', onPointerMove);
      canvas.addEventListener('pointerup', onPointerUp);
      canvas.addEventListener('pointercancel', onPointerCancel);

      let visObs = null;
      if ('IntersectionObserver' in window) {
        visObs = new IntersectionObserver((entries) => {
          visible = entries[0].isIntersecting;
        }, { threshold: 0.05 });
        visObs.observe(globeWrap);
      } else {
        visible = true;
      }
      const onVisChange = () => { visible = !document.hidden; };
      document.addEventListener('visibilitychange', onVisChange);

      function tick() {
        raf = requestAnimationFrame(tick);
        if (!visible || document.hidden) return;
        if (animating && !dragging) {
          let dY = targetRotY - rotY;
          dY = Math.atan2(Math.sin(dY), Math.cos(dY));
          rotY += dY * 0.12;
          rotX += (targetRotX - rotX) * 0.12;
          if (Math.abs(dY) < 0.005 && Math.abs(targetRotX - rotX) < 0.005) animating = false;
        } else if (!dragging && !reduceMotion && Date.now() > autoPauseUntil) {
          rotY += 0.0022;
          velX *= 0.95;
          rotY += velX;
        }
        group.rotation.y = rotY;
        group.rotation.x = rotX;
        if (clouds && !dragging && !reduceMotion) clouds.rotation.y += 0.0006;
        renderer.render(scene, camera);
      }
      resize();
      tick();

      cleanup = () => {
        cancelAnimationFrame(raf);
        window.removeEventListener('resize', resize);
        document.removeEventListener('visibilitychange', onVisChange);
        if (visObs) visObs.disconnect();
        canvas.removeEventListener('pointerdown', onPointerDown);
        canvas.removeEventListener('pointermove', onPointerMove);
        canvas.removeEventListener('pointerup', onPointerUp);
        canvas.removeEventListener('pointercancel', onPointerCancel);
        renderer.dispose();
        selectRef.current = null;
      };
    }

    let globeObs = null;
    let fallbackTimer = null;
    if (reduceMotion) {
      initGlobe();
    } else if ('IntersectionObserver' in window) {
      globeObs = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting) { initGlobe(); globeObs.disconnect(); }
      }, { rootMargin: '200px' });
      globeObs.observe(globeWrap);
      fallbackTimer = setTimeout(initGlobe, 4000);
    } else {
      initGlobe();
    }
    return () => {
      disposed = true;
      if (globeObs) globeObs.disconnect();
      if (fallbackTimer) clearTimeout(fallbackTimer);
      if (cleanup) cleanup();
    };
  }, []);

  return (
    <div className={`globe-wrap${fallback ? ' globe-fallback' : ''}`} id="globe-wrap" ref={wrapRef}>
      <div className="globe-canvas-holder">
        <div className="globe-selected" id="globe-selected">{label}</div>
        <canvas id="globe-canvas" ref={canvasRef} aria-label="Interactive 3D globe showing our visa countries" />
        <p className="globe-fallback-note">Interactive globe: drag to rotate. Tap a country below to find it.</p>
      </div>
      <div className="globe-side">
        <h3>Visas, worldwide</h3>
        <p>We process tourist and business visas for the countries below. Drag the globe or tap a country to find it.</p>
        <div className="globe-chips">
          {countries.map((c) => (
            <button
              key={c.name} type="button"
              className={`globe-chip${activeChip === c.name ? ' active' : ''}`}
              data-lat={c.lat} data-lon={c.lon}
              onClick={() => selectRef.current && selectRef.current(c)}
            >
              {c.name}
            </button>
          ))}
        </div>
        <p className="globe-home"><span className="globe-dot-white" /> White marker: UAE, our home base</p>
      </div>
    </div>
  );
}
