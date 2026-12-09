document.addEventListener('DOMContentLoaded', function () {
    // ---------------------------------------------------------
    // Loading Screen — Hide after page fully loads
    // ---------------------------------------------------------
    // Loading Screen — hide fast: no forced 2s wait, never wait for window load.
    // (v2: the old code waited for window 'load' + a 2000ms minimum + 600ms fade,
    // so visitors stared at the loader while every image and CDN file downloaded.)
    const loadingScreen = document.getElementById('loadingScreen');
    if (loadingScreen) {
        let loaderHidden = false;
        const hideLoader = function () {
            if (loaderHidden) return;
            loaderHidden = true;
            loadingScreen.classList.add('hide');
            setTimeout(function () {
                if (loadingScreen.parentNode) loadingScreen.remove();
            }, 350);
        };
        setTimeout(hideLoader, 300);
        window.addEventListener('load', hideLoader);
    }

    // ---------------------------------------------------------
    // Mobile Menu Toggle
    // ---------------------------------------------------------
    const mobileMenuBtn = document.getElementById('mobile-menu');
    const navList = document.querySelector('.nav-list');
    const bars = document.querySelectorAll('.bar');

    if (mobileMenuBtn && navList) {
        mobileMenuBtn.addEventListener('click', function () {
            navList.classList.toggle('active');
            mobileMenuBtn.setAttribute('aria-expanded', navList.classList.contains('active') ? 'true' : 'false');

            // Animate hamburger to X
            if (navList.classList.contains('active')) {
                bars[0].style.transform = 'rotate(-45deg) translate(-5px, 6px)';
                bars[1].style.opacity = '0';
                bars[2].style.transform = 'rotate(45deg) translate(-5px, -6px)';
            } else {
                bars[0].style.transform = 'none';
                bars[1].style.opacity = '1';
                bars[2].style.transform = 'none';
            }
        });
    }

    // ---------------------------------------------------------
    // Smooth Scrolling for Anchor Links
    // ---------------------------------------------------------
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();

            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);

            // v2: reveal the section if it is hidden (e.g. #visa-services is
            // display:none in the markup) so the link actually shows content.
            if (targetElement && targetElement.style.display === 'none') {
                targetElement.style.display = '';
                const bgs = targetElement.querySelectorAll('.lazy-bg[data-bg]');
                bgs.forEach(function (el) {
                    el.style.backgroundImage = "url('" + el.getAttribute('data-bg') + "')";
                });
            }

            if (targetElement) {
                // Close mobile menu if open
                if (navList.classList.contains('active')) {
                    navList.classList.remove('active');
                    mobileMenuBtn.setAttribute('aria-expanded', 'false');
                    bars[0].style.transform = 'none';
                    bars[1].style.opacity = '1';
                    bars[2].style.transform = 'none';
                }

                // Scroll to target with offset for fixed header
                const headerOffset = 100;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.scrollY - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // ---------------------------------------------------------
    // Header Background on Scroll
    // ---------------------------------------------------------
    const header = document.querySelector('header');
    if (header) {
        window.addEventListener('scroll', function () {
            if (window.scrollY > 50) {
                header.style.boxShadow = '0 4px 10px rgba(0,0,0,0.1)';
            } else {
                header.style.boxShadow = '0 4px 6px rgba(0,0,0,0.1)';
            }
        });
    }

    // ---------------------------------------------------------
    // Social Sidebar Toggle (Slide In/Out)
    // ---------------------------------------------------------
    const sidebar = document.getElementById('socialSidebar');
    const toggleBtn = document.getElementById('sidebarToggle');
    let autoHideTimer;

    if (sidebar && toggleBtn) {
        function showSidebar() {
            sidebar.classList.add('active');
            // Reset auto-hide timer
            clearTimeout(autoHideTimer);
            autoHideTimer = setTimeout(() => {
                sidebar.classList.remove('active');
            }, 5000);
        }

        toggleBtn.addEventListener('click', () => {
            if (sidebar.classList.contains('active')) {
                sidebar.classList.remove('active');
                clearTimeout(autoHideTimer);
            } else {
                showSidebar();
            }
        });

        // Show sidebar on hover as well (optional, but good UX)
        sidebar.addEventListener('mouseenter', () => {
            clearTimeout(autoHideTimer);
        });

        sidebar.addEventListener('mouseleave', () => {
            if (sidebar.classList.contains('active')) {
                autoHideTimer = setTimeout(() => {
                    sidebar.classList.remove('active');
                }, 5000);
            }
        });
    }

    // ---------------------------------------------------------
    // Instagram Reels Horizontal Scroll
    // ---------------------------------------------------------
    const reelsContainer = document.getElementById('reelsContainer');
    const leftBtn = document.getElementById('reelLeftBtn');
    const rightBtn = document.getElementById('reelRightBtn');

    if (reelsContainer && leftBtn && rightBtn) {
        // One arrow press pages exactly one card plus the strip gap.
        function reelStep() {
            var card = reelsContainer.querySelector('.reel-card');
            if (!card) return 300;
            var gap = parseFloat(getComputedStyle(reelsContainer).columnGap);
            if (isNaN(gap)) gap = 20;
            return card.offsetWidth + gap;
        }
        rightBtn.addEventListener('click', () => {
            reelsContainer.scrollBy({ left: reelStep(), behavior: 'smooth' });
        });

        leftBtn.addEventListener('click', () => {
            reelsContainer.scrollBy({ left: -reelStep(), behavior: 'smooth' });
        });
    }

    // ---------------------------------------------------------
    // 3D Flag Carousel — CSS-driven spin + JS drag only
    // ---------------------------------------------------------
    const carouselTrack = document.querySelector('.carousel-track');
    const carouselContainer = document.querySelector('.carousel-container');

    if (carouselTrack && carouselContainer) {
        let isDragging = false;
        let previousX = 0;
        let currentAngle = 0;
        let velocity = 0;
        let lastTime = 0;
        let momentumId = null;
        const friction = 0.96;
        const sensitivity = 0.35;

        function stopCSSAnimation() {
            // Grab current computed rotation before stopping
            const style = window.getComputedStyle(carouselTrack);
            const matrix = style.transform;
            carouselTrack.style.animation = 'none';

            if (matrix && matrix !== 'none') {
                const values = matrix.split('(')[1].split(')')[0].split(',');
                if (values.length === 16) {
                    const a = parseFloat(values[0]);
                    const b = parseFloat(values[8]);
                    currentAngle = Math.atan2(b, a) * (180 / Math.PI);
                }
            }
            carouselTrack.style.transform = `rotateY(${currentAngle}deg)`;
        }

        function resumeCSSAnimation() {
            carouselTrack.style.animation = '';
            carouselTrack.style.transform = '';
        }

        function applyMomentum() {
            if (Math.abs(velocity) < 0.1) {
                velocity = 0;
                momentumId = null;
                // Resume CSS auto-spin after momentum ends
                resumeCSSAnimation();
                return;
            }
            currentAngle += velocity;
            velocity *= friction;
            carouselTrack.style.transform = `rotateY(${currentAngle}deg)`;
            momentumId = requestAnimationFrame(applyMomentum);
        }

        function onDragStart(e) {
            isDragging = true;
            if (momentumId) {
                cancelAnimationFrame(momentumId);
                momentumId = null;
            }
            stopCSSAnimation();
            const x = e.type.includes('touch') ? e.touches[0].clientX : e.clientX;
            previousX = x;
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
            // Apply momentum from flick
            if (Math.abs(velocity) > 0.5) {
                momentumId = requestAnimationFrame(applyMomentum);
            } else {
                resumeCSSAnimation();
            }
        }

        carouselContainer.addEventListener('mousedown', onDragStart);
        window.addEventListener('mousemove', onDragMove);
        window.addEventListener('mouseup', onDragEnd);
        carouselContainer.addEventListener('touchstart', onDragStart, { passive: true });
        window.addEventListener('touchmove', onDragMove, { passive: false });
        window.addEventListener('touchend', onDragEnd);
    }

    // ---------------------------------------------------------
    // Contact Form — AJAX Submission to contact.php
    // ---------------------------------------------------------
    const contactForm = document.getElementById('contactForm');
    const submitBtn = document.getElementById('contactSubmitBtn');

    if (contactForm) {
        contactForm.addEventListener('submit', async function (e) {
            e.preventDefault();

            submitBtn.disabled = true;
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';

            const formData = new FormData(contactForm);

            try {
                const response = await fetch('contact.php', {
                    method: 'POST',
                    body: formData
                });
                const result = await response.json();

                if (result.success) {
                    showFormPopup(true,
                        'Message Sent! 🎉',
                        result.message || 'Your message has been sent! We will contact you shortly.');
                    contactForm.reset();
                } else {
                    showFormPopup(false,
                        'Sending Failed',
                        result.message || 'Something went wrong. Please try again or WhatsApp us directly.');
                }
            } catch (err) {
                showFormPopup(false,
                    'Network Error',
                    'Could not connect to server. Please check your internet connection and try again.');
            } finally {
                submitBtn.disabled = false;
                submitBtn.innerHTML = '<i class="fas fa-paper-plane"></i> Send Message';
            }
        });
    }

    // ---------------------------------------------------------
    // Floating Socials Speed Dial (Mobile Support)
    // ---------------------------------------------------------
    const floatingSocials = document.querySelector('.floating-socials');
    const floatWa = document.querySelector('.float-wa');
    if (floatingSocials && floatWa) {
        floatWa.addEventListener('click', function (e) {
            // On mobile, if not already active, prevent navigation and expand
            if (window.innerWidth <= 768) {
                if (!floatingSocials.classList.contains('active')) {
                    e.preventDefault();
                    floatingSocials.classList.add('active');
                }
                // Else (already active), let the click go to WhatsApp
            }
        });

        // Clicking outside closes it
        document.addEventListener('click', function (e) {
            if (!floatingSocials.contains(e.target)) {
                floatingSocials.classList.remove('active');
            }
        });
    }

});


// ---------------------------------------------------------
// v2: Lazy-load section background images (hero_*.jpg)
// Images only download when their section is about to be seen,
// plus a 2.5s fallback so they still appear if scrolling never happens.
// ---------------------------------------------------------
document.addEventListener('DOMContentLoaded', function () {
    const loadBg = function (el) {
        if (!el.getAttribute('data-bg-loaded')) {
            el.style.backgroundImage = "url('" + el.getAttribute('data-bg') + "')";
            el.setAttribute('data-bg-loaded', '1');
        }
    };
    const bgs = document.querySelectorAll('.lazy-bg[data-bg]');
    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    loadBg(entry.target);
                    observer.unobserve(entry.target);
                }
            });
        }, { rootMargin: '300px' });
        bgs.forEach(function (el) { observer.observe(el); });
    }
    setTimeout(function () {
        bgs.forEach(loadBg);
    }, 2500);
});


// ---------------------------------------------------------
// v6: Instagram reels that actually play, scroll pop-up reveal,
// count-up stats, and the extra animations.
// Separate DOMContentLoaded handler, so a failure anywhere else
// can never block these, and vice versa.
// ---------------------------------------------------------
document.addEventListener('DOMContentLoaded', function () {
    var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    // Gate for the reveal CSS: without JS, nothing is ever hidden.
    document.documentElement.classList.add('js-anim');

    // -----------------------------------------------------
    // 1. Instagram reels: lazy /embed/ iframe, revealed only
    //    when Instagram answers. (v19)
    //    The old embed.js (blockquote) approach failed silently
    //    on mobile: cards stayed black and taps did nothing.
    //    Each card carries the sanctioned /embed/ iframe URL in
    //    its .reel-frame data-src; the iframe starts with NO src.
    //    mountReelFrame assigns src when the card nears view
    //    (IntersectionObserver rooted at the reels strip) OR on
    //    tap / Enter / Space. The player is revealed ONLY on a
    //    postMessage from https://www.instagram.com sourced from
    //    that exact frame. If nothing answers within 15s the
    //    iframe is unloaded (src removed) so the poster is
    //    restored for a retry: a card never shows a black box or
    //    a browser error page.
    //    NOTE: the sandbox MUST include allow-same-origin, or the
    //    frame's postMessage origin would be opaque ("null") and
    //    the reveal check could never pass.
    // -----------------------------------------------------
    var REEL_MOUNT_TIMEOUT_MS = 15000;
    function mountReelFrame(card) {
        if (!card || card.getAttribute('data-reel-mounted')) return;
        var frame = card.querySelector('.reel-frame');
        if (!frame || !frame.getAttribute('data-src')) return;
        card.setAttribute('data-reel-mounted', '1');
        card.classList.add('reel-loading');
        var settled = false;
        var timer = setTimeout(function () {
            if (settled) return;
            settled = true;
            window.removeEventListener('message', onMsg);
            frame.removeAttribute('src');
            card.classList.remove('reel-loading');
            card.removeAttribute('data-reel-mounted');
        }, REEL_MOUNT_TIMEOUT_MS);
        function onMsg(e) {
            if (settled) return;
            if (e.origin !== 'https://www.instagram.com') return;
            if (e.source !== frame.contentWindow) return;
            settled = true;
            clearTimeout(timer);
            window.removeEventListener('message', onMsg);
            card.classList.remove('reel-loading');
            card.classList.add('reel-live');
        }
        window.addEventListener('message', onMsg);
        frame.src = frame.getAttribute('data-src');
    }
    // Exposed for automated checks (the verifier mounts a card on demand).
    window.__mountReelFrame = mountReelFrame;

    var reelCards = document.querySelectorAll('.reel-card[data-reel-id]');
    reelCards.forEach(function (card) {
        card.addEventListener('click', function (e) {
            // Let the "View on Instagram" links navigate normally.
            if (e.target.closest('a')) return;
            mountReelFrame(card);
        });
        card.addEventListener('keydown', function (e) {
            if (e.target.closest('a')) return;
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                mountReelFrame(card);
            }
        });
    });
    // Mount each reel when it nears view inside the strip, so the 5
    // Instagram iframes are not fetched until the visitor approaches
    // Latest Updates. Tap still works too (mountReelFrame is guarded).
    var reelsStrip = document.getElementById('reelsContainer');
    if (reelsStrip && reelCards.length > 0 && 'IntersectionObserver' in window) {
        var reelMountObserver = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    mountReelFrame(entry.target);
                    reelMountObserver.unobserve(entry.target);
                }
            });
        }, { root: reelsStrip, rootMargin: '100px', threshold: 0.1 });
        reelCards.forEach(function (card) { reelMountObserver.observe(card); });
    }

    if (reduceMotion) {
        // No scroll/count animations: content stays exactly as written.
        return;
    }

    // -----------------------------------------------------
    // 2. Scroll pop-up reveal: elements fade and rise into
    // view as the user scrolls down.
    // -----------------------------------------------------
    var revealSelectors = [
        '.section-header',
        '.modern-service-card',
        '.visa-card',
        '.package-card',
        '.reel-card',
        '.stat-item',
        '.contact-info-card',
        '.contact-form-card',
        '.special-offer-box',
        '.disclaimer-box',
        '.paperwork-card'
    ];
    var revealEls = document.querySelectorAll(revealSelectors.join(','));
    if ('IntersectionObserver' in window) {
        var revealObserver = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    revealObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
        revealEls.forEach(function (el) {
            el.classList.add('reveal');
            revealObserver.observe(el);
        });
    } else {
        revealEls.forEach(function (el) { el.classList.add('visible'); });
    }

    // -----------------------------------------------------
    // 3. Count-up numbers: stats count from 1 up to their
    // target (10+, 5000+, 100%) when they come into view.
    // Runs once; the final value in the HTML is the fallback.
    // -----------------------------------------------------
    var counters = document.querySelectorAll('.stat-item h3[data-count]');
    function animateCount(el) {
        var target = parseInt(el.getAttribute('data-count'), 10);
        var suffix = el.getAttribute('data-suffix') || '';
        if (!target || el.getAttribute('data-counted')) return;
        el.setAttribute('data-counted', '1');
        var duration = 1600;
        var start = null;
        function step(timestamp) {
            if (!start) start = timestamp;
            var progress = Math.min((timestamp - start) / duration, 1);
            // easeOutCubic: fast start, gentle landing on the target
            var eased = 1 - Math.pow(1 - progress, 3);
            var value = Math.max(1, Math.round(target * eased));
            el.textContent = value + suffix;
            if (progress < 1) {
                requestAnimationFrame(step);
            } else {
                el.textContent = target + suffix;
            }
        }
        requestAnimationFrame(step);
    }
    if ('IntersectionObserver' in window) {
        var countObserver = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    animateCount(entry.target);
                    countObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });
        counters.forEach(function (el) { countObserver.observe(el); });
    } else {
        counters.forEach(animateCount);
    }
});

// v14: Hero photo slider (user request 2026-11-24, typed spec). 4 slides,
// each with its own photo, headline, subtext and WhatsApp CTA. 6 seconds
// per slide, 0.9s crossfade, Ken Burns zoom alternating in/out per slide.
// Dots with labels and a 6s progress fill. Pauses on hover and when the
// tab is hidden. First slide image is preloaded (see <link rel="preload">
// in the head); the other three load lazily, one slide ahead (1s into the
// current slide). Under prefers-reduced-motion the first slide stays
// and nothing auto-advances.
document.addEventListener('DOMContentLoaded', function () {
    var hero = document.querySelector('.hero');
    if (!hero) return;
    var slides = Array.prototype.slice.call(hero.querySelectorAll('.hero-slider .slide'));
    var contents = Array.prototype.slice.call(hero.querySelectorAll('.hero-slide-content'));
    var dots = Array.prototype.slice.call(hero.querySelectorAll('.hero-dot'));
    if (slides.length < 2 || contents.length !== slides.length) return;
    var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var DURATION = 3000;
    var index = 0, remaining = DURATION, timerStart = 0, timerId = null, preloadTimer = null;
    function ensureBg(i) {
        var s = slides[i];
        if (s && s.getAttribute('data-bg') && !s.style.backgroundImage) {
            s.style.backgroundImage = "url('" + s.getAttribute('data-bg') + "')";
        }
    }
    function showSlide(i) {
        index = (i + slides.length) % slides.length;
        ensureBg(index);
        slides.forEach(function (s, k) { s.classList.toggle('active', k === index); });
        contents.forEach(function (c) { c.classList.remove('active'); });
        dots.forEach(function (d) { d.classList.remove('active'); });
        void hero.offsetWidth;
        contents[index].classList.add('active');
        dots[index].classList.add('active');
        dots.forEach(function (d, k) { d.setAttribute('aria-selected', k === index ? 'true' : 'false'); });
        clearTimeout(preloadTimer);
        if (!reduceMotion) {
            preloadTimer = setTimeout(function () { ensureBg((index + 1) % slides.length); }, 1000);
        }
        remaining = DURATION;
        schedule();
    }
    function schedule() {
        clearTimeout(timerId);
        timerId = null;
        if (reduceMotion) return;
        timerStart = Date.now();
        timerId = setTimeout(function () { showSlide(index + 1); }, remaining);
    }
    function pause() {
        if (timerId) { remaining -= Date.now() - timerStart; clearTimeout(timerId); timerId = null; }
        hero.classList.add('paused');
    }
    function resume() {
        if (reduceMotion) return;
        hero.classList.remove('paused');
        if (!timerId) schedule();
    }
    dots.forEach(function (d, k) {
        d.addEventListener('click', function () { showSlide(k); });
    });
    hero.addEventListener('mouseenter', pause);
    hero.addEventListener('mouseleave', resume);
    document.addEventListener('visibilitychange', function () {
        if (document.hidden) pause(); else resume();
    });
    showSlide(0);
});
