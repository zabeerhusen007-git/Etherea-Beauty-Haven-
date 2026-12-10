/**
 * Etherea Hanging Pull Cord & Smooth Evening Dark Mode Engine
 * 60fps Verlet-spring chain physics + high-DPI SVG braided cord & brass/ceramic finial.
 */
(function () {
    'use strict';

    const STORAGE_KEY = 'etherea_theme';
    const SVG_NS = 'http://www.w3.org/2000/svg';

    function applyTheme(dark, animate) {
        const root = document.documentElement;
        if (animate) {
            root.classList.add('theme-transitioning');
            window.clearTimeout(applyTheme._timer);
            applyTheme._timer = window.setTimeout(() => {
                root.classList.remove('theme-transitioning');
            }, 1300);
        }
        root.classList.toggle('is-dark-mode', Boolean(dark));
        try {
            localStorage.setItem(STORAGE_KEY, dark ? 'dark' : 'light');
        } catch (_) {}

        const switchEl = document.getElementById('etherea-cord-switch');
        if (switchEl) {
            switchEl.setAttribute('aria-checked', String(Boolean(dark)));
            switchEl.setAttribute('aria-label', dark ? 'Pull cord to switch to daylight mode' : 'Pull cord to switch to dark mode');
        }
        const hintEl = document.getElementById('etherea-cord-hint');
        if (hintEl) {
            hintEl.textContent = dark ? 'Pull · Daylight' : 'Pull · Evening';
        }
    }

    function buildCordDOM() {
        const wrap = document.createElement('div');
        wrap.className = 'cord-rig';
        wrap.id = 'etherea-cord-rig';

        const isDark = document.documentElement.classList.contains('is-dark-mode');

        const svg = document.createElementNS(SVG_NS, 'svg');
        svg.setAttribute('class', 'cord-svg');
        svg.setAttribute('viewBox', '0 0 88 260');
        svg.setAttribute('width', '88');
        svg.setAttribute('height', '260');
        svg.setAttribute('aria-hidden', 'true');

        svg.innerHTML = `
            <defs>
                <linearGradient id="cord-brass-plate" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stop-color="#8A6E3F"/>
                    <stop offset="35%" stop-color="#DFC48D"/>
                    <stop offset="68%" stop-color="#B08D55"/>
                    <stop offset="100%" stop-color="#6F562F"/>
                </linearGradient>
                <linearGradient id="cord-rope-grad" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stop-color="#A89A84"/>
                    <stop offset="50%" stop-color="#E7DEC9"/>
                    <stop offset="100%" stop-color="#8C7E69"/>
                </linearGradient>
                <radialGradient id="cord-knob-light" cx="34%" cy="28%" r="72%">
                    <stop offset="0%" stop-color="#FFFFFF"/>
                    <stop offset="48%" stop-color="#EDE5D8"/>
                    <stop offset="100%" stop-color="#B6AA96"/>
                </radialGradient>
                <radialGradient id="cord-knob-dark" cx="34%" cy="28%" r="72%">
                    <stop offset="0%" stop-color="#5B4D3F"/>
                    <stop offset="55%" stop-color="#2D251E"/>
                    <stop offset="100%" stop-color="#14100C"/>
                </radialGradient>
                <radialGradient id="cord-amber-glow" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stop-color="#FFE6A8" stop-opacity="0.95"/>
                    <stop offset="50%" stop-color="#E7C986" stop-opacity="0.38"/>
                    <stop offset="100%" stop-color="#E7C986" stop-opacity="0"/>
                </radialGradient>
                <filter id="cord-soft-shadow" x="-30%" y="-10%" width="160%" height="140%">
                    <feDropShadow dx="2" dy="4" stdDeviation="2.4" flood-color="#14110E" flood-opacity="0.22"/>
                </filter>
            </defs>

            <!-- Brushed brass ceiling anchor escutcheon -->
            <rect x="30" y="0" width="28" height="5" rx="1.5" fill="url(#cord-brass-plate)"/>
            <path d="M 38 5 L 50 5 L 47 13 L 41 13 Z" fill="url(#cord-brass-plate)"/>
            <circle cx="44" cy="14" r="3" fill="#7D6238"/>

            <!-- Braided cord layers -->
            <g filter="url(#cord-soft-shadow)">
                <path id="cord-path-base" fill="none" stroke="url(#cord-rope-grad)" stroke-width="3.2" stroke-linecap="round"/>
                <path id="cord-path-weave" fill="none" stroke="rgba(255,255,255,0.44)" stroke-width="1.3" stroke-dasharray="2.4 3.6" stroke-linecap="round"/>
            </g>

            <!-- Turned brass & porcelain/bronze luminaire finial -->
            <g id="cord-finial" filter="url(#cord-soft-shadow)">
                <circle class="cord-halo" cx="0" cy="16" r="22" fill="url(#cord-amber-glow)"/>
                <!-- Top brass crimp collar -->
                <rect x="-3.8" y="-2" width="7.6" height="5" rx="1.5" fill="url(#cord-brass-plate)"/>
                <ellipse cx="0" cy="4.2" rx="5.2" ry="1.8" fill="url(#cord-brass-plate)"/>
                <!-- Sculpted weighted acorn bell -->
                <path class="cord-bell" d="M -5.4 5.4 C -8.6 11.2 -8.2 21.8 -3.4 26.2 C -1.4 28.0 1.4 28.0 3.4 26.2 C 8.2 21.8 8.6 11.2 5.4 5.4 Z"/>
                <!-- Bottom brass jewel tip -->
                <circle cx="0" cy="28.2" r="2.6" fill="url(#cord-brass-plate)"/>
                <circle class="cord-led" cx="0" cy="17.5" r="1.9"/>
            </g>
        `;

        const hitBtn = document.createElement('button');
        hitBtn.type = 'button';
        hitBtn.id = 'etherea-cord-switch';
        hitBtn.className = 'cord-hit-target';
        hitBtn.setAttribute('role', 'switch');
        hitBtn.setAttribute('aria-checked', String(isDark));
        hitBtn.setAttribute('aria-label', isDark ? 'Pull cord to switch to daylight mode' : 'Pull cord to switch to dark mode');

        const hint = document.createElement('span');
        hint.id = 'etherea-cord-hint';
        hint.className = 'cord-hint';
        hint.textContent = isDark ? 'Pull · Daylight' : 'Pull · Evening';

        wrap.appendChild(svg);
        wrap.appendChild(hitBtn);
        wrap.appendChild(hint);
        document.body.appendChild(wrap);

        return { wrap, svg, hitBtn, hint };
    }

    function initCordPhysics() {
        if (document.getElementById('etherea-cord-rig')) return;

        const { wrap, hitBtn, hint } = buildCordDOM();
        const pathBase = document.getElementById('cord-path-base');
        const pathWeave = document.getElementById('cord-path-weave');
        const finialGroup = document.getElementById('cord-finial');
        if (!pathBase || !pathWeave || !finialGroup) return;

        const ANCHOR_X = 44;
        const ANCHOR_Y = 14;
        const VIEWBOX_W = 88;
        const NODE_COUNT = 6;
        const isCompact = () => window.innerWidth <= 768;
        const getSegLen = () => (isCompact() ? 16 : 21);
        const PULL_TRIGGER_OFFSET = 24;

        const getScale = () => {
            const w = wrap.getBoundingClientRect().width;
            return w > 0 ? w / VIEWBOX_W : 1.34;
        };

        const nodes = [];
        for (let i = 0; i < NODE_COUNT; i++) {
            const y = ANCHOR_Y + i * getSegLen();
            nodes.push({ x: ANCHOR_X, y, oldX: ANCHOR_X, oldY: y });
        }

        let dragging = false;
        let pulledThisDrag = false;
        let pointerStartX = 0;
        let pointerStartY = 0;
        let grabOffsetX = 0;
        let grabOffsetY = 0;
        let dragTargetX = ANCHOR_X;
        let dragTargetY = ANCHOR_Y + (NODE_COUNT - 1) * getSegLen();
        let rafId = null;
        let lastTime = performance.now();
        let settledFrames = 0;
        let lastScrollY = window.scrollY || 0;

        function wakePhysics() {
            settledFrames = 0;
            if (!rafId) {
                lastTime = performance.now();
                rafId = requestAnimationFrame(step);
            }
        }

        function buildSmoothSpline() {
            let d = `M ${nodes[0].x.toFixed(2)} ${nodes[0].y.toFixed(2)}`;
            for (let i = 1; i < nodes.length - 1; i++) {
                const xc = ((nodes[i].x + nodes[i + 1].x) * 0.5).toFixed(2);
                const yc = ((nodes[i].y + nodes[i + 1].y) * 0.5).toFixed(2);
                d += ` Q ${nodes[i].x.toFixed(2)} ${nodes[i].y.toFixed(2)} ${xc} ${yc}`;
            }
            const last = nodes[nodes.length - 1];
            d += ` T ${last.x.toFixed(2)} ${last.y.toFixed(2)}`;
            return d;
        }

        function renderSVG() {
            const d = buildSmoothSpline();
            pathBase.setAttribute('d', d);
            pathWeave.setAttribute('d', d);

            const tip = nodes[nodes.length - 1];
            const prev = nodes[nodes.length - 2];
            const angleRad = Math.atan2(tip.x - prev.x, tip.y - prev.y);
            const deg = -(angleRad * 180) / Math.PI;
            finialGroup.setAttribute('transform', `translate(${tip.x.toFixed(2)}, ${tip.y.toFixed(2)}) rotate(${deg.toFixed(2)})`);

            // Position accessible grab hitbox & micro label cleanly at scaled DOM pixels
            const scale = getScale();
            hitBtn.style.transform = `translate3d(${(tip.x * scale).toFixed(1)}px, ${(tip.y * scale).toFixed(1)}px, 0)`;
            if (hint) {
                hint.style.transform = `translate3d(0, ${(tip.y * scale + 6).toFixed(1)}px, 0)`;
            }
        }

        function step(now) {
            const dt = Math.min(0.025, Math.max(0.004, (now - lastTime) / 1000));
            lastTime = now;

            const segLen = getSegLen();
            const restBottomY = ANCHOR_Y + (NODE_COUNT - 1) * segLen;

            // 1. Calmed Verlet integration with weighty damping & soft plumb centering
            const gravity = 2100;
            const damping = dragging ? 0.82 : 0.925;

            for (let i = 1; i < NODE_COUNT; i++) {
                const n = nodes[i];
                const vx = (n.x - n.oldX) * damping;
                const vy = (n.y - n.oldY) * damping;
                n.oldX = n.x;
                n.oldY = n.y;
                n.x += vx + (dragging ? 0 : (ANCHOR_X - n.x) * 0.025);
                n.y += vy + gravity * dt * dt;
            }

            // 2. Distance constraints with realistic elastic stretch under active downward pull
            const maxSeg = segLen * 1.62;
            const pullSpan = Math.hypot(dragTargetX - ANCHOR_X, dragTargetY - ANCHOR_Y);
            const activeSeg = dragging
                ? Math.max(segLen, Math.min(maxSeg, pullSpan / (NODE_COUNT - 1)))
                : segLen;
            const maxTipY = ANCHOR_Y + (NODE_COUNT - 1) * maxSeg;

            for (let iter = 0; iter < 6; iter++) {
                nodes[0].x = ANCHOR_X;
                nodes[0].y = ANCHOR_Y;
                if (dragging) {
                    const last = nodes[NODE_COUNT - 1];
                    last.x += (dragTargetX - last.x) * 0.55;
                    last.y += (Math.min(maxTipY, dragTargetY) - last.y) * 0.55;
                }

                for (let i = 0; i < NODE_COUNT - 1; i++) {
                    const a = nodes[i];
                    const b = nodes[i + 1];
                    const dx = b.x - a.x;
                    const dy = b.y - a.y;
                    const dist = Math.hypot(dx, dy) || 0.0001;
                    const diff = (dist - activeSeg) / dist;

                    if (i === 0) {
                        b.x -= dx * diff;
                        b.y -= dy * diff;
                    } else if (dragging && i === NODE_COUNT - 2) {
                        a.x += dx * diff;
                        a.y += dy * diff;
                    } else {
                        a.x += dx * diff * 0.5;
                        a.y += dy * diff * 0.5;
                        b.x -= dx * diff * 0.5;
                        b.y -= dy * diff * 0.5;
                    }
                }
            }

            // Clamp inside SVG canvas horizontally
            const tip = nodes[NODE_COUNT - 1];
            tip.x = Math.max(14, Math.min(74, tip.x));
            tip.y = Math.max(ANCHOR_Y + 24, Math.min(220, tip.y));

            renderSVG();

            // Check threshold during pull
            if (dragging && !pulledThisDrag && (tip.y - restBottomY) >= PULL_TRIGGER_OFFSET) {
                pulledThisDrag = true;
                const nextDark = !document.documentElement.classList.contains('is-dark-mode');
                applyTheme(nextDark, true);
                if (typeof navigator.vibrate === 'function') {
                    navigator.vibrate(14);
                }
                wrap.classList.add('is-triggered');
                window.setTimeout(() => wrap.classList.remove('is-triggered'), 280);
            }

            // Measure motion to pause rAF at zero idle cost
            let totalMotion = 0;
            for (let i = 1; i < NODE_COUNT; i++) {
                totalMotion += Math.abs(nodes[i].x - nodes[i].oldX) + Math.abs(nodes[i].y - nodes[i].oldY);
            }
            if (!dragging && totalMotion < 0.08) {
                settledFrames++;
                if (settledFrames > 28) {
                    rafId = null;
                    return;
                }
            } else {
                settledFrames = 0;
            }

            rafId = requestAnimationFrame(step);
        }

        // Subtle weighty scroll sway (muted so cord stays easy to click)
        window.addEventListener('scroll', () => {
            const cur = window.scrollY || 0;
            const delta = Math.max(-28, Math.min(28, cur - lastScrollY));
            lastScrollY = cur;
            if (Math.abs(delta) > 1 && !dragging) {
                nodes[NODE_COUNT - 1].x -= delta * 0.028;
                nodes[NODE_COUNT - 2].x -= delta * 0.014;
                wakePhysics();
            }
        }, { passive: true });

        // Grab & pull down physics (no hover dodge — keeps clicking effortless)
        hitBtn.addEventListener('pointerdown', e => {
            e.preventDefault();
            dragging = true;
            pulledThisDrag = false;
            pointerStartX = e.clientX;
            pointerStartY = e.clientY;
            wrap.classList.add('is-pulling');
            try { hitBtn.setPointerCapture(e.pointerId); } catch (_) {}

            const rect = wrap.getBoundingClientRect();
            const scale = getScale();
            const tip = nodes[NODE_COUNT - 1];
            const px = (e.clientX - rect.left) / scale;
            const py = (e.clientY - rect.top) / scale;
            grabOffsetX = tip.x - px;
            grabOffsetY = tip.y - py;
            dragTargetX = Math.max(20, Math.min(68, px + grabOffsetX));
            dragTargetY = Math.max(ANCHOR_Y + 40, Math.min(205, py + grabOffsetY));
            wakePhysics();
        });

        window.addEventListener('pointermove', e => {
            if (!dragging) return;
            const rect = wrap.getBoundingClientRect();
            const scale = getScale();
            const px = (e.clientX - rect.left) / scale;
            const py = (e.clientY - rect.top) / scale;
            dragTargetX = Math.max(20, Math.min(68, px + grabOffsetX));
            dragTargetY = Math.max(ANCHOR_Y + 40, Math.min(205, py + grabOffsetY));
            wakePhysics();
        }, { passive: true });

        function endPull(e) {
            if (!dragging) return;
            dragging = false;
            wrap.classList.remove('is-pulling');

            const moveDist = e ? Math.hypot(e.clientX - pointerStartX, e.clientY - pointerStartY) : 0;
            if (!pulledThisDrag && moveDist < 18) {
                const tip = nodes[NODE_COUNT - 1];
                tip.y += 16;
                tip.x += 1.5;
                const nextDark = !document.documentElement.classList.contains('is-dark-mode');
                applyTheme(nextDark, true);
            } else if (pulledThisDrag) {
                nodes[NODE_COUNT - 1].oldY = nodes[NODE_COUNT - 1].y + 4;
            }
            wakePhysics();
        }

        window.addEventListener('pointerup', endPull);
        window.addEventListener('pointercancel', endPull);

        // Keyboard accessibility
        hitBtn.addEventListener('keydown', e => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                nodes[NODE_COUNT - 1].y += 26;
                nodes[NODE_COUNT - 1].x -= 3;
                applyTheme(!document.documentElement.classList.contains('is-dark-mode'), true);
                wakePhysics();
            }
        });

        // Initial render with subtle grounded entrance settle
        nodes[NODE_COUNT - 1].x = ANCHOR_X + 1.5;
        renderSVG();
        wakePhysics();
    }

    window.EthereaTheme = {
        isDark: () => document.documentElement.classList.contains('is-dark-mode'),
        setDark: (dark, animate = true) => applyTheme(dark, animate)
    };

    document.addEventListener('DOMContentLoaded', initCordPhysics);
})();
