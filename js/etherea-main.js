/**
 * Etherea Beauty Haven — Kinetic Motion, Smooth Scalloped Seals, Live Kolkata API & Booking
 */
(function (window, document) {
    'use strict';

    const SERVICES = [
        {
            id: 'facial',
            title: 'Rejuvenating Facial',
            subtitle: 'Botanical barrier & lymphatic sculpting',
            duration: '60 min',
            price: '₹3,200',
            image: 'images/gallery-2.jpg',
            description: 'Custom dermal mapping, warm herbal steam, enzymatic exfoliation, and cold-pressed camellia lymphatic sculpting tailored to Kolkata’s climate.',
            notes: ['Cold-pressed camellia & rosehip', 'Gua sha lymphatic drainage', 'Zero synthetic fragrance']
        },
        {
            id: 'massage',
            title: 'Botanical Massage',
            subtitle: 'Slow-tempo aromatherapy & deep release',
            duration: '75 min',
            price: '₹3,800',
            image: 'images/gallery-1.jpg',
            description: 'Unhurried full-body rhythmic therapy using warmed vetiver, sandalwood, and sweet almond oils to ease muscular tension and quiet the nervous system.',
            notes: ['Warmed vetiver & sandalwood blend', 'Neck & cranial tension release', 'Heated linen cocoon']
        },
        {
            id: 'nails',
            title: 'Architectural Nail Care',
            subtitle: 'Cuticle restoration & Japanese buffing',
            duration: '45 min',
            price: '₹1,650',
            image: 'images/gallery-9.jpg',
            description: 'Precision dry-cuticle grooming, mineral keratin strengthening soak, and breathable sheer neutral polish or high-gloss natural buff.',
            notes: ['HEMA-free breathable formulations', 'Warm rosewater hand soak', 'Micro-buffed natural finish']
        },
        {
            id: 'hair',
            title: 'Editorial Hair Design',
            subtitle: 'Tailored cut, gloss & botanical scalp spa',
            duration: '60 min',
            price: '₹2,600',
            image: 'images/gallery-6.jpg',
            description: 'Structure-first haircut or effortless blowout paired with an invigorating rosemary-hibiscus scalp ritual for humidity-resistant movement.',
            notes: ['Humidity-shield botanical serum', 'Rosemary scalp circulation ritual', 'Precision dry finishing']
        }
    ];

    const CALM_SEALS = [
        {
            index: '01',
            title: 'Cold-Pressed Botanicals',
            note: 'Unrefined camellia, rosehip, and vetiver pressed in small batches.'
        },
        {
            index: '02',
            title: 'Barrier Mapping',
            note: 'Every facial begins with a gentle hydration and lipid barrier check.'
        },
        {
            index: '03',
            title: 'Zero Parabens',
            note: 'Free from synthetic dyes, harsh sulfates, and heavy silicones.'
        },
        {
            index: '04',
            title: 'Lymphatic Craft',
            note: 'Slow-tempo sculpting that reduces puffiness without pulling skin.'
        },
        {
            index: '05',
            title: 'Breathable Nail Care',
            note: 'HEMA-free mineral polishes and Japanese keratin buffing.'
        },
        {
            index: '06',
            title: 'Private Suites',
            note: 'Acoustic-soft treatment rooms with fresh steamed linen per guest.'
        }
    ];

    const GUEST_QUOTES = [
        {
            quote: 'The quietest hour in Kolkata. My skin stayed luminous through peak summer humidity without feeling heavy.',
            name: 'Sarah L.',
            role: 'Park Street Regular · Rejuvenating Facial',
            image: 'images/gallery-3.jpg'
        },
        {
            quote: 'Nothing feels rushed here. The botanical massage and warm linen ritual completely reset my week.',
            name: 'Priya K.',
            role: 'Alipore · Botanical Massage',
            image: 'images/gallery-5.jpg'
        },
        {
            quote: 'Minimal, spotless, and deeply attentive. They actually adjust treatments to the weather and your skin barrier.',
            name: 'Jessica M.',
            role: 'Ballygunge · Editorial Hair & Nails',
            image: 'images/gallery-8.jpg'
        }
    ];

    const TIME_SLOTS = ['10:30 AM', '12:00 PM', '02:00 PM', '03:30 PM', '05:00 PM', '06:00 PM'];
    const SPECIALISTS = ['Ananya Sen (Lead Aesthetician)', 'Meera Kapoor (Holistic Therapist)', 'Rhea Bose (Creative Stylist)'];

    const PRODUCTS = [
        {
            id: 'prod-camellia',
            serviceId: 'facial',
            name: 'Camellia Barrier Serum',
            size: '30 ml · Cold-Pressed',
            price: 1850,
            image: 'images/trail-01.jpg',
            pos: 'center 52%',
            description: 'Cold-pressed camellia japonica, squalane, and niacinamide calm redness in humid weather.'
        },
        {
            id: 'prod-vetiver',
            serviceId: 'massage',
            name: 'Vetiver Calm Elixir',
            size: '100 ml · Body & Temple',
            price: 2100,
            image: 'images/trail-05.jpg',
            pos: 'center 55%',
            description: 'Small-batch sweet almond infused with earthy Bengal vetiver root and Mysore sandalwood.'
        },
        {
            id: 'prod-keratin',
            serviceId: 'nails',
            name: 'Keratin Cuticle Oil',
            size: '15 ml · Brush Vial',
            price: 1150,
            image: 'images/trail-06.jpg',
            pos: 'center 42%',
            description: 'Botanical keratin and jojoba elixir formulated to restore dry cuticles without residue.'
        },
        {
            id: 'prod-rosemary',
            serviceId: 'hair',
            name: 'Rosemary Humidity Mist',
            size: '75 ml · Leave-In',
            price: 1450,
            image: 'images/trail-07.jpg',
            pos: 'center 28%',
            description: 'Weightless steam-distilled rosemary hydrosol and hibiscus shield against coastal frizz.'
        }
    ];

    const SHOWCASE_WORKS = [
        {
            line1: 'Camellia +',
            line2: 'Barrier Facial',
            meta: 'Model Ritual 01 · Ananya S. · 60 min · ₹3,200',
            caption: 'Cold-pressed camellia serum paired with gentle lymphatic sculpting in our sunlit Park Street suite.',
            image: 'images/gallery-2.jpg',
            pos: 'center 36%',
            orient: 'portrait',
            serviceId: 'facial'
        },
        {
            line1: 'Sunlit +',
            line2: 'Mineral Brush Prep',
            meta: 'Model Look 02 · Tara M. · 45 min · ₹2,400',
            caption: 'Breathable mineral veil and hydrating skin prep designed for effortless daylight portraits.',
            image: 'images/hero-background.jpg',
            pos: 'center 25%',
            orient: 'landscape',
            serviceId: 'facial'
        },
        {
            line1: 'Vetiver +',
            line2: 'Warm Clay Therapy',
            meta: 'Product & Ritual 03 · 75 min · ₹3,800',
            caption: 'Slow-infused vetiver root oil and rose-kaolin facial cocoon for evening recovery.',
            image: 'images/gallery-1.jpg',
            pos: 'center 42%',
            orient: 'portrait',
            serviceId: 'massage'
        },
        {
            line1: 'Editorial +',
            line2: 'Mirror Structure Cut',
            meta: 'Model Look 04 · Elena R. · 60 min · ₹2,600',
            caption: 'Precision dry-finished bob shaped for natural movement in coastal humidity.',
            image: 'images/gallery-3.jpg',
            pos: 'center 44%',
            orient: 'portrait',
            serviceId: 'hair'
        },
        {
            line1: 'Enzyme +',
            line2: 'Botanical Cleanse',
            meta: 'Product Ritual 05 · 50 min · ₹2,900',
            caption: 'Gentle fruit-enzyme resurfacing sponges with zero synthetic fragrance or harsh acids.',
            image: 'images/gallery-5.jpg',
            pos: 'center 34%',
            orient: 'portrait',
            serviceId: 'facial'
        },
        {
            line1: 'Rosemary +',
            line2: 'Silk Blowout',
            meta: 'Model Look 06 · Clara D. · 60 min · ₹2,600',
            caption: 'Weightless hibiscus-rosemary scalp mist followed by a glossy heat-protected finish.',
            image: 'images/gallery-6.jpg',
            pos: 'center 26%',
            orient: 'portrait',
            serviceId: 'hair'
        },
        {
            line1: 'Evening +',
            line2: 'Luminous Waves',
            meta: 'Model Look 07 · Meera K. · 60 min · ₹2,800',
            caption: 'Softly brushed architectural curls anchored with botanical humidity-shield serum.',
            image: 'images/gallery-8.jpg',
            pos: 'center 30%',
            orient: 'portrait',
            serviceId: 'hair'
        },
        {
            line1: 'Keratin +',
            line2: 'Precision Detail',
            meta: 'Product & Care 08 · 45 min · ₹1,650',
            caption: 'Fine-detail lash, brow, and breathable nail grooming crafted with sterilized steel instruments.',
            image: 'images/gallery-9.jpg',
            pos: 'center 36%',
            orient: 'landscape',
            serviceId: 'nails'
        }
    ];

    /**
     * Generates a mathematically smooth symmetrical rounded-petal SVG path centered at (cx, cy).
     */
    function buildSmoothScallopPath(cx, cy, baseR, amp, lobes) {
        const steps = lobes * 12;
        const points = [];
        for (let i = 0; i < steps; i++) {
            const angle = (i / steps) * Math.PI * 2;
            const r = baseR + amp * Math.cos(lobes * angle);
            points.push({
                x: cx + r * Math.cos(angle),
                y: cy + r * Math.sin(angle)
            });
        }
        let d = `M ${points[0].x.toFixed(2)} ${points[0].y.toFixed(2)}`;
        for (let i = 1; i < points.length; i++) {
            d += ` L ${points[i].x.toFixed(2)} ${points[i].y.toFixed(2)}`;
        }
        return d + ' Z';
    }

    document.addEventListener('DOMContentLoaded', () => {
        if ('serviceWorker' in navigator && window.location.protocol !== 'file:') {
            navigator.serviceWorker.register('/sw.js').catch(() => null);
        }

        if (window.EthereaAuth) {
            window.EthereaAuth.syncHeaderAuth();
        }

        renderBotanicalGeometry();
        initIntroCurtain();
        initHeroChoreography();
        initHeaderAndDrawer();
        initScrollProgressAndReveals();
        initScrollChoreography();
        initServicesAndApothecary();
        initFeaturedShowcase();
        initGuestSpotlight();
        initFaqAccordion();
        initLightbox();
        initBeforeAfterSlider();
        initBookingAndServiceModals();
        initBagDrawer();
        initDiagnosticWizard();
        initPassesModal();
        initMapDrawer();
        initKolkataLivePulse();
        initKineticProse();
        initVisitStepsDeck();
        initSiteWideMicroMotion();

        const yearEl = document.getElementById('current-year');
        if (yearEl) yearEl.textContent = String(new Date().getFullYear());
    });

    /* --- 0. Smooth Symmetrical Floral Seals & Spotlight Halo --- */
    function renderBotanicalGeometry() {
        const floralPath = buildSmoothScallopPath(100, 100, 86, 10, 14);
        const spotlightPath = document.getElementById('spotlight-floral-path');
        if (spotlightPath) {
            spotlightPath.setAttribute('d', floralPath);
        }

        const marqueeTrack = document.getElementById('seals-marquee-track');
        const noteBar = document.getElementById('seals-note-bar');
        if (!marqueeTrack) return;

        const sealPath = buildSmoothScallopPath(100, 100, 84, 9, 16);
        const items = CALM_SEALS.concat(CALM_SEALS); // Duplicate for seamless infinite loop

        marqueeTrack.innerHTML = items.map((item, idx) => `
            <div class="seal-badge ${idx === 0 ? 'is-active' : ''}" data-seal-index="${idx % CALM_SEALS.length}" tabindex="0" role="button" aria-label="${item.title}">
                <svg class="seal-svg" viewBox="0 0 200 200" aria-hidden="true">
                    <path d="${sealPath}" fill="currentColor" />
                </svg>
                <div class="seal-content">
                    <span class="seal-index">${item.index}</span>
                    <span class="seal-label">${item.title}</span>
                </div>
            </div>
        `).join('');

        const activateSeal = el => {
            const sIdx = parseInt(el.getAttribute('data-seal-index'), 10);
            const data = CALM_SEALS[sIdx];
            if (!data) return;
            marqueeTrack.querySelectorAll('.seal-badge').forEach(b => {
                b.classList.toggle('is-active', b.getAttribute('data-seal-index') === String(sIdx));
            });
            if (noteBar) {
                noteBar.style.opacity = '0.4';
                window.setTimeout(() => {
                    noteBar.textContent = `${data.title} — ${data.note}`;
                    noteBar.style.opacity = '1';
                }, 120);
            }
        };

        marqueeTrack.addEventListener('mouseover', e => {
            const badge = e.target.closest('.seal-badge');
            if (badge) activateSeal(badge);
        });
        marqueeTrack.addEventListener('click', e => {
            const badge = e.target.closest('.seal-badge');
            if (badge) activateSeal(badge);
        });
    }

    /* --- 1. Intro Mask Portal Expansion (Video 00:00 - 00:03) --- */
    function initIntroCurtain() {
        const curtain = document.getElementById('intro-curtain');
        if (!curtain) return;

        const alreadySeen = sessionStorage.getItem('etherea_intro_seen') === '1';

        if (alreadySeen) {
            curtain.remove();
            return;
        }

        const hero = document.getElementById('hero');
        if (hero) hero.style.setProperty('--hero-enter-delay', '1.45s');

        const frames = curtain.querySelectorAll('.intro-portal img');
        const skipBtn = document.getElementById('intro-skip');
        let frameIndex = 0;
        let finished = false;

        const cycleTimer = window.setInterval(() => {
            if (!frames.length) return;
            frames.forEach(img => img.classList.remove('active'));
            frameIndex = (frameIndex + 1) % frames.length;
            frames[frameIndex].classList.add('active');
        }, 360);

        const finishIntro = () => {
            if (finished) return;
            finished = true;
            window.clearInterval(cycleTimer);
            sessionStorage.setItem('etherea_intro_seen', '1');
            curtain.classList.add('is-expanding');
            window.setTimeout(() => {
                curtain.classList.add('is-done');
            }, 420);
            window.setTimeout(() => {
                if (curtain.parentNode) curtain.remove();
            }, 1100);
        };

        if (skipBtn) {
            skipBtn.addEventListener('click', () => {
                if (hero) hero.style.setProperty('--hero-enter-delay', '0s');
                finishIntro();
            });
        }
        window.setTimeout(finishIntro, 1550);
    }

    /* --- 1B. Full Kinetic Hero Choreography --- */
    function initHeroChoreography() {
        const hero = document.getElementById('hero');
        if (!hero) return;

        const reelLayers = hero.querySelectorAll('.hero-reel-layer');
        const orbitImgs = hero.querySelectorAll('.hero-orbit-thumb img');
        const tickerText = document.getElementById('hero-ticker-text');

        const TICKER_PHRASES = [
            'PARK STREET · KOLKATA',
            'BARRIER-FIRST FACIALS',
            'BOTANICAL AROMATHERAPY',
            'PRIVATE TREATMENT SUITES'
        ];

        // 1) Multi-frame Hero Backdrop & Orbit Thumbnail Reel
        if (reelLayers.length > 1 || orbitImgs.length > 1) {
            let reelIdx = 0;
            let orbitIdx = 0;
            window.setInterval(() => {
                if (reelLayers.length > 1) {
                    reelLayers.forEach(img => img.classList.remove('is-active'));
                    reelIdx = (reelIdx + 1) % reelLayers.length;
                    reelLayers[reelIdx].classList.add('is-active');
                }
                if (orbitImgs.length > 1) {
                    orbitImgs.forEach(img => img.classList.remove('is-active'));
                    orbitIdx = (orbitIdx + 1) % orbitImgs.length;
                    orbitImgs[orbitIdx].classList.add('is-active');
                }
            }, 5200);
        }

        // 2) Kinetic Eyebrow Ticker
        if (tickerText) {
            let tIdx = 0;
            window.setInterval(() => {
                tIdx = (tIdx + 1) % TICKER_PHRASES.length;
                tickerText.classList.add('is-switching');
                window.setTimeout(() => {
                    tickerText.textContent = TICKER_PHRASES[tIdx];
                    tickerText.classList.remove('is-switching');
                }, 260);
            }, 3200);
        }

        // 3) Smooth Cursor 3D Spatial Parallax (--mx, --my)
        if (window.matchMedia('(pointer: fine)').matches) {
            let targetX = 0;
            let targetY = 0;
            let curX = 0;
            let curY = 0;
            let rafId = null;

            const updateParallax = () => {
                curX += (targetX - curX) * 0.08;
                curY += (targetY - curY) * 0.08;
                hero.style.setProperty('--mx', `${curX.toFixed(2)}px`);
                hero.style.setProperty('--my', `${curY.toFixed(2)}px`);
                if (Math.abs(targetX - curX) > 0.05 || Math.abs(targetY - curY) > 0.05) {
                    rafId = requestAnimationFrame(updateParallax);
                } else {
                    rafId = null;
                }
            };

            hero.addEventListener('mousemove', e => {
                const rect = hero.getBoundingClientRect();
                const nx = (e.clientX - rect.left) / rect.width - 0.5;
                const ny = (e.clientY - rect.top) / rect.height - 0.5;
                targetX = nx * 26;
                targetY = ny * 20;
                if (!rafId) rafId = requestAnimationFrame(updateParallax);
            });

            hero.addEventListener('mouseleave', () => {
                targetX = 0;
                targetY = 0;
                if (!rafId) rafId = requestAnimationFrame(updateParallax);
            });
        }

        // 4) Magnetic Pill Buttons inside Hero
        if (window.matchMedia('(pointer: fine)').matches) {
            hero.querySelectorAll('.pill-btn--magnetic').forEach(btn => {
                btn.addEventListener('mousemove', e => {
                    const rect = btn.getBoundingClientRect();
                    const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.24;
                    const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.28;
                    btn.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
                });
                btn.addEventListener('mouseleave', () => {
                    btn.style.transform = '';
                });
            });
        }
    }

    /* --- 2. Header Scroll State & Mobile Drawer --- */
    function initHeaderAndDrawer() {
        const header = document.getElementById('site-header');
        const toggle = document.getElementById('mobile-toggle');
        const drawer = document.getElementById('mobile-drawer');

        if (header && !header.classList.contains('header--light')) {
            const onScroll = () => {
                header.classList.toggle('is-scrolled', window.scrollY > 48);
            };
            onScroll();
            window.addEventListener('scroll', onScroll, { passive: true });
        }

        if (toggle && drawer) {
            const closeDrawer = () => {
                drawer.classList.remove('is-open');
                toggle.classList.remove('active');
                toggle.setAttribute('aria-expanded', 'false');
                document.body.classList.remove('modal-open');
            };

            toggle.addEventListener('click', () => {
                const open = drawer.classList.toggle('is-open');
                toggle.classList.toggle('active', open);
                toggle.setAttribute('aria-expanded', String(open));
                document.body.classList.toggle('modal-open', open);
            });

            drawer.querySelectorAll('a, button').forEach(el => {
                el.addEventListener('click', closeDrawer);
            });
        }
    }

    /* --- 3. Scroll Progress Hairline + IntersectionObserver Reveals --- */
    function initScrollProgressAndReveals() {
        const progressEl = document.getElementById('scroll-progress');
        if (progressEl) {
            const updateProgress = () => {
                const docHeight = document.documentElement.scrollHeight - window.innerHeight;
                const ratio = docHeight > 0 ? Math.min(1, Math.max(0, window.scrollY / docHeight)) : 0;
                progressEl.style.transform = `scaleX(${ratio})`;
            };
            updateProgress();
            window.addEventListener('scroll', updateProgress, { passive: true });
        }

        const revealTargets = document.querySelectorAll('[data-reveal], [data-clip-reveal]');
        if (!revealTargets.length) return;

        if ('IntersectionObserver' in window) {
            const observer = new IntersectionObserver(
                (entries, obs) => {
                    entries.forEach(entry => {
                        if (entry.isIntersecting) {
                            entry.target.classList.add('is-visible');
                            obs.unobserve(entry.target);
                        }
                    });
                },
                { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
            );
            revealTargets.forEach(el => observer.observe(el));
        } else {
            revealTargets.forEach(el => el.classList.add('is-visible'));
        }
    }

    /* --- 4. Zero-Dependency 60fps Damped Scroll Choreography --- */
    function initScrollChoreography() {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', e => {
                const targetId = anchor.getAttribute('href');
                if (!targetId || targetId === '#') return;
                const targetEl = document.querySelector(targetId);
                if (!targetEl) return;
                e.preventDefault();
                targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
            });
        });

        // WHY SVG Icon Stroke Draw on enter
        const whyGrid = document.querySelector('.why-grid');
        const whyShapes = document.querySelectorAll('.why-icon path, .why-icon circle, .why-icon rect');
        whyShapes.forEach(shape => {
            if (typeof shape.getTotalLength === 'function') {
                const len = shape.getTotalLength();
                shape.style.strokeDasharray = `${len}`;
                shape.style.strokeDashoffset = `${len}`;
            }
        });
        if (whyGrid && whyShapes.length && 'IntersectionObserver' in window) {
            const drawObs = new IntersectionObserver((entries, obs) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        whyShapes.forEach(s => { s.style.strokeDashoffset = '0'; });
                        obs.unobserve(entry.target);
                    }
                });
            }, { threshold: 0.25 });
            drawObs.observe(whyGrid);
        } else {
            whyShapes.forEach(s => { s.style.strokeDashoffset = '0'; });
        }

        const heroEl = document.getElementById('hero');
        const heroWordmark = document.querySelector('.hero-wordmark');
        const heroTop = document.querySelector('.hero-top');
        const statementSec = document.querySelector('.statement-section');
        const statementWrap = document.querySelector('.statement-photo-wrap');
        const statementImg = document.querySelector('.statement-photo-wrap img');
        const ritualsBand = document.querySelector('.rituals-band');
        const whyWord = document.querySelector('.rituals-word--why');
        const servicesWord = document.querySelector('.rituals-word--services');
        const whyBlock = document.querySelector('.why-block');
        const servicesBlock = document.querySelector('.services-block');
        const whyCards = Array.from(document.querySelectorAll('.why-card'));
        const serviceCards = Array.from(document.querySelectorAll('.service-card'));
        const closingBanner = document.querySelector('.closing-banner');
        const closingDisplay = document.querySelector('.closing-display');
        const closingImg = document.querySelector('.closing-banner img');
        const siteFooter = document.querySelector('.site-footer');
        const footerWordmark = document.querySelector('.footer-giant-wordmark');

        const clamp01 = v => Math.min(1, Math.max(0, v));
        const lerp = (a, b, t) => a + (b - a) * t;

        function sectionProgress(el, startRatio, endRatio) {
            if (!el) return 0;
            const r = el.getBoundingClientRect();
            const vh = window.innerHeight || 900;
            const startPx = vh * startRatio;
            const endPx = -r.height + vh * endRatio;
            const denom = startPx - endPx;
            if (denom <= 0) return 0;
            return clamp01((startPx - r.top) / denom);
        }

        let targetScroll = window.scrollY;
        let smoothScroll = targetScroll;
        let rafPending = false;

        function renderFrame() {
            const diff = targetScroll - smoothScroll;
            smoothScroll += diff * 0.16;
            if (Math.abs(diff) < 0.2) smoothScroll = targetScroll;

            const vh = window.innerHeight || 900;
            const isDesktop = window.innerWidth > 768;

            // 1) Hero Scroll Depth
            if (heroEl) {
                const pHero = clamp01(smoothScroll / Math.max(1, heroEl.offsetHeight));
                if (heroWordmark) {
                    heroWordmark.style.transform = `translate3d(calc(var(--mx) * 0.2), ${lerp(10, 28, pHero)}%, 0)`;
                    heroWordmark.style.letterSpacing = `${lerp(-0.055, -0.015, pHero)}em`;
                    heroWordmark.style.opacity = `${lerp(0.96, 0.25, pHero)}`;
                }
                if (heroTop) {
                    heroTop.style.transform = `translate3d(0, ${lerp(0, -48, pHero)}px, 0)`;
                    heroTop.style.opacity = `${lerp(1, 0.15, pHero)}`;
                }
            }

            // 2) Statement Portrait Parallax
            if (statementSec) {
                const pStmt = sectionProgress(statementSec, 1, 0);
                if (statementWrap) {
                    statementWrap.style.transform = `translate3d(0, ${lerp(34, -26, pStmt)}px, 0)`;
                }
                if (statementImg) {
                    statementImg.style.transform = `scale(${lerp(1.12, 1.0, pStmt)}) translate3d(0, ${lerp(4, -6, pStmt)}%, 0)`;
                }
            }

            // 3) UNIFIED WHY -> SERVICES ONE SINGULAR MOVEMENT (zero overlap)
            if (ritualsBand && whyWord && servicesWord) {
                const r = ritualsBand.getBoundingClientRect();
                const totalTravel = Math.max(1, r.height - vh * 0.45);
                const pBand = clamp01((vh * 0.32 - r.top) / totalTravel);

                // Phase A (0 -> 0.38): WHY holds center, then lifts and dissolves cleanly
                if (pBand < 0.38) {
                    const fadeOut = pBand > 0.16 ? clamp01((pBand - 0.16) / 0.22) : 0;
                    const scaleW = lerp(0.96, 1.08, fadeOut);
                    const yW = lerp(12, -46, fadeOut);
                    const opW = lerp(0.56, 0, fadeOut);
                    whyWord.style.opacity = `${opW}`;
                    whyWord.style.transform = `translate3d(0, ${yW}px, 0) scale(${scaleW})`;
                } else {
                    whyWord.style.opacity = '0';
                }

                // Phase B (0.38 -> 1.0): SERVICES rises crisply right as service cards enter
                if (pBand >= 0.38) {
                    const riseIn = clamp01((pBand - 0.38) / 0.14);
                    const scaleS = lerp(0.92, 1.02, riseIn);
                    const yS = lerp(38, -6, riseIn);
                    const opS = lerp(0, 0.72, riseIn);
                    servicesWord.style.opacity = `${opS}`;
                    servicesWord.style.transform = `translate3d(0, ${yS}px, 0) scale(${scaleS})`;
                } else {
                    servicesWord.style.opacity = '0';
                }
            }

            // 4) Unified Upward Wave for WHY and SERVICES cards
            if (isDesktop && whyBlock) {
                const pWhy = sectionProgress(whyBlock, 1, 0);
                whyCards.forEach((card, idx) => {
                    const startY = idx % 2 === 0 ? 18 : 42;
                    const endY = idx % 2 === 0 ? -22 : -4;
                    card.style.transform = `translate3d(0, ${lerp(startY, endY, pWhy)}px, 0)`;
                });
            }
            if (isDesktop && servicesBlock) {
                const pSvc = sectionProgress(servicesBlock, 1, 0);
                serviceCards.forEach((card, idx) => {
                    const startY = idx % 2 === 0 ? 22 : 52;
                    const endY = idx % 2 === 0 ? -26 : -6;
                    card.style.transform = `translate3d(0, ${lerp(startY, endY, pSvc)}px, 0)`;
                });
            }

            // 5) Closing Banner Letter Compression & Zoom
            if (closingBanner) {
                const pClose = sectionProgress(closingBanner, 1, 0);
                if (closingDisplay) {
                    const pComp = clamp01(pClose * 1.6);
                    closingDisplay.style.letterSpacing = `${lerp(0.08, -0.04, pComp)}em`;
                    closingDisplay.style.transform = `scale(${lerp(0.94, 1.0, pComp)})`;
                }
                if (closingImg) {
                    closingImg.style.transform = `scale(${lerp(1.12, 1.0, pClose)})`;
                }
            }

            // 6) Footer Giant Wordmark Rise
            if (siteFooter && footerWordmark) {
                const pFoot = sectionProgress(siteFooter, 0.95, 0.15);
                footerWordmark.style.transform = `translate3d(0, ${lerp(28, 12, pFoot)}%, 0)`;
                footerWordmark.style.opacity = `${lerp(0.4, 1, pFoot)}`;
            }

            if (Math.abs(targetScroll - smoothScroll) > 0.2) {
                requestAnimationFrame(renderFrame);
            } else {
                rafPending = false;
            }
        }

        const scheduleFrame = () => {
            targetScroll = window.scrollY;
            if (!rafPending) {
                rafPending = true;
                requestAnimationFrame(renderFrame);
            }
        };

        renderFrame();
        window.addEventListener('scroll', scheduleFrame, { passive: true });
        window.addEventListener('resize', scheduleFrame, { passive: true });
    }

    /* --- 4B. Editorial Models & Products Showcase Carousel (Inspo_Corousal.mp4) --- */
    function initFeaturedShowcase() {
        const stage = document.getElementById('showcase-stage');
        const bgStack = document.getElementById('showcase-bg-stack');
        const thumbsWrap = document.getElementById('showcase-thumbs');
        const titleEl = document.getElementById('showcase-title');
        const metaEl = document.getElementById('showcase-meta');
        const captionEl = document.getElementById('showcase-caption');
        const prevBtn = document.getElementById('showcase-prev');
        const nextBtn = document.getElementById('showcase-next');

        if (!stage || !bgStack || !thumbsWrap || !titleEl) return;

        bgStack.innerHTML = SHOWCASE_WORKS.map((item, idx) => {
            if (item.orient === 'portrait') {
                return `
                    <div class="showcase-bg-layer--portrait ${idx === 0 ? 'is-active' : ''}">
                        <img class="showcase-bg-ambient" src="${item.image}" alt="" style="object-position: ${item.pos};" decoding="async">
                        <img class="showcase-bg-portrait" src="${item.image}" alt="${item.line1} ${item.line2}" style="object-position: ${item.pos};" decoding="async">
                    </div>
                `;
            }
            return `
                <img
                    class="showcase-bg-layer ${idx === 0 ? 'is-active' : ''}"
                    src="${item.image}"
                    alt="${item.line1} ${item.line2}"
                    style="object-position: ${item.pos};"
                    decoding="async"
                >
            `;
        }).join('');

        thumbsWrap.innerHTML = SHOWCASE_WORKS.map((item, idx) => `
            <div class="showcase-thumb ${idx === 0 ? 'is-active' : ''}" data-showcase-idx="${idx}" tabindex="0" role="button" aria-label="View ${item.line1} ${item.line2}">
                <div class="showcase-thumb-frame">
                    <img src="${item.image}" alt="${item.line1} ${item.line2}" style="object-position: ${item.pos};" decoding="async">
                </div>
                <button type="button" class="showcase-thumb-tag" data-discover-service="${item.serviceId}">Discover</button>
            </div>
        `).join('');

        const bgLayers = bgStack.querySelectorAll('.showcase-bg-layer, .showcase-bg-layer--portrait');
        const thumbNodes = thumbsWrap.querySelectorAll('.showcase-thumb');
        const progressFill = document.getElementById('showcase-progress-fill');
        let currentIndex = 0;
        let autoTimer = null;
        let switchLock = null;

        function restartProgress() {
            if (!progressFill) return;
            progressFill.classList.remove('is-running');
            void progressFill.offsetWidth;
            progressFill.classList.add('is-running');
        }

        function setSlide(nextIdx) {
            const targetIdx = (nextIdx + SHOWCASE_WORKS.length) % SHOWCASE_WORKS.length;
            if (targetIdx === currentIndex) return;
            currentIndex = targetIdx;
            const item = SHOWCASE_WORKS[currentIndex];

            bgLayers.forEach((img, idx) => img.classList.toggle('is-active', idx === currentIndex));
            thumbNodes.forEach((node, idx) => node.classList.toggle('is-active', idx === currentIndex));

            titleEl.classList.add('is-switching');
            window.clearTimeout(switchLock);
            switchLock = window.setTimeout(() => {
                titleEl.innerHTML = `<span>${item.line1}</span><span class="showcase-title-sub">${item.line2}</span>`;
                if (metaEl) metaEl.textContent = item.meta;
                if (captionEl) captionEl.textContent = item.caption;
                titleEl.classList.remove('is-switching');
            }, 170);
            if (autoTimer) restartProgress();
        }

        function startAuto() {
            stopAuto();
            restartProgress();
            autoTimer = window.setInterval(() => {
                setSlide(currentIndex + 1);
            }, 4600);
        }

        function stopAuto() {
            if (autoTimer) {
                window.clearInterval(autoTimer);
                autoTimer = null;
            }
            if (progressFill) progressFill.classList.remove('is-running');
        }

        thumbsWrap.addEventListener('mouseover', e => {
            const thumb = e.target.closest('[data-showcase-idx]');
            if (!thumb) return;
            setSlide(parseInt(thumb.getAttribute('data-showcase-idx'), 10));
        });

        thumbsWrap.addEventListener('click', e => {
            const discoverBtn = e.target.closest('[data-discover-service]');
            if (discoverBtn) {
                e.stopPropagation();
                const svcId = discoverBtn.getAttribute('data-discover-service');
                const trigger = document.querySelector(`[data-service-open="${svcId}"]`);
                if (trigger) trigger.click();
                return;
            }
            const thumb = e.target.closest('[data-showcase-idx]');
            if (!thumb) return;
            const idx = parseInt(thumb.getAttribute('data-showcase-idx'), 10);
            if (idx === currentIndex) {
                const svcId = SHOWCASE_WORKS[idx].serviceId;
                const trigger = document.querySelector(`[data-service-open="${svcId}"]`);
                if (trigger) trigger.click();
            } else {
                setSlide(idx);
            }
        });

        thumbsWrap.addEventListener('keydown', e => {
            if (e.key === 'ArrowRight') { e.preventDefault(); setSlide(currentIndex + 1); }
            if (e.key === 'ArrowLeft') { e.preventDefault(); setSlide(currentIndex - 1); }
        });

        if (prevBtn) prevBtn.addEventListener('click', () => setSlide(currentIndex - 1));
        if (nextBtn) nextBtn.addEventListener('click', () => setSlide(currentIndex + 1));

        stage.addEventListener('mouseenter', stopAuto);
        stage.addEventListener('mouseleave', startAuto);
        stage.addEventListener('focusin', stopAuto);
        stage.addEventListener('focusout', startAuto);

        startAuto();
    }

    /* --- 5. Guest Spotlight Switcher --- */
    function initGuestSpotlight() {
        const quoteEl = document.getElementById('spotlight-quote');
        const nameEl = document.getElementById('spotlight-name');
        const roleEl = document.getElementById('spotlight-role');
        const imgEl = document.getElementById('spotlight-image');
        const prevBtn = document.getElementById('spotlight-prev');
        const nextBtn = document.getElementById('spotlight-next');

        if (!quoteEl || !nameEl || !roleEl || !imgEl) return;

        let index = 0;

        function renderQuote(nextIdx) {
            index = (nextIdx + GUEST_QUOTES.length) % GUEST_QUOTES.length;
            const item = GUEST_QUOTES[index];
            quoteEl.style.opacity = '0.25';
            quoteEl.style.transform = 'translateY(8px)';
            imgEl.style.opacity = '0.35';
            window.setTimeout(() => {
                quoteEl.textContent = `“${item.quote}”`;
                nameEl.textContent = item.name;
                roleEl.textContent = item.role;
                imgEl.src = item.image;
                imgEl.alt = `${item.name} — Etherea Guest`;
                quoteEl.style.opacity = '1';
                quoteEl.style.transform = 'translateY(0)';
                imgEl.style.opacity = '1';
            }, 180);
        }

        if (prevBtn) prevBtn.addEventListener('click', () => renderQuote(index - 1));
        if (nextBtn) nextBtn.addEventListener('click', () => renderQuote(index + 1));
    }

    /* --- 6. FAQ Accordion --- */
    function initFaqAccordion() {
        const items = document.querySelectorAll('.faq-item');
        items.forEach(item => {
            const btn = item.querySelector('.faq-trigger');
            if (!btn) return;
            btn.addEventListener('click', () => {
                const isOpen = item.classList.contains('is-open');
                items.forEach(other => {
                    other.classList.remove('is-open');
                    const otherBtn = other.querySelector('.faq-trigger');
                    if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
                });
                if (!isOpen) {
                    item.classList.add('is-open');
                    btn.setAttribute('aria-expanded', 'true');
                }
            });
        });
    }

    /* --- 7. Minimal Lightbox --- */
    function initLightbox() {
        const modal = document.getElementById('lightbox-modal');
        const img = document.getElementById('lightbox-image');
        const caption = document.getElementById('lightbox-caption');
        const closeBtn = document.getElementById('lightbox-close');
        const triggers = document.querySelectorAll('[data-lightbox-src]');

        if (!modal || !img || !triggers.length) return;

        const open = (src, alt) => {
            img.src = src;
            img.alt = alt || '';
            if (caption) caption.textContent = alt || '';
            modal.classList.add('is-open');
            document.body.classList.add('modal-open');
        };

        const close = () => {
            modal.classList.remove('is-open');
            document.body.classList.remove('modal-open');
        };

        triggers.forEach(el => {
            el.addEventListener('click', () => {
                open(el.getAttribute('data-lightbox-src'), el.getAttribute('data-lightbox-alt'));
            });
        });

        if (closeBtn) closeBtn.addEventListener('click', close);
        modal.addEventListener('click', e => {
            if (e.target === modal) close();
        });
        document.addEventListener('keydown', e => {
            if (e.key === 'Escape' && modal.classList.contains('is-open')) close();
        });
    }

    /* --- 8. Service Detail & Appointment Booking Modals --- */
    function initBookingAndServiceModals() {
        const serviceModal = document.getElementById('service-modal');
        const bookingModal = document.getElementById('booking-modal');
        if (!bookingModal) return;

        const closeAll = () => {
            if (serviceModal) serviceModal.classList.remove('is-open');
            bookingModal.classList.remove('is-open');
            document.body.classList.remove('modal-open');
        };

        if (serviceModal) {
            const sImg = document.getElementById('sm-image');
            const sImgAfter = document.getElementById('sm-image-after');
            const sTitle = document.getElementById('sm-title');
            const sMeta = document.getElementById('sm-meta');
            const sDesc = document.getElementById('sm-desc');
            const sNotes = document.getElementById('sm-notes');
            const sBookBtn = document.getElementById('sm-book-btn');
            const sAddBagBtn = document.getElementById('sm-add-bag-btn');
            const sClose = document.getElementById('sm-close');
            let currentServiceId = 'facial';

            document.querySelectorAll('[data-service-open]').forEach(btn => {
                btn.addEventListener('click', () => {
                    const id = btn.getAttribute('data-service-open');
                    const svc = SERVICES.find(s => s.id === id) || SERVICES[0];
                    currentServiceId = svc.id;
                    if (sImg) { sImg.src = svc.image; sImg.alt = svc.title; }
                    if (sImgAfter) { sImgAfter.src = svc.image; sImgAfter.alt = svc.title; }
                    if (sTitle) sTitle.textContent = svc.title;
                    if (sMeta) sMeta.textContent = `${svc.duration} · ${svc.price}`;
                    if (sDesc) sDesc.textContent = svc.description;
                    if (sNotes) sNotes.innerHTML = svc.notes.map(n => `<li>${n}</li>`).join('');
                    const matchingProd = PRODUCTS.find(p => p.serviceId === svc.id);
                    if (sAddBagBtn && matchingProd) {
                        sAddBagBtn.textContent = `Add ${matchingProd.name} (₹${matchingProd.price.toLocaleString('en-IN')})`;
                        sAddBagBtn.setAttribute('data-prod-id', matchingProd.id);
                    }
                    serviceModal.classList.add('is-open');
                    document.body.classList.add('modal-open');
                });
            });

            if (sBookBtn) {
                sBookBtn.addEventListener('click', () => {
                    serviceModal.classList.remove('is-open');
                    openBookingModal(currentServiceId);
                });
            }
            if (sAddBagBtn) {
                sAddBagBtn.addEventListener('click', () => {
                    const prodId = sAddBagBtn.getAttribute('data-prod-id');
                    if (prodId && typeof window.__ethereaAddToBag === 'function') {
                        serviceModal.classList.remove('is-open');
                        window.__ethereaAddToBag(prodId, true);
                    }
                });
            }
            if (sClose) sClose.addEventListener('click', closeAll);
            serviceModal.addEventListener('click', e => {
                if (e.target === serviceModal) closeAll();
            });
        }

        const bClose = document.getElementById('bm-close');
        const bForm = document.getElementById('booking-form');
        const bSuccess = document.getElementById('booking-success');
        const bService = document.getElementById('bm-service');
        const bSpecialist = document.getElementById('bm-specialist');
        const bDate = document.getElementById('bm-date');
        const bSlotsWrap = document.getElementById('bm-slots');
        const bAvailNote = document.getElementById('bm-avail-note');
        const bName = document.getElementById('bm-name');
        const bEmail = document.getElementById('bm-email');
        const bPhone = document.getElementById('bm-phone');
        const bPass = document.getElementById('bm-pass');
        const bPassBtn = document.getElementById('bm-pass-btn');
        const bPassNote = document.getElementById('bm-pass-note');
        const bNotes = document.getElementById('bm-notes');
        const bError = document.getElementById('bm-error');

        let selectedSlot = TIME_SLOTS[1];
        let latestConfirmedBooking = null;

        if (bService) {
            bService.innerHTML = SERVICES.map(
                s => `<option value="${s.id}">${s.title} — ${s.duration} (${s.price})</option>`
            ).join('');
        }
        if (bSpecialist) {
            bSpecialist.innerHTML = SPECIALISTS.map(sp => `<option value="${sp}">${sp}</option>`).join('');
        }

        async function refreshSlotAvailability() {
            if (!bSlotsWrap || !bDate || !bSpecialist) return;
            const date = bDate.value;
            const specialist = bSpecialist.value;
            let state = { blocked: false, reason: '', bookedTimes: [] };

            if (window.EthereaAuth && date && specialist) {
                state = await window.EthereaAuth.checkAvailability({ date, specialist });
            }

            if (bAvailNote) {
                if (state.blocked) {
                    bAvailNote.textContent = state.reason;
                    bAvailNote.style.color = 'var(--danger)';
                } else {
                    const openCount = TIME_SLOTS.length - (state.bookedTimes ? state.bookedTimes.length : 0);
                    bAvailNote.textContent = `${openCount} suite slots open on ${date}`;
                    bAvailNote.style.color = 'var(--ink-muted)';
                }
            }

            const booked = state.blocked ? TIME_SLOTS : (state.bookedTimes || []);
            if (booked.includes(selectedSlot)) {
                selectedSlot = TIME_SLOTS.find(s => !booked.includes(s)) || '';
            }

            bSlotsWrap.innerHTML = TIME_SLOTS.map(slot => {
                const isTaken = booked.includes(slot);
                const isSelected = !isTaken && slot === selectedSlot;
                return `
                    <button type="button" class="pill-btn slot-pill ${isSelected ? 'pill-btn--solid' : 'pill-btn--outline'}" data-slot="${slot}" ${isTaken ? 'disabled title="Already reserved"' : ''} style="padding:8px 14px; font-size:0.78rem;">
                        ${slot}${isTaken ? ' · Booked' : ''}
                    </button>
                `;
            }).join('');
        }

        if (bSlotsWrap) {
            bSlotsWrap.addEventListener('click', e => {
                const btn = e.target.closest('[data-slot]');
                if (!btn || btn.disabled) return;
                selectedSlot = btn.getAttribute('data-slot');
                bSlotsWrap.querySelectorAll('[data-slot]').forEach(el => {
                    if (!el.disabled) {
                        el.className = el === btn ? 'pill-btn slot-pill pill-btn--solid' : 'pill-btn slot-pill pill-btn--outline';
                    }
                });
            });
        }

        if (bDate) {
            const candidate = new Date();
            candidate.setDate(candidate.getDate() + 1);
            if (candidate.getDay() === 1) candidate.setDate(candidate.getDate() + 1);
            bDate.min = new Date().toISOString().split('T')[0];
            bDate.value = candidate.toISOString().split('T')[0];
            bDate.addEventListener('change', refreshSlotAvailability);
        }
        if (bSpecialist) {
            bSpecialist.addEventListener('change', refreshSlotAvailability);
        }

        if (bPassBtn && bPass && bPassNote) {
            bPassBtn.addEventListener('click', async () => {
                const code = bPass.value.trim();
                if (!code || !window.EthereaAuth) return;
                const res = await window.EthereaAuth.validatePass(code);
                if (!res.ok) {
                    bPassNote.textContent = res.error;
                    bPassNote.style.color = 'var(--danger)';
                } else {
                    const p = res.pass;
                    bPassNote.textContent = p.kind === 'suite-pass'
                        ? `Applied: ${p.title} (${p.creditsRemaining} credits left)`
                        : `Applied: ${p.title} (₹${p.balanceInr} balance)`;
                    bPassNote.style.color = 'var(--success)';
                }
            });
        }

        function openBookingModal(preselectServiceId) {
            if (bForm) bForm.style.display = 'block';
            if (bSuccess) bSuccess.style.display = 'none';
            if (bError) { bError.textContent = ''; bError.classList.remove('is-visible'); }
            if (bPassNote) bPassNote.textContent = '';
            if (bService && preselectServiceId) bService.value = preselectServiceId;

            if (window.EthereaAuth) {
                const session = window.EthereaAuth.getSession();
                if (session) {
                    if (bName && !bName.value) bName.value = session.name || '';
                    if (bEmail && !bEmail.value) bEmail.value = session.email || '';
                    if (bPhone && !bPhone.value) bPhone.value = session.phone || '';
                }
            }

            refreshSlotAvailability();
            bookingModal.classList.add('is-open');
            document.body.classList.add('modal-open');
        }

        window.__ethereaOpenBooking = openBookingModal;

        document.querySelectorAll('[data-open-booking]').forEach(trigger => {
            trigger.addEventListener('click', e => {
                e.preventDefault();
                openBookingModal(trigger.getAttribute('data-open-booking') || 'facial');
            });
        });

        if (bClose) bClose.addEventListener('click', closeAll);
        bookingModal.addEventListener('click', e => {
            if (e.target === bookingModal) closeAll();
        });
        document.addEventListener('keydown', e => {
            if (e.key === 'Escape' && bookingModal.classList.contains('is-open')) closeAll();
        });

        if (bForm) {
            bForm.addEventListener('submit', async e => {
                e.preventDefault();
                if (bError) { bError.textContent = ''; bError.classList.remove('is-visible'); }

                const pickedDate = bDate ? bDate.value : '';
                const nameVal = bName ? bName.value.trim() : '';
                const emailVal = bEmail ? bEmail.value.trim() : '';
                const phoneVal = bPhone ? bPhone.value.trim() : '';

                if (!nameVal || !emailVal || !phoneVal || !pickedDate || !selectedSlot) {
                    if (bError) {
                        bError.textContent = 'Please complete your name, email, phone, date, and an open time slot.';
                        bError.classList.add('is-visible');
                    }
                    return;
                }

                const svc = SERVICES.find(s => s.id === (bService ? bService.value : 'facial')) || SERVICES[0];

                if (window.EthereaAuth) {
                    const result = await window.EthereaAuth.addBooking({
                        service: svc.title,
                        price: svc.price,
                        duration: svc.duration,
                        specialist: bSpecialist ? bSpecialist.value : SPECIALISTS[0],
                        date: pickedDate,
                        time: selectedSlot,
                        guestName: nameVal,
                        email: emailVal,
                        phone: phoneVal,
                        passCode: bPass ? bPass.value.trim() : '',
                        notes: bNotes ? bNotes.value.trim() : ''
                    });

                    if (!result.ok) {
                        if (bError) {
                            bError.textContent = result.error;
                            bError.classList.add('is-visible');
                        }
                        refreshSlotAvailability();
                        return;
                    }
                    latestConfirmedBooking = result.booking;

                    bForm.style.display = 'none';
                    if (bSuccess && latestConfirmedBooking) {
                        document.getElementById('bs-ref').textContent = latestConfirmedBooking.id;
                        document.getElementById('bs-summary').textContent =
                            `${latestConfirmedBooking.service} with ${latestConfirmedBooking.specialist} on ${latestConfirmedBooking.date} at ${latestConfirmedBooking.time}.`;
                        const emailBox = document.getElementById('bs-email-preview');
                        if (emailBox) {
                            emailBox.textContent = result.emailPreview
                                ? `Confirmation sent to ${result.emailPreview.to}: “${result.emailPreview.subject}”`
                                : `Confirmation saved for ${latestConfirmedBooking.email}.`;
                        }
                        bSuccess.style.display = 'block';
                    }
                }
            });
        }

        const icsBtn = document.getElementById('bs-download-ics');
        if (icsBtn) {
            icsBtn.addEventListener('click', () => {
                if (latestConfirmedBooking && window.EthereaAuth) {
                    window.EthereaAuth.downloadCalendarInvite(latestConfirmedBooking);
                }
            });
        }
    }

    /* --- 9. Live Kolkata Studio Clock + Open-Meteo Climate Ritual API --- */
    function initKolkataLivePulse() {
        const statusDot = document.getElementById('studio-status-dot');
        const statusText = document.getElementById('studio-status-text');
        const weatherText = document.getElementById('kolkata-weather-text');
        const ritualLink = document.getElementById('kolkata-ritual-link');

        try {
            const now = new Date();
            const kolkataParts = new Intl.DateTimeFormat('en-US', {
                timeZone: 'Asia/Kolkata',
                weekday: 'short',
                hour: 'numeric',
                minute: '2-digit',
                hour12: false
            }).formatToParts(now);

            const weekday = kolkataParts.find(p => p.type === 'weekday')?.value || 'Tue';
            const hour = parseInt(kolkataParts.find(p => p.type === 'hour')?.value || '12', 10);
            const isMonday = weekday === 'Mon';
            const isOpen = !isMonday && hour >= 10 && hour < 19;

            if (statusDot) statusDot.classList.toggle('is-closed', !isOpen);
            if (statusText) {
                statusText.textContent = isOpen
                    ? 'Park Street Studio · Open today until 7:00 PM IST'
                    : isMonday
                        ? 'Park Street Studio · Closed Mondays (Opens Tue 10:00 AM)'
                        : 'Park Street Studio · Opens at 10:00 AM IST';
            }
        } catch (_) {
            if (statusText) statusText.textContent = 'Park Street Studio · Tue–Sun, 10:00 AM – 7:00 PM';
        }

        // 2) Live Open-Meteo API for Kolkata
        if (!weatherText) return;
        fetch('https://api.open-meteo.com/v1/forecast?latitude=22.5726&longitude=88.3639&current=temperature_2m,relative_humidity_2m,uv_index')
            .then(res => (res.ok ? res.json() : Promise.reject(new Error('Weather unavailable'))))
            .then(data => {
                const cur = data && data.current;
                if (!cur) return;
                const temp = Math.round(cur.temperature_2m);
                const humidity = Math.round(cur.relative_humidity_2m);
                const uv = typeof cur.uv_index === 'number' ? Math.round(cur.uv_index) : 0;

                window.__ethereaClimate = { temp, humidity, uv };

                // Subtle seasonal palette adaptation
                if (humidity >= 72) {
                    document.documentElement.style.setProperty('--sage-mist', '#E7EFEA');
                } else if (temp >= 31 || uv >= 6) {
                    document.documentElement.style.setProperty('--sage-mist', '#EFECE2');
                }

                let recommendedId = 'facial';
                let ritualName = 'Rejuvenating Facial';
                let reason = 'balanced hydration';

                if (humidity >= 72) {
                    recommendedId = 'hair';
                    ritualName = 'Editorial Hair & Scalp Reset';
                    reason = 'humidity-shield care';
                } else if (uv >= 6 || temp >= 31) {
                    recommendedId = 'facial';
                    ritualName = 'Cooling Barrier Facial';
                    reason = 'after-sun barrier recovery';
                } else {
                    recommendedId = 'massage';
                    ritualName = 'Botanical Massage';
                    reason = 'slow nervous-system reset';
                }

                weatherText.textContent = `Kolkata ${temp}°C · ${humidity}% humidity — Ideal for ${reason}:`;
                if (ritualLink) {
                    ritualLink.textContent = ritualName;
                    ritualLink.setAttribute('data-open-booking', recommendedId);
                }
            })
            .catch(() => {
                weatherText.textContent = 'Kolkata Sanctuary · Tailored botanical care for your skin barrier.';
            });
    }

    /* --- 10. Kinetic Word-by-Word Scroll Illumination (Inspo_Text.mp4) --- */
    function initKineticProse() {
        const blocks = document.querySelectorAll('.kinetic-prose');
        if (!blocks.length) return;

        blocks.forEach(block => {
            // Walk direct child nodes: split text nodes into .kp-word spans, keep inline emblems intact
            const nodes = Array.from(block.childNodes);
            const fragment = document.createDocumentFragment();

            nodes.forEach(node => {
                if (node.nodeType === Node.TEXT_NODE) {
                    const tokens = node.textContent.trim().split(/\s+/).filter(Boolean);
                    tokens.forEach(word => {
                        const span = document.createElement('span');
                        span.className = 'kp-word';
                        span.textContent = word;
                        fragment.appendChild(span);
                    });
                } else {
                    fragment.appendChild(node.cloneNode(true));
                }
            });

            block.innerHTML = '';
            block.appendChild(fragment);

            const words = block.querySelectorAll('.kp-word');
            if (!words.length) return;

            const paintProgress = progress => {
                const litCount = Math.round(progress * words.length);
                words.forEach((w, idx) => {
                    w.classList.toggle('is-lit', idx < litCount);
                });
            };

            const onScroll = () => {
                const rect = block.getBoundingClientRect();
                const vh = window.innerHeight || 800;
                const raw = (vh * 0.85 - rect.top) / (vh * 0.45 + rect.height);
                paintProgress(Math.min(1, Math.max(0, raw)));
            };
            onScroll();
            window.addEventListener('scroll', onScroll, { passive: true });
        });
    }

    /* --- 11. Interactive 3-Step Deck ("How a Visit Works") --- */
    function initVisitStepsDeck() {
        const pills = document.querySelectorAll('[data-step-target]');
        const slides = document.querySelectorAll('.step-slide');
        const track = document.getElementById('steps-deck-track');
        if (!pills.length || !slides.length || !track) return;

        let activeStep = 0;

        function setActiveStep(idx) {
            activeStep = Math.max(0, Math.min(slides.length - 1, idx));
            pills.forEach((p, i) => p.classList.toggle('is-active', i === activeStep));
            slides.forEach((s, i) => s.classList.toggle('is-active', i === activeStep));

            const targetSlide = slides[activeStep];
            if (targetSlide) {
                const offset = targetSlide.offsetLeft;
                track.style.transform = `translate3d(-${offset}px, 0, 0)`;
            }
        }

        pills.forEach(pill => {
            pill.addEventListener('click', () => {
                setActiveStep(parseInt(pill.getAttribute('data-step-target'), 10));
            });
        });

        slides.forEach((slide, idx) => {
            slide.addEventListener('click', () => setActiveStep(idx));
        });

        window.addEventListener('resize', () => setActiveStep(activeStep));
    }

    /* --- 12. Site-Wide 3D Tilt & Magnetic Buttons --- */
    function initSiteWideMicroMotion() {
        if (!window.matchMedia('(pointer: fine)').matches) return;

        // 3D interactive tilt on Moment gallery cards
        document.querySelectorAll('.moment-card').forEach(card => {
            card.addEventListener('mousemove', e => {
                const r = card.getBoundingClientRect();
                const rx = ((e.clientY - r.top) / r.height - 0.5) * -7;
                const ry = ((e.clientX - r.left) / r.width - 0.5) * 7;
                card.style.transform = `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-4px)`;
            });
            card.addEventListener('mouseleave', () => {
                card.style.transform = '';
            });
        });

        // Magnetic pull on primary action pills outside hero
        document.querySelectorAll('.pill-btn--solid, .pill-btn--white, .pill-btn--outline').forEach(btn => {
            btn.addEventListener('mousemove', e => {
                const r = btn.getBoundingClientRect();
                const dx = (e.clientX - (r.left + r.width / 2)) * 0.16;
                const dy = (e.clientY - (r.top + r.height / 2)) * 0.2;
                btn.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
            });
            btn.addEventListener('mouseleave', () => {
                btn.style.transform = '';
            });
        });
    }

    /* --- 13. Services / Home Apothecary Switcher --- */
    function initServicesAndApothecary() {
        const modeBtns = document.querySelectorAll('[data-services-mode]');
        const ritualsTrack = document.getElementById('services-rituals-track');
        const apothecaryTrack = document.getElementById('services-apothecary-track');
        if (!modeBtns.length || !ritualsTrack || !apothecaryTrack) return;

        apothecaryTrack.innerHTML = PRODUCTS.map((prod, idx) => `
            <article class="service-card" style="--card-i: ${idx};">
                <div class="service-card-head">
                    <h3>${prod.name}</h3>
                    <span class="service-card-meta">${prod.size}</span>
                </div>
                <div class="service-card-media">
                    <img src="${prod.image}" alt="${prod.name}" style="object-position: ${prod.pos || 'center 35%'};">
                </div>
                <p class="service-card-desc">${prod.description}</p>
                <div class="service-card-foot">
                    <span class="service-price">₹${prod.price.toLocaleString('en-IN')}</span>
                    <button type="button" class="pill-btn pill-btn--solid" data-add-bag="${prod.id}">
                        <span>Add to Bag</span>
                        <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M8 3v10M3 8h10"/></svg>
                    </button>
                </div>
            </article>
        `).join('');

        ritualsTrack.querySelectorAll('.service-card').forEach((card, idx) => {
            card.style.setProperty('--card-i', String(idx));
        });

        const toggleEl = document.querySelector('.segmented-toggle');
        const glider = window.EthereaUI ? window.EthereaUI.attachPillGlider(toggleEl, '.segmented-btn') : null;
        let animTimer = null;

        modeBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const mode = btn.getAttribute('data-services-mode');
                modeBtns.forEach(b => b.classList.toggle('is-active', b === btn));
                if (glider) glider.sync();

                const showApothecary = mode === 'apothecary';
                ritualsTrack.classList.toggle('is-hidden', showApothecary);
                apothecaryTrack.classList.toggle('is-hidden', !showApothecary);

                const activeTrack = showApothecary ? apothecaryTrack : ritualsTrack;
                activeTrack.classList.remove('is-animating');
                void activeTrack.offsetWidth;
                activeTrack.classList.add('is-animating');
                window.clearTimeout(animTimer);
                animTimer = window.setTimeout(() => activeTrack.classList.remove('is-animating'), 800);
            });
        });

        apothecaryTrack.addEventListener('click', e => {
            const addBtn = e.target.closest('[data-add-bag]');
            if (addBtn && typeof window.__ethereaAddToBag === 'function') {
                window.__ethereaAddToBag(addBtn.getAttribute('data-add-bag'), true);
            }
        });
    }

    /* --- 14. Before / After Barrier Hydration Slider --- */
    function initBeforeAfterSlider() {
        const box = document.getElementById('ba-compare');
        const afterWrap = document.getElementById('ba-after-wrap');
        const divider = document.getElementById('ba-divider');
        if (!box || !afterWrap || !divider) return;

        let dragging = false;

        function setPct(clientX) {
            const rect = box.getBoundingClientRect();
            const pct = Math.min(94, Math.max(6, ((clientX - rect.left) / rect.width) * 100));
            afterWrap.style.clipPath = `inset(0 0 0 ${pct.toFixed(1)}%)`;
            divider.style.left = `${pct.toFixed(1)}%`;
        }

        box.addEventListener('pointerdown', e => {
            dragging = true;
            box.setPointerCapture(e.pointerId);
            setPct(e.clientX);
        });
        box.addEventListener('pointermove', e => {
            if (dragging) setPct(e.clientX);
        });
        box.addEventListener('pointerup', () => { dragging = false; });
        box.addEventListener('pointercancel', () => { dragging = false; });
    }

    /* --- 15. Apothecary Bag Slide-Over Drawer & Checkout --- */
    function initBagDrawer() {
        const drawer = document.getElementById('bag-drawer');
        const closeBtn = document.getElementById('bag-close');
        const itemsWrap = document.getElementById('bag-items');
        const emptyEl = document.getElementById('bag-empty');
        const checkoutWrap = document.getElementById('bag-checkout-wrap');
        const subtotalEl = document.getElementById('bag-subtotal');
        const form = document.getElementById('bag-checkout-form');
        const successBox = document.getElementById('bag-success');
        const bagName = document.getElementById('bag-name');
        const bagEmail = document.getElementById('bag-email');
        const bagPhone = document.getElementById('bag-phone');
        const bagAddress = document.getElementById('bag-address');
        const bagPay = document.getElementById('bag-pay');
        const bagPass = document.getElementById('bag-pass');
        const bagErr = document.getElementById('bag-error');

        if (!drawer || !window.EthereaAuth) return;

        function updateBagCount() {
            const count = window.EthereaAuth.getBag().reduce((s, i) => s + i.qty, 0);
            document.querySelectorAll('[data-bag-count]').forEach(el => {
                el.textContent = String(count);
            });
        }

        function renderBag() {
            const bag = window.EthereaAuth.getBag();
            updateBagCount();
            if (!bag.length) {
                if (itemsWrap) itemsWrap.innerHTML = '';
                if (emptyEl) emptyEl.style.display = 'block';
                if (checkoutWrap) checkoutWrap.style.display = 'none';
                return;
            }
            if (emptyEl) emptyEl.style.display = 'none';
            if (checkoutWrap) checkoutWrap.style.display = 'block';

            let total = 0;
            itemsWrap.innerHTML = bag.map(item => {
                total += item.price * item.qty;
                return `
                    <div class="bag-item">
                        <div>
                            <strong style="font-size:0.92rem; display:block;">${item.name}</strong>
                            <span style="font-size:0.78rem; color:var(--ink-muted);">₹${item.price.toLocaleString('en-IN')}</span>
                        </div>
                        <div class="bag-item-qty">
                            <button type="button" data-qty-dec="${item.id}" aria-label="Decrease quantity">&minus;</button>
                            <span>${item.qty}</span>
                            <button type="button" data-qty-inc="${item.id}" aria-label="Increase quantity">+</button>
                        </div>
                    </div>
                `;
            }).join('');

            if (subtotalEl) subtotalEl.textContent = `₹${total.toLocaleString('en-IN')}`;
        }

        function openBag() {
            if (form) form.style.display = 'block';
            if (successBox) successBox.style.display = 'none';
            if (bagErr) { bagErr.textContent = ''; bagErr.classList.remove('is-visible'); }
            const session = window.EthereaAuth.getSession();
            if (session) {
                if (bagName && !bagName.value) bagName.value = session.name || '';
                if (bagEmail && !bagEmail.value) bagEmail.value = session.email || '';
                if (bagPhone && !bagPhone.value) bagPhone.value = session.phone || '';
            }
            renderBag();
            drawer.classList.add('is-open');
            document.body.classList.add('modal-open');
        }

        function closeBag() {
            drawer.classList.remove('is-open');
            document.body.classList.remove('modal-open');
        }

        window.__ethereaAddToBag = (productId, shouldOpen) => {
            const prod = PRODUCTS.find(p => p.id === productId);
            if (!prod) return;
            const bag = window.EthereaAuth.getBag();
            const existing = bag.find(i => i.id === prod.id);
            if (existing) existing.qty += 1;
            else bag.push({ id: prod.id, name: prod.name, price: prod.price, qty: 1 });
            window.EthereaAuth.saveBag(bag);
            renderBag();
            if (shouldOpen) openBag();
        };

        document.querySelectorAll('[data-open-bag]').forEach(btn => {
            btn.addEventListener('click', openBag);
        });
        if (closeBtn) closeBtn.addEventListener('click', closeBag);
        drawer.addEventListener('click', e => {
            if (e.target === drawer) closeBag();
        });

        if (itemsWrap) {
            itemsWrap.addEventListener('click', e => {
                const dec = e.target.closest('[data-qty-dec]');
                const inc = e.target.closest('[data-qty-inc]');
                const bag = window.EthereaAuth.getBag();
                if (dec) {
                    const id = dec.getAttribute('data-qty-dec');
                    const idx = bag.findIndex(i => i.id === id);
                    if (idx !== -1) {
                        bag[idx].qty -= 1;
                        if (bag[idx].qty <= 0) bag.splice(idx, 1);
                    }
                    window.EthereaAuth.saveBag(bag);
                    renderBag();
                } else if (inc) {
                    const id = inc.getAttribute('data-qty-inc');
                    const item = bag.find(i => i.id === id);
                    if (item) item.qty += 1;
                    window.EthereaAuth.saveBag(bag);
                    renderBag();
                }
            });
        }

        if (form) {
            form.addEventListener('submit', async e => {
                e.preventDefault();
                if (bagErr) { bagErr.textContent = ''; bagErr.classList.remove('is-visible'); }
                const bag = window.EthereaAuth.getBag();
                if (!bag.length) return;
                const guestName = bagName ? bagName.value.trim() : '';
                const email = bagEmail ? bagEmail.value.trim() : '';
                if (!guestName || !email) {
                    if (bagErr) {
                        bagErr.textContent = 'Please enter your name and email for your order receipt.';
                        bagErr.classList.add('is-visible');
                    }
                    return;
                }
                const res = await window.EthereaAuth.createOrder({
                    items: bag,
                    guestName,
                    email,
                    phone: bagPhone ? bagPhone.value.trim() : '',
                    address: bagAddress ? bagAddress.value.trim() : 'Park Street Studio Pickup',
                    paymentMethod: bagPay ? bagPay.value : 'UPI / Studio Pay',
                    passCode: bagPass ? bagPass.value.trim() : ''
                });
                if (!res.ok) {
                    if (bagErr) {
                        bagErr.textContent = res.error;
                        bagErr.classList.add('is-visible');
                    }
                    return;
                }
                renderBag();
                form.style.display = 'none';
                if (checkoutWrap) checkoutWrap.style.display = 'none';
                if (emptyEl) emptyEl.style.display = 'none';
                if (successBox) {
                    document.getElementById('bag-order-ref').textContent = res.order.orderRef;
                    document.getElementById('bag-order-summary').textContent =
                        `Total ₹${res.order.total.toLocaleString('en-IN')} (${res.order.paymentMethod}) · ${res.order.address}`;
                    successBox.style.display = 'block';
                }
            });
        }

        updateBagCount();
    }

    /* --- 16. Climate + Skin Barrier Diagnostic Wizard --- */
    function initDiagnosticWizard() {
        const modal = document.getElementById('diagnostic-modal');
        const closeBtn = document.getElementById('diag-close');
        const stepTitle = document.getElementById('diag-question');
        const optsWrap = document.getElementById('diag-options');
        const stepLabel = document.getElementById('diag-step-label');
        const quizPane = document.getElementById('diag-quiz-pane');
        const resultPane = document.getElementById('diag-result-pane');
        const bookBtn = document.getElementById('diag-book-btn');
        const bagBtn = document.getElementById('diag-bag-btn');

        if (!modal || !optsWrap) return;

        const QUESTIONS = [
            {
                key: 'feel',
                q: 'How does your skin feel by midday in Kolkata?',
                options: [
                    { label: 'Tight or flaky in AC', value: 'dry' },
                    { label: 'Shiny or congested', value: 'humid' },
                    { label: 'Easily flushed or reactive', value: 'sensitive' },
                    { label: 'Balanced, seeking glow', value: 'balanced' }
                ]
            },
            {
                key: 'goal',
                q: 'What would feel most restorative right now?',
                options: [
                    { label: 'Deep facial barrier reset', value: 'facial' },
                    { label: 'Tension & stress release', value: 'massage' },
                    { label: 'Humidity-proof hair & scalp', value: 'hair' },
                    { label: 'Clean nail & cuticle repair', value: 'nails' }
                ]
            },
            {
                key: 'tempo',
                q: 'Preferred studio fragrance & sensory profile?',
                options: [
                    { label: 'Zero fragrance (Pure botanical)', value: 'zero' },
                    { label: 'Earthy vetiver & sandalwood', value: 'vetiver' },
                    { label: 'Crisp rosemary & hibiscus', value: 'rosemary' },
                    { label: 'Soft camellia & rosewater', value: 'camellia' }
                ]
            }
        ];

        let stepIdx = 0;
        const answers = {};
        let currentPrescription = null;

        function buildPrescription() {
            const climate = window.__ethereaClimate || { temp: 28, humidity: 64, uv: 4 };
            const serviceId = answers.goal || 'facial';
            const svc = SERVICES.find(s => s.id === serviceId) || SERVICES[0];
            const prod = PRODUCTS.find(p => p.serviceId === serviceId) || PRODUCTS[0];

            let amStep = 'Gentle enzyme rinse + breathable mineral SPF 50.';
            let pmStep = 'Cold-pressed camellia lipid drops over damp skin.';
            if (answers.feel === 'humid' || climate.humidity >= 70) {
                amStep = 'Lightweight hydrosol mist + oil-free niacinamide veil for humidity.';
                pmStep = 'Botanical enzyme sponge cleanse + micro-drop barrier serum.';
            } else if (answers.feel === 'sensitive') {
                amStep = 'Fragrance-free rosewater compress + zinc barrier cream.';
                pmStep = 'Cool-pressed squalane calm seal with zero active acids.';
            }

            const summary = `${svc.title} paired with ${prod.name}`;
            const climateNote = `Calibrated for Kolkata (${climate.temp}°C · ${climate.humidity}% humidity · UV ${climate.uv})`;

            return {
                serviceId,
                productId: prod.id,
                summary,
                amStep,
                pmStep,
                recommendedService: svc.title,
                skinPreference: answers.feel === 'sensitive' ? 'Barrier Calm & Sensitive Care' : 'Hydration & Glow',
                climateNote
            };
        }

        async function renderStep() {
            if (stepIdx >= QUESTIONS.length) {
                currentPrescription = buildPrescription();
                if (quizPane) quizPane.style.display = 'none';
                if (resultPane) {
                    document.getElementById('diag-res-title').textContent = currentPrescription.summary;
                    document.getElementById('diag-res-climate').textContent = currentPrescription.climateNote;
                    document.getElementById('diag-res-am').textContent = currentPrescription.amStep;
                    document.getElementById('diag-res-pm').textContent = currentPrescription.pmStep;
                    if (bagBtn) {
                        const prod = PRODUCTS.find(p => p.id === currentPrescription.productId);
                        bagBtn.textContent = prod ? `Add ${prod.name}` : 'Add to Bag';
                    }
                    resultPane.style.display = 'block';
                }
                if (window.EthereaAuth && window.EthereaAuth.getSession()) {
                    await window.EthereaAuth.saveDiagnostic(currentPrescription);
                }
                return;
            }

            const curQ = QUESTIONS[stepIdx];
            if (stepLabel) stepLabel.textContent = `Step 0${stepIdx + 1} of 0${QUESTIONS.length}`;
            if (stepTitle) stepTitle.textContent = curQ.q;
            optsWrap.innerHTML = curQ.options.map(opt => `
                <button type="button" class="diag-opt" data-diag-val="${opt.value}">${opt.label}</button>
            `).join('');
        }

        function openDiag() {
            stepIdx = 0;
            if (quizPane) quizPane.style.display = 'block';
            if (resultPane) resultPane.style.display = 'none';
            renderStep();
            modal.classList.add('is-open');
            document.body.classList.add('modal-open');
        }

        function closeDiag() {
            modal.classList.remove('is-open');
            document.body.classList.remove('modal-open');
        }

        document.querySelectorAll('[data-open-diagnostic]').forEach(btn => {
            btn.addEventListener('click', e => {
                e.preventDefault();
                openDiag();
            });
        });

        optsWrap.addEventListener('click', e => {
            const btn = e.target.closest('[data-diag-val]');
            if (!btn) return;
            answers[QUESTIONS[stepIdx].key] = btn.getAttribute('data-diag-val');
            stepIdx += 1;
            renderStep();
        });

        if (bookBtn) {
            bookBtn.addEventListener('click', () => {
                closeDiag();
                if (currentPrescription && typeof window.__ethereaOpenBooking === 'function') {
                    window.__ethereaOpenBooking(currentPrescription.serviceId);
                }
            });
        }
        if (bagBtn) {
            bagBtn.addEventListener('click', () => {
                closeDiag();
                if (currentPrescription && typeof window.__ethereaAddToBag === 'function') {
                    window.__ethereaAddToBag(currentPrescription.productId, true);
                }
            });
        }
        if (closeBtn) closeBtn.addEventListener('click', closeDiag);
        modal.addEventListener('click', e => {
            if (e.target === modal) closeDiag();
        });
    }

    /* --- 17. Digital Ritual Passes Modal --- */
    function initPassesModal() {
        const modal = document.getElementById('passes-modal');
        const closeBtn = document.getElementById('passes-close');
        const statusEl = document.getElementById('passes-status');
        if (!modal) return;

        const open = () => {
            if (statusEl) statusEl.style.display = 'none';
            modal.classList.add('is-open');
            document.body.classList.add('modal-open');
        };
        const close = () => {
            modal.classList.remove('is-open');
            document.body.classList.remove('modal-open');
        };

        document.querySelectorAll('[data-open-passes]').forEach(el => {
            el.addEventListener('click', e => {
                e.preventDefault();
                open();
            });
        });

        modal.querySelectorAll('[data-buy-pass]').forEach(btn => {
            btn.addEventListener('click', async () => {
                if (!window.EthereaAuth || !window.EthereaAuth.getSession()) {
                    window.location.href = 'login.html';
                    return;
                }
                const kind = btn.getAttribute('data-buy-pass');
                const res = await window.EthereaAuth.purchasePass({ kind });
                if (res.ok && statusEl) {
                    statusEl.textContent = `Issued code ${res.pass.code} — saved to your Member Account & ready to apply at checkout.`;
                    statusEl.className = 'form-banner form-banner--success is-visible';
                    statusEl.style.display = 'block';
                }
            });
        });

        if (closeBtn) closeBtn.addEventListener('click', close);
        modal.addEventListener('click', e => {
            if (e.target === modal) close();
        });
    }

    /* --- 18. Monochrome Park Street Studio Map Drawer --- */
    function initMapDrawer() {
        const drawer = document.getElementById('map-drawer');
        const closeBtn = document.getElementById('map-close');
        if (!drawer) return;

        const open = () => {
            drawer.classList.add('is-open');
            document.body.classList.add('modal-open');
        };
        const close = () => {
            drawer.classList.remove('is-open');
            document.body.classList.remove('modal-open');
        };

        document.querySelectorAll('[data-open-map]').forEach(el => {
            el.addEventListener('click', e => {
                e.preventDefault();
                open();
            });
        });
        if (closeBtn) closeBtn.addEventListener('click', close);
        drawer.addEventListener('click', e => {
            if (e.target === drawer) close();
        });
    }
})(window, document);
