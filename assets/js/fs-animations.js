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

    /* ---------- 4. How-it-works stepper ---------- */
    var stepper = document.getElementById('how-it-works');
    if (stepper) {
      var steps = stepper.querySelectorAll('.how-step');
      if (reduceMotion || !('IntersectionObserver' in window)) {
        steps.forEach(function (s) { s.classList.add('step-visible'); });
        stepper.classList.add('steps-done');
      } else {
        var stepObs = new IntersectionObserver(function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              steps.forEach(function (s, i) {
                setTimeout(function () { s.classList.add('step-visible'); }, i * 220);
              });
              setTimeout(function () { stepper.classList.add('steps-done'); }, 500);
              stepObs.unobserve(entry.target);
            }
          });
        }, { threshold: 0.3 });
        stepObs.observe(stepper);
      }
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
        var R = 1.35;
        function latLonToVec(lat, lon, r) {
          var phi = (90 - lat) * Math.PI / 180;
          var theta = (lon + 180) * Math.PI / 180;
          return new THREE.Vector3(
            -r * Math.sin(phi) * Math.cos(theta),
            r * Math.cos(phi),
            r * Math.sin(phi) * Math.sin(theta)
          );
        }
        var size = globeWrap.clientWidth > 400 ? 320 : Math.max(260, (globeWrap.clientWidth || 320) - 32);
        var renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: true, alpha: true });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        renderer.setSize(size, size);
        var scene = new THREE.Scene();
        var camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
        camera.position.z = 3.6;
        var group = new THREE.Group();
        scene.add(group);
        // Wireframe sphere + faint solid sphere behind it
        var globe = new THREE.Mesh(
          new THREE.SphereGeometry(R, 28, 20),
          new THREE.MeshBasicMaterial({ color: 0x1a1a1a, wireframe: true, transparent: true, opacity: 0.28 })
        );
        group.add(globe);
        var inner = new THREE.Mesh(
          new THREE.SphereGeometry(R * 0.985, 28, 20),
          new THREE.MeshBasicMaterial({ color: 0x111111, transparent: true, opacity: 0.55 })
        );
        group.add(inner);
        // Surface dots for texture, cheap
        var dotGeo = new THREE.BufferGeometry();
        var dotPos = [];
        for (var i = 0; i < 700; i++) {
          var v = new THREE.Vector3().randomDirection().multiplyScalar(R * 1.002);
          dotPos.push(v.x, v.y, v.z);
        }
        dotGeo.setAttribute('position', new THREE.Float32BufferAttribute(dotPos, 3));
        group.add(new THREE.Points(dotGeo, new THREE.PointsMaterial({ color: 0x9a9a9a, size: 0.014 })));
        // Gold markers
        var markerMat = new THREE.MeshBasicMaterial({ color: 0xf7b731 });
        var markers = [];
        places.forEach(function (p) {
          var m = new THREE.Mesh(new THREE.SphereGeometry(0.045, 12, 12), markerMat);
          m.position.copy(latLonToVec(p.lat, p.lon, R * 1.01));
          m.userData.name = p.name;
          group.add(m); markers.push(m);
        });
        // UAE home marker, slightly larger, white
        var home = new THREE.Mesh(new THREE.SphereGeometry(0.06, 12, 12), new THREE.MeshBasicMaterial({ color: 0xffffff }));
        home.position.copy(latLonToVec(24.45, 54.38, R * 1.01));
        group.add(home);

        var visible = false, dragging = false, lastX = 0, lastY = 0, velX = 0;
        var rotY = 0.6, rotX = 0.15;
        function resize() {
          var s = globeWrap.clientWidth > 400 ? 320 : Math.max(260, (globeWrap.clientWidth || 320) - 32);
          renderer.setSize(s, s);
        }
        window.addEventListener('resize', resize);
        canvas.addEventListener('pointerdown', function (e) { dragging = true; lastX = e.clientX; lastY = e.clientY; canvas.setPointerCapture(e.pointerId); });
        canvas.addEventListener('pointermove', function (e) {
          if (!dragging) return;
          velX = (e.clientX - lastX) * 0.005;
          rotY += velX; rotX += (e.clientY - lastY) * 0.003;
          rotX = Math.max(-0.6, Math.min(0.6, rotX));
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
        chips.forEach(function (chip) {
          chip.addEventListener('click', function () {
            var lat = parseFloat(chip.getAttribute('data-lat'));
            var lon = parseFloat(chip.getAttribute('data-lon'));
            // Rotate the globe so the chosen place faces the camera (approx.)
            rotY = -((lon + 180) * Math.PI / 180) + Math.PI / 2;
            rotX = 0.15;
            chips.forEach(function (c) { c.classList.remove('active'); });
            chip.classList.add('active');
          });
        });
        function tick() {
          requestAnimationFrame(tick);
          if (!visible || document.hidden) return;
          if (!dragging && !reduceMotion) { rotY += 0.0022; velX *= 0.95; rotY += velX; }
          group.rotation.y = rotY;
          group.rotation.x = rotX;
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
