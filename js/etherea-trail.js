/**
 * Etherea Atelier Photo Trail — 60fps Live GPU-Composited Engine
 * Drops high-res editorial frames along pointer / touch movement, then settles & fades.
 */
(function () {
    'use strict';

    const GALLERY_ITEMS = [
        { src: 'images/trail-01.jpg', title: 'Camellia Dropper · Still 01', shape: 'portrait', group: 'apothecary' },
        { src: 'images/trail-02.jpg', title: 'Park Street Suite · Still 02', shape: 'landscape', group: 'sanctuary' },
        { src: 'images/trail-03.jpg', title: 'Golden Hour Glass Skin · Still 03', shape: 'portrait', group: 'sanctuary' },
        { src: 'images/trail-04.jpg', title: 'Jade Sculpt Stones · Still 04', shape: 'square', group: 'apothecary' },
        { src: 'images/trail-05.jpg', title: 'Botanical Oil Pour · Still 05', shape: 'landscape', group: 'apothecary' },
        { src: 'images/trail-06.jpg', title: 'Pearl Nails & White Tea · Still 06', shape: 'landscape', group: 'apothecary' },
        { src: 'images/trail-07.jpg', title: 'Chestnut Silk Waves · Still 07', shape: 'portrait', group: 'sanctuary' },
        { src: 'images/trail-08.jpg', title: 'Herbal Steam Vessel · Still 08', shape: 'landscape', group: 'apothecary' },
        { src: 'images/gallery-1.jpg', title: 'Aesthetic Suite · Still 09', shape: 'landscape', group: 'sanctuary' },
        { src: 'images/gallery-2.jpg', title: 'Dermal Mapping · Still 10', shape: 'portrait', group: 'sanctuary' },
        { src: 'images/gallery-3.jpg', title: 'Editorial Bob · Still 11', shape: 'portrait', group: 'sanctuary' },
        { src: 'images/gallery-4.jpg', title: 'Botanical Facial · Still 12', shape: 'landscape', group: 'apothecary' },
        { src: 'images/gallery-5.jpg', title: 'Enzyme Sponge Cleanse · Still 13', shape: 'portrait', group: 'apothecary' },
        { src: 'images/gallery-6.jpg', title: 'Rosemary Blowout · Still 14', shape: 'portrait', group: 'sanctuary' },
        { src: 'images/gallery-7.jpg', title: 'Calm Tea Lounge · Still 15', shape: 'landscape', group: 'sanctuary' },
        { src: 'images/gallery-8.jpg', title: 'Evening Waves · Still 16', shape: 'portrait', group: 'sanctuary' },
        { src: 'images/gallery-9.jpg', title: 'Precision Care · Still 17', shape: 'landscape', group: 'apothecary' },
        { src: 'images/gallery-10.jpg', title: 'Sandalwood Touch · Still 18', shape: 'landscape', group: 'apothecary' }
    ];

    const CADENCE_PX = {
        tight: 48,
        balanced: 82,
        airy: 128
    };

    const TEMPO_MS = {
        brisk: 850,
        linger: 1450,
        echo: 2200
    };

    const POOL_SIZE = 16;
    let imagesPreloaded = false;

    function preloadStudioImages() {
        if (imagesPreloaded) return;
        imagesPreloaded = true;
        GALLERY_ITEMS.forEach(item => {
            const img = new Image();
            img.decoding = 'async';
            img.src = item.src;
            if (typeof img.decode === 'function') {
                img.decode().catch(() => null);
            }
        });
    }

    function easeOutCubic(t) {
        return 1 - Math.pow(1 - t, 3);
    }

    function mountPhotoTrail(playground, options = {}) {
        if (!playground) return null;
        const stage = options.stage || playground.querySelector('.trail-stage');
        if (!stage) return null;

        preloadStudioImages();

        const captionPill = options.captionEl || playground.querySelector('[data-trail-caption]');
        const defaultCaption = captionPill ? captionPill.textContent : 'Move cursor across canvas';

        const state = {
            collection: 'all',
            cadence: options.cadence || 'balanced',
            tempo: options.tempo || 'linger',
            matted: Boolean(options.matted),
            dropIdx: 0,
            totalDropped: 0
        };

        if (state.matted) {
            playground.classList.add('is-matted');
        }

        const pool = [];
        for (let i = 0; i < POOL_SIZE; i++) {
            const frame = document.createElement('div');
            frame.className = 'trail-frame';
            frame.setAttribute('aria-hidden', 'true');
            const img = document.createElement('img');
            img.alt = '';
            img.decoding = 'async';
            img.draggable = false;
            frame.appendChild(img);
            stage.appendChild(frame);

            pool.push({
                el: frame,
                img,
                active: false,
                startTime: 0,
                duration: 1450,
                x: 0,
                y: 0,
                vx: 0,
                vy: 14,
                tilt: 0
            });
        }

        let poolCursor = 0;
        let lastSpawnX = -9999;
        let lastSpawnY = -9999;
        let lastMoveTime = 0;
        let rafId = null;
        let stageRect = playground.getBoundingClientRect();

        function refreshStageRect() {
            stageRect = playground.getBoundingClientRect();
        }
        window.addEventListener('resize', refreshStageRect, { passive: true });
        window.addEventListener('scroll', refreshStageRect, { passive: true });

        function getFilteredItems() {
            if (state.collection === 'all') return GALLERY_ITEMS;
            return GALLERY_ITEMS.filter(item => item.group === state.collection);
        }

        function clearTrail() {
            for (let i = 0; i < pool.length; i++) {
                pool[i].active = false;
                pool[i].el.style.opacity = '0';
                pool[i].el.style.transform = 'translate3d(-9999px, -9999px, 0)';
            }
            playground.classList.remove('has-active-trail');
            if (captionPill) {
                captionPill.textContent = defaultCaption;
            }
        }

        function spawnPhoto(clientX, clientY, moveVx, moveVy) {
            refreshStageRect();
            const items = getFilteredItems();
            const item = items[state.dropIdx % items.length];
            state.dropIdx++;
            state.totalDropped++;

            const slot = pool[poolCursor];
            poolCursor = (poolCursor + 1) % POOL_SIZE;

            if (slot.img.getAttribute('src') !== item.src) {
                slot.img.src = item.src;
            }
            slot.el.classList.toggle('is-landscape', item.shape === 'landscape');
            slot.el.classList.toggle('is-square', item.shape === 'square');

            slot.x = clientX - stageRect.left;
            slot.y = clientY - stageRect.top;
            slot.vx = Math.max(-22, Math.min(22, moveVx * 0.35));
            slot.vy = 14 + Math.max(-8, Math.min(18, moveVy * 0.25));
            slot.tilt = ((state.dropIdx % 2 === 0 ? 1 : -1) * (2.5 + (state.dropIdx % 5) * 1.1));
            slot.duration = TEMPO_MS[state.tempo] || 1450;
            slot.startTime = performance.now();
            slot.active = true;
            slot.el.style.zIndex = String(10 + (state.totalDropped % 40));

            if (captionPill) {
                captionPill.textContent = item.title;
            }

            if (!rafId) {
                playground.classList.add('has-active-trail');
                rafId = requestAnimationFrame(tick);
            }
        }

        function tick(now) {
            let anyActive = false;
            for (let i = 0; i < pool.length; i++) {
                const slot = pool[i];
                if (!slot.active) continue;

                const elapsed = now - slot.startTime;
                const progress = elapsed / slot.duration;

                if (progress >= 1) {
                    slot.active = false;
                    slot.el.style.opacity = '0';
                    slot.el.style.transform = 'translate3d(-9999px, -9999px, 0)';
                    continue;
                }

                anyActive = true;

                let opacity = 1;
                let scale = 1;
                if (progress < 0.16) {
                    const enter = easeOutCubic(progress / 0.16);
                    opacity = enter;
                    scale = 0.88 + 0.12 * enter;
                } else if (progress > 0.56) {
                    const fade = (progress - 0.56) / 0.44;
                    opacity = 1 - Math.pow(fade, 1.5);
                    scale = 1 - 0.04 * fade;
                }

                const drift = easeOutCubic(progress);
                const x = slot.x + slot.vx * drift;
                const y = slot.y + slot.vy * drift;

                slot.el.style.opacity = opacity.toFixed(3);
                slot.el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) rotate(${slot.tilt.toFixed(2)}deg) scale(${scale.toFixed(3)})`;
            }

            playground.classList.toggle('has-active-trail', anyActive);
            if (anyActive) {
                rafId = requestAnimationFrame(tick);
            } else {
                rafId = null;
            }
        }

        function isIgnoredTarget(target) {
            return Boolean(target && target.closest('.trail-dock, .trail-inline-cta, a, button'));
        }

        function handleMove(clientX, clientY, target) {
            if (isIgnoredTarget(target)) return;

            const minDist = CADENCE_PX[state.cadence] || 82;
            const dx = clientX - lastSpawnX;
            const dy = clientY - lastSpawnY;
            if (Math.hypot(dx, dy) < minDist) return;

            const now = performance.now();
            const dt = Math.max(12, now - lastMoveTime);
            const vx = (dx / dt) * 18;
            const vy = (dy / dt) * 18;

            lastSpawnX = clientX;
            lastSpawnY = clientY;
            lastMoveTime = now;
            spawnPhoto(clientX, clientY, vx, vy);
        }

        playground.addEventListener('pointermove', e => {
            handleMove(e.clientX, e.clientY, e.target);
        }, { passive: true });

        playground.addEventListener('pointerdown', e => {
            if (isIgnoredTarget(e.target)) return;
            lastSpawnX = e.clientX;
            lastSpawnY = e.clientY;
            lastMoveTime = performance.now();
            spawnPhoto(e.clientX, e.clientY, 0, 12);
        });

        playground.addEventListener('touchmove', e => {
            if (!e.touches || !e.touches.length) return;
            const t = e.touches[0];
            handleMove(t.clientX, t.clientY, e.target);
        }, { passive: true });

        return {
            state,
            clearTrail,
            setCollection: g => { state.collection = g; state.dropIdx = 0; },
            setCadence: c => { state.cadence = c; },
            setTempo: t => { state.tempo = t; },
            setMatted: m => {
                state.matted = Boolean(m);
                playground.classList.toggle('is-matted', state.matted);
            }
        };
    }

    window.EthereaPhotoTrail = { mount: mountPhotoTrail };

    document.addEventListener('DOMContentLoaded', () => {
        if (window.EthereaAuth && document.getElementById('trail-playground')) {
            window.EthereaAuth.syncHeaderAuth();
        }

        if (document.body.classList.contains('trail-body')) {
            const mobileBtn = document.getElementById('mobile-toggle');
            const mobileDrawer = document.getElementById('mobile-drawer');
            if (mobileBtn && mobileDrawer) {
                mobileBtn.addEventListener('click', () => {
                    const open = mobileDrawer.classList.toggle('is-open');
                    mobileBtn.classList.toggle('is-open', open);
                    mobileBtn.setAttribute('aria-expanded', String(open));
                });
                mobileDrawer.querySelectorAll('a').forEach(a => {
                    a.addEventListener('click', () => {
                        mobileDrawer.classList.remove('is-open');
                        mobileBtn.classList.remove('is-open');
                        mobileBtn.setAttribute('aria-expanded', 'false');
                    });
                });
            }
        }

        // 1. Standalone Atelier Photo Trail Page
        const fullPlayground = document.getElementById('trail-playground');
        if (fullPlayground) {
            const instance = mountPhotoTrail(fullPlayground, {
                stage: document.getElementById('trail-stage'),
                captionEl: document.getElementById('trail-caption-pill')
            });

            if (instance) {
                const gliders = new Map();
                if (window.EthereaUI) {
                    document.querySelectorAll('.trail-dock .trail-group').forEach(grp => {
                        gliders.set(grp, window.EthereaUI.attachPillGlider(grp, '.trail-chip'));
                    });
                }

                const bindGroup = (attr, applyFn) => {
                    const els = document.querySelectorAll(`[${attr}]`);
                    els.forEach(btn => {
                        btn.addEventListener('click', () => {
                            applyFn(btn.getAttribute(attr));
                            els.forEach(b => b.classList.toggle('is-active', b === btn));
                            const grp = btn.closest('.trail-group');
                            const g = gliders.get(grp);
                            if (g) g.sync();
                        });
                    });
                };

                bindGroup('data-trail-group', v => instance.setCollection(v));
                bindGroup('data-trail-cadence', v => instance.setCadence(v));
                bindGroup('data-trail-tempo', v => instance.setTempo(v));
                bindGroup('data-trail-frame', v => instance.setMatted(v === 'matted'));

                const clearBtn = document.getElementById('trail-clear-btn');
                if (clearBtn) clearBtn.addEventListener('click', instance.clearTrail);
            }
        }

        // 2. Homepage Inline Trace Lookbook Band (Option 1 — keeps hero quiet)
        const inlinePlayground = document.getElementById('trace-lookbook');
        if (inlinePlayground) {
            mountPhotoTrail(inlinePlayground, {
                stage: document.getElementById('home-trail-stage'),
                captionEl: document.getElementById('home-trail-caption'),
                cadence: 'balanced',
                tempo: 'linger'
            });
        }
    });
})();
