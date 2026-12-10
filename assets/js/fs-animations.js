/* FS Business Hub - animations and UI (v3, 2026-12-09)
   1. Scroll reveal for every section
   2. Stats counter (works with the existing data-count markup, does not double-run)
   3. Interactive 3D globe (Three.js, lazy, pauses off-screen)
   4. How-it-works stepper animation
   5. Testimonials slider (SAMPLE reviews only)
   6. Service card hover lift + image zoom (CSS, see style.css)
   7. Shrinking sticky header + scroll progress bar
   All guarded: if an element is missing, the rest still runs.
   Respects prefers-reduced-motion: content is shown, no auto motion.
*/
(function () {
  'use strict';
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function onReady(fn) {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fn);
    else fn();
  }

  onReady(function () {
    /* ---------- 7. Scroll progress bar + shrinking header ---------- */
    var progress = document.getElementById('scroll-progress');
    var header = document.querySelector('header');
    function onScroll() {
      var h = document.documentElement;
      var max = h.scrollHeight - h.clientHeight;
      var pct = max > 0 ? (h.scrollTop / max) * 100 : 0;
      if (progress) progress.style.width = pct + '%';
      if (header) header.classList.toggle('shrink', h.scrollTop > 80);
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    /* ---------- 1. Scroll reveal: every section fades up ---------- */
    var revealTargets = document.querySelectorAll(
      'section, footer .footer-grid, .disclaimer-card, .paperwork-card, .contact-grid'
    );
    revealTargets.forEach(function (el) { el.classList.add('fs-reveal'); });
    if (reduceMotion || !('IntersectionObserver' in window)) {
      revealTargets.forEach(function (el) { el.classList.add('fs-visible'); });
    } else {
      var revealObs = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('fs-visible');
            revealObs.unobserve(entry.target);
          }
        });
      }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });
      revealTargets.forEach(function (el) { revealObs.observe(el); });
    }

    /* ---------- 2. Stats counter ---------- */
    function formatNum(n) { return n.toLocaleString('en-US'); }
    function animateCount(el) {
      if (el.getAttribute('data-counted')) return;
      var target = parseInt(el.getAttribute('data-count'), 10);
      var suffix = el.getAttribute('data-suffix') || '';
      if (!target) return;
      el.setAttribute('data-counted', '1');
      if (reduceMotion) { el.textContent = formatNum(target) + suffix; return; }
      var start = null, duration = 1600;
      function step(ts) {
        if (!start) start = ts;
        var p = Math.min((ts - start) / duration, 1);
        var eased = 1 - Math.pow(1 - p, 3);
        el.textContent = formatNum(Math.max(1, Math.round(target * eased))) + suffix;
        if (p < 1) requestAnimationFrame(step);
        else el.textContent = formatNum(target) + suffix;
      }
      requestAnimationFrame(step);
    }
    var counters = document.querySelectorAll('.stat-item h3[data-count]');
    if ('IntersectionObserver' in window) {
      var countObs = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) { animateCount(entry.target); countObs.unobserve(entry.target); }
        });
      }, { threshold: 0.5 });
      counters.forEach(function (el) { countObs.observe(el); });
    } else {
      counters.forEach(animateCount);
    }

    /* ---------- 4. How-it-works stepper: vertical scroll timeline ---------- */
    /* Step 1 shows first. Each gold arrow draws itself top-to-bottom as
       the user scrolls down to it; only when an arrow is fully drawn does
       the next step appear, then the next arrow, then step 3. */
    var stepper = document.getElementById('how-it-works');
    if (stepper) {
      var steps = stepper.querySelectorAll('.how-step');
      var arrows = stepper.querySelectorAll('.how-arrow');
      function updateHow() {
        if (reduceMotion) {
          steps.forEach(function (st) { st.classList.add('step-visible'); });
          arrows.forEach(function (a) { a.style.setProperty('--draw', 1); a.classList.add('done'); });
          return;
        }
        var vh = window.innerHeight || 800;
        // Fail-safe: if the arrow divs are ever missing, or a step has
        // scrolled into view on its own, show it anyway. A step must
        // never stay invisible forever.
        steps.forEach(function (st) {
          if (st.getBoundingClientRect().top < vh * 0.85) st.classList.add('step-visible');
        });
        if (arrows.length === 0) {
          steps.forEach(function (st) { st.classList.add('step-visible'); });
          return;
        }
        arrows.forEach(function (a, i) {
          var r = a.getBoundingClientRect();
          var p = (vh * 0.85 - r.top) / (r.height * 1.2);
          p = Math.max(0, Math.min(1, p));
          a.style.setProperty('--draw', p.toFixed(3));
          if (p >= 1) { a.classList.add('done'); if (steps[i + 1]) steps[i + 1].classList.add('step-visible'); }
          else { a.classList.remove('done'); }
        });
        if (steps.length && arrows.length === 0) stepper.classList.add('steps-done');
      }
      var howTicking = false;
      function onHowScroll() {
        if (howTicking) return;
        howTicking = true;
        requestAnimationFrame(function () { updateHow(); howTicking = false; });
      }
      window.addEventListener('scroll', onHowScroll, { passive: true });
      window.addEventListener('resize', onHowScroll);
      updateHow();
    }

    /* ---------- 5. Testimonials slider (SAMPLE reviews only) ---------- */
    var tSlider = document.getElementById('testimonials-slider');
    if (tSlider) {
      var slides = Array.prototype.slice.call(tSlider.querySelectorAll('.testimonial-slide'));
      var dotsWrap = document.getElementById('testimonial-dots');
      var prevBtn = document.getElementById('testimonial-prev');
      var nextBtn = document.getElementById('testimonial-next');
      var idx = 0, timer = null;
      function show(i) {
        idx = (i + slides.length) % slides.length;
        slides.forEach(function (s, k) { s.classList.toggle('active', k === idx); });
        if (dotsWrap) {
          Array.prototype.forEach.call(dotsWrap.children, function (d, k) {
            d.classList.toggle('active', k === idx);
            d.setAttribute('aria-selected', k === idx ? 'true' : 'false');
          });
        }
      }
      function restart() {
        if (reduceMotion) return;
        clearInterval(timer);
        timer = setInterval(function () { show(idx + 1); }, 5000);
      }
      if (dotsWrap) {
        slides.forEach(function (_, k) {
          var b = document.createElement('button');
          b.type = 'button'; b.className = 'testimonial-dot' + (k === 0 ? ' active' : '');
          b.setAttribute('aria-label', 'Show review ' + (k + 1));
          b.addEventListener('click', function () { show(k); restart(); });
          dotsWrap.appendChild(b);
        });
      }
      if (prevBtn) prevBtn.addEventListener('click', function () { show(idx - 1); restart(); });
      if (nextBtn) nextBtn.addEventListener('click', function () { show(idx + 1); restart(); });
      tSlider.addEventListener('mouseenter', function () { clearInterval(timer); });
      tSlider.addEventListener('mouseleave', restart);
      show(0); restart();
    }

    /* ---------- 3. Interactive 3D globe (Three.js, lazy) ---------- */
    var globeWrap = document.getElementById('globe-wrap');
    var canvas = document.getElementById('globe-canvas');
    if (globeWrap && canvas) {
      var started = false;
      function initGlobe() {
        if (started || typeof THREE === 'undefined') {
          if (typeof THREE === 'undefined') globeWrap.classList.add('globe-fallback');
          return;
        }
        started = true;
        var places = [
          { name: 'Albania', lat: 41.15, lon: 20.17 },
          { name: 'Algeria', lat: 28.03, lon: 1.66 },
          { name: 'Australia', lat: -25.27, lon: 133.77 },
          { name: 'Bahrain', lat: 26.02, lon: 50.55 },
          { name: 'USA', lat: 37.09, lon: -95.71 },
          { name: 'UK', lat: 55.37, lon: -3.43 },
          { name: 'Canada', lat: 56.13, lon: -106.34 },
          { name: 'Schengen (Europe)', lat: 48.85, lon: 2.35 }
        ];
        var R = 1.12;
        function latLonToVec(lat, lon, r) {
          var phi = (90 - lat) * Math.PI / 180;
          var theta = (lon + 180) * Math.PI / 180;
          return new THREE.Vector3(
            -r * Math.sin(phi) * Math.cos(theta),
            r * Math.cos(phi),
            r * Math.sin(phi) * Math.sin(theta)
          );
        }
        var size = globeWrap.clientWidth > 400 ? 300 : Math.max(240, (globeWrap.clientWidth || 300) - 32);
        var renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: true, alpha: true });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        renderer.setSize(size, size);
        var scene = new THREE.Scene();
        var camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
        camera.position.z = 4.3;
        var group = new THREE.Group();
        scene.add(group);
        // Photorealistic Earth: NASA Blue Marble texture (public domain,
        // NASA Visible Earth, same source eChalk credits for its globe).
        // We do NOT copy eChalk's own files or code; this is our own
        // Three.js globe using the freely available NASA texture.
        var TEX = 'https://unpkg.com/three-globe/example/img/';
        var earthMat = new THREE.MeshPhongMaterial({ color: 0x223344, shininess: 12, specular: new THREE.Color(0x2a2a2a) });
        var globe = new THREE.Mesh(new THREE.SphereGeometry(R, 64, 48), earthMat);
        group.add(globe);
        var clouds = null;
        var loader = new THREE.TextureLoader();
        loader.setCrossOrigin('anonymous');
        function srgb(tex) { if (tex && THREE.SRGBColorSpace) tex.colorSpace = THREE.SRGBColorSpace; return tex; }
        loader.load(TEX + 'earth-blue-marble.jpg', function (tex) {
          earthMat.map = srgb(tex); earthMat.color.set(0xffffff); earthMat.needsUpdate = true;
        }, undefined, function () {
          // Texture failed: fall back to the old wireframe look, never blank.
          globe.material = new THREE.MeshBasicMaterial({ color: 0x1a1a1a, wireframe: true, transparent: true, opacity: 0.28 });
          globeWrap.classList.add('globe-fallback');
        });
        loader.load(TEX + 'earth-topology.png', function (tex) { earthMat.bumpMap = tex; earthMat.bumpScale = 0.05; earthMat.needsUpdate = true; });
        loader.load(TEX + 'earth-water.png', function (tex) { earthMat.specularMap = tex; earthMat.needsUpdate = true; });
        loader.load(TEX + 'earth-clouds.png', function (tex) {
          clouds = new THREE.Mesh(
            new THREE.SphereGeometry(R * 1.018, 48, 32),
            new THREE.MeshLambertMaterial({ map: srgb(tex), transparent: true, opacity: 0.45, depthWrite: false })
          );
          group.add(clouds);
        });
        // Sun light + soft fill so the night side is not pitch black.
        scene.add(new THREE.AmbientLight(0x7788aa, 0.85));
        var sun = new THREE.DirectionalLight(0xffffff, 1.5);
        sun.position.set(5, 2, 4);
        scene.add(sun);
        // Blue atmosphere glow (fresnel shader, back side).
        var atmo = new THREE.Mesh(
          new THREE.SphereGeometry(R * 1.18, 48, 32),
          new THREE.ShaderMaterial({
            vertexShader: 'varying vec3 vN; void main(){ vN = normalize(normalMatrix * normal); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
            fragmentShader: 'varying vec3 vN; void main(){ float i = pow(0.62 - dot(vN, vec3(0.0, 0.0, 1.0)), 3.0); gl_FragColor = vec4(0.35, 0.6, 1.0, 1.0) * i; }',
            blending: THREE.AdditiveBlending, side: THREE.BackSide, transparent: true
          })
        );
        scene.add(atmo);
        // Gold markers
        var markerMat = new THREE.MeshBasicMaterial({ color: 0xf7b731 });
        var markers = [];
        places.forEach(function (p) {
          var m = new THREE.Mesh(new THREE.SphereGeometry(0.05, 12, 12), markerMat);
          m.position.copy(latLonToVec(p.lat, p.lon, R * 1.03));
          m.userData.name = p.name; m.userData.lat = p.lat; m.userData.lon = p.lon;
          group.add(m); markers.push(m);
        });
        var labelEl = document.getElementById('globe-selected');
        var prices = { 'Albania': 'AED 850', 'Algeria': 'AED 550', 'Australia': 'AED 1,500', 'Bahrain': 'AED 450', 'USA': 'AED 950', 'UK': 'AED 850', 'Canada': 'AED 1,200', 'Schengen (Europe)': 'AED 650' };
        // UAE home marker, slightly larger, white
        var home = new THREE.Mesh(new THREE.SphereGeometry(0.065, 12, 12), new THREE.MeshBasicMaterial({ color: 0xffffff }));
        home.position.copy(latLonToVec(24.45, 54.38, R * 1.03));
        home.userData.name = 'UAE'; home.userData.lat = 24.45; home.userData.lon = 54.38; home.userData.home = true;
        group.add(home); markers.push(home);

        var visible = false, dragging = false, lastX = 0, lastY = 0, velX = 0;
        var rotY = 0.6, rotX = 0.15;
        function resize() {
          var s = globeWrap.clientWidth > 400 ? 300 : Math.max(240, (globeWrap.clientWidth || 300) - 32);
          renderer.setSize(s, s);
        }
        window.addEventListener('resize', resize);
        canvas.addEventListener('pointerdown', function (e) { animating = false; dragging = true; lastX = e.clientX; lastY = e.clientY; canvas.setPointerCapture(e.pointerId); });
        canvas.addEventListener('pointermove', function (e) {
          if (!dragging) return;
          velX = (e.clientX - lastX) * 0.005;
          rotY += velX; rotX += (e.clientY - lastY) * 0.003;
          rotX = Math.max(-1.1, Math.min(1.1, rotX));
          lastX = e.clientX; lastY = e.clientY;
        });
        function endDrag() { dragging = false; }
        canvas.addEventListener('pointerup', endDrag);
        canvas.addEventListener('pointercancel', endDrag);
        if ('IntersectionObserver' in window) {
          new IntersectionObserver(function (entries) {
            visible = entries[0].isIntersecting;
          }, { threshold: 0.05 }).observe(globeWrap);
        } else { visible = true; }
        document.addEventListener('visibilitychange', function () { visible = !document.hidden; });
        var chips = document.querySelectorAll('.globe-chip');
        var animating = false, targetRotY = 0.6, targetRotX = 0.15;
        var autoPauseUntil = 0;
        function selectPlace(name, lat, lon, isHome) {
          // Exact centring: rotate Y so the place's longitude faces the
          // camera, then tilt X by its latitude. (Three.js Euler order
          // XYZ applies Y first, then X, so this lands on the marker.)
          var v = latLonToVec(lat, lon, 1);
          targetRotY = Math.atan2(-v.x, v.z);
          targetRotX = lat * Math.PI / 180;
          animating = true; autoPauseUntil = Date.now() + 10000;
          markers.forEach(function (m) { m.scale.setScalar(m.userData.name === name ? 1.7 : 1); });
          if (labelEl) labelEl.textContent = isHome ? 'UAE \u00b7 Our home base' : (name + ' \u00b7 Visa from ' + (prices[name] || ''));
          chips.forEach(function (c) { c.classList.toggle('active', !isHome && c.textContent.trim() === (name === 'Schengen (Europe)' ? 'Schengen' : name)); });
        }
        chips.forEach(function (chip) {
          chip.addEventListener('click', function () {
            var lat = parseFloat(chip.getAttribute('data-lat'));
            var lon = parseFloat(chip.getAttribute('data-lon'));
            selectPlace(chip.textContent.trim() === 'Schengen' ? 'Schengen (Europe)' : chip.textContent.trim(), lat, lon, false);
          });
        });
        // Click a gold marker (not a drag): select it, show its name above.
        var raycaster = new THREE.Raycaster();
        var downX = 0, downY = 0;
        canvas.addEventListener('pointerdown', function (e) { downX = e.clientX; downY = e.clientY; });
        canvas.addEventListener('pointerup', function (e) {
          if (Math.abs(e.clientX - downX) > 6 || Math.abs(e.clientY - downY) > 6) return;
          var rect = canvas.getBoundingClientRect();
          var mx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
          var my = -((e.clientY - rect.top) / rect.height) * 2 + 1;
          raycaster.setFromCamera({ x: mx, y: my }, camera);
          var hits = raycaster.intersectObjects(markers);
          if (hits.length) {
            var m = hits[0].object;
            selectPlace(m.userData.name, m.userData.lat || (places.filter(function (p) { return p.name === m.userData.name; })[0] || {}).lat, m.userData.lon || (places.filter(function (p) { return p.name === m.userData.name; })[0] || {}).lon, !!m.userData.home);
          }
        });
        function tick() {
          requestAnimationFrame(tick);
          if (!visible || document.hidden) return;
          if (animating && !dragging) {
            var dY = targetRotY - rotY;
            dY = Math.atan2(Math.sin(dY), Math.cos(dY));
            rotY += dY * 0.12; rotX += (targetRotX - rotX) * 0.12;
            if (Math.abs(dY) < 0.005 && Math.abs(targetRotX - rotX) < 0.005) animating = false;
          } else if (!dragging && !reduceMotion && Date.now() > autoPauseUntil) { rotY += 0.0022; velX *= 0.95; rotY += velX; }
          group.rotation.y = rotY;
          group.rotation.x = rotX;
          if (clouds && !dragging && !reduceMotion) clouds.rotation.y += 0.0006;
          renderer.render(scene, camera);
        }
        resize();
        tick();
      }
      if (reduceMotion) {
        // Still show a static globe, no auto-rotation.
        initGlobe();
      } else if ('IntersectionObserver' in window) {
        var globeObs = new IntersectionObserver(function (entries) {
          if (entries[0].isIntersecting) { initGlobe(); globeObs.disconnect(); }
        }, { rootMargin: '200px' });
        globeObs.observe(globeWrap);
        // Fallback: init after 4s even if scrolling never happens.
        setTimeout(initGlobe, 4000);
      } else {
        initGlobe();
      }
    }
  });
})();
