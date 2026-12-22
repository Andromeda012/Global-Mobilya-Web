/**
 * Global Mobilya — Subtle PS4 "Flow" Inspirational Silk Wave Background Engine
 * Renders translucent multi-harmonic drifting ribbons synchronized dynamically
 * with active CSS color variables (--orb-c1, --orb-c2, --stage-accent) without
 * altering underlying blurred photography or aurora palette hues.
 */
(function () {
  function parseColor(str, fb) {
    const s = String(str || '').trim();
    if (/^#[0-9a-f]{6}$/i.test(s)) {
      return [parseInt(s.slice(1, 3), 16), parseInt(s.slice(3, 5), 16), parseInt(s.slice(5, 7), 16)];
    }
    if (/^#[0-9a-f]{3}$/i.test(s)) {
      return [
        parseInt(s[1] + s[1], 16),
        parseInt(s[2] + s[2], 16),
        parseInt(s[3] + s[3], 16),
      ];
    }
    const m = s.match(/rgba?\((\d+)[,\s]+(\d+)[,\s]+(\d+)/i);
    if (m) return [+m[1], +m[2], +m[3]];
    return fb;
  }

  function lerpRgb(cur, target, t) {
    return [
      cur[0] + (target[0] - cur[0]) * t,
      cur[1] + (target[1] - cur[1]) * t,
      cur[2] + (target[2] - cur[2]) * t,
    ];
  }

  function mount(canvas, opts = {}) {
    if (!canvas || canvas.dataset.ps4FlowBound === '1') return null;
    canvas.dataset.ps4FlowBound = '1';
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return null;

    const isCoarsePointer = Boolean(window.matchMedia?.('(pointer: coarse)')?.matches);
    const lowMem = Boolean(navigator.deviceMemory && navigator.deviceMemory <= 4);
    const lowCpu = Boolean(navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4);
    const reducedMotion = Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches);
    const isLiteDevice = isCoarsePointer || lowMem || lowCpu;

    let w = 1;
    let h = 1;
    let dpr = 1;
    let rafId = 0;
    let startTs = performance.now();
    let lastDrawTs = 0;
    let isCanvasVisible = true;
    let ptrX = 0;
    let ptrY = 0;
    let targetPtrX = 0;
    let targetPtrY = 0;

    let c1 = [79, 162, 206];
    let c2 = [226, 196, 127];
    let c3 = [124, 194, 230];
    let targetC1 = [...c1];
    let targetC2 = [...c2];
    let targetC3 = [...c3];
    let lastPalettePoll = 0;
    let flowMode = String(opts.mode || 'silk');

    const ribbons = [
      { yPct: 0.44, ampA: 0.068, ampB: 0.032, fA: 1.35, fB: 2.45, spd: 0.24, ph: 0.4,  fillA: 0.11, strokeA: 0.30, width: 1.25 },
      { yPct: 0.54, ampA: 0.075, ampB: 0.038, fA: 1.05, fB: 2.15, spd: -0.19, ph: 2.1, fillA: 0.10, strokeA: 0.26, width: 1.15 },
      { yPct: 0.63, ampA: 0.060, ampB: 0.028, fA: 1.60, fB: 2.95, spd: 0.16, ph: 4.0,  fillA: 0.09, strokeA: 0.24, width: 1.05 },
      { yPct: 0.72, ampA: 0.052, ampB: 0.026, fA: 1.18, fB: 2.65, spd: -0.14, ph: 5.3, fillA: 0.08, strokeA: 0.20, width: 0.95 },
    ];

    function refreshTargetPalette() {
      if (typeof opts.getPalette === 'function') {
        const p = opts.getPalette();
        if (p) {
          targetC1 = parseColor(p.c1, targetC1);
          targetC2 = parseColor(p.c2, targetC2);
          targetC3 = parseColor(p.accent || p.c3, targetC3);
          return;
        }
      }
      const st = getComputedStyle(document.documentElement);
      targetC1 = parseColor(st.getPropertyValue('--orb-c1'), [79, 162, 206]);
      targetC2 = parseColor(st.getPropertyValue('--orb-c2'), [226, 196, 127]);
      targetC3 = parseColor(st.getPropertyValue('--stage-accent') || st.getPropertyValue('--orb-c3'), [124, 194, 230]);
    }

    function resize() {
      const rect = canvas.getBoundingClientRect();
      w = Math.max(320, Math.floor(rect.width || window.innerWidth));
      h = Math.max(240, Math.floor(rect.height || window.innerHeight));
      dpr = (isLiteDevice || w < 768) ? 1 : Math.min(window.devicePixelRatio || 1, 1.35);
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function onMove(e) {
      const nx = (e.clientX / Math.max(1, window.innerWidth) - 0.5) * 2;
      const ny = (e.clientY / Math.max(1, window.innerHeight) - 0.5) * 2;
      targetPtrX = nx;
      targetPtrY = ny;
    }

    window.addEventListener('resize', resize, { passive: true });
    if (!isCoarsePointer) {
      window.addEventListener('pointermove', onMove, { passive: true });
    }
    let visObserver = null;
    if (typeof IntersectionObserver !== 'undefined') {
      visObserver = new IntersectionObserver((entries) => {
        isCanvasVisible = Boolean(entries[0]?.isIntersecting);
      }, { threshold: 0.01 });
      visObserver.observe(canvas);
    }
    resize();
    refreshTargetPalette();

    function drawFrame(now) {
      rafId = requestAnimationFrame(drawFrame);
      if (document.hidden || !isCanvasVisible || reducedMotion) return;

      const minFrameMs = (isLiteDevice || w < 768) ? 42 : 22;
      if (now - lastDrawTs < minFrameMs) return;
      lastDrawTs = now;

      if (now - lastPalettePoll > 420) {
        refreshTargetPalette();
        lastPalettePoll = now;
      }

      c1 = lerpRgb(c1, targetC1, 0.045);
      c2 = lerpRgb(c2, targetC2, 0.045);
      c3 = lerpRgb(c3, targetC3, 0.045);
      ptrX += (targetPtrX - ptrX) * 0.05;
      ptrY += (targetPtrY - ptrY) * 0.05;

      const t = (now - startTs) * 0.001;
      ctx.clearRect(0, 0, w, h);

      const segs = (isLiteDevice || w < 768) ? 14 : Math.max(16, Math.min(28, Math.ceil(w / 56)));
      const dx = w / segs;

      if (flowMode === 'arch-waves') {
        const archBands = [
          { yStart: 0.86, yEnd: 0.16, ampA: 0.085, ampB: 0.042, fA: 1.15, fB: 2.35, spd: 0.28, ph: 0.3, fillA: 0.12, strokeA: 0.34, width: 1.4 },
          { yStart: 0.94, yEnd: 0.30, ampA: 0.072, ampB: 0.036, fA: 1.45, fB: 2.75, spd: -0.22, ph: 1.9, fillA: 0.10, strokeA: 0.28, width: 1.2 },
          { yStart: 0.72, yEnd: 0.08, ampA: 0.064, ampB: 0.030, fA: 0.95, fB: 2.15, spd: 0.18, ph: 3.6, fillA: 0.08, strokeA: 0.24, width: 1.05 },
          { yStart: 0.56, yEnd: 0.82, ampA: 0.055, ampB: 0.024, fA: 1.30, fB: 2.60, spd: -0.16, ph: 5.0, fillA: 0.07, strokeA: 0.20, width: 0.95 },
        ];
        archBands.forEach((rb, idx) => {
          const rgb = idx % 3 === 0 ? c1 : idx % 3 === 1 ? c2 : c3;
          const r = Math.round(rgb[0]);
          const g = Math.round(rgb[1]);
          const b = Math.round(rgb[2]);
          const driftPhase = t * rb.spd + rb.ph + ptrX * (idx + 1) * 0.09;
          const pts = [];
          for (let i = 0; i <= segs; i++) {
            const x = i * dx;
            const nx = x / w;
            const archBase = h * (rb.yStart + (rb.yEnd - rb.yStart) * Math.pow(nx, 0.88)) + ptrY * (idx + 1) * 9;
            const y =
              archBase -
              Math.sin(nx * Math.PI) * (h * 0.11) +
              Math.sin(nx * Math.PI * rb.fA + driftPhase) * (h * rb.ampA) +
              Math.cos(nx * Math.PI * rb.fB - driftPhase * 0.8 + idx) * (h * rb.ampB);
            pts.push([x, y]);
          }
          ctx.beginPath();
          ctx.moveTo(pts[0][0], pts[0][1]);
          for (let i = 1; i < pts.length - 1; i++) {
            const cx = (pts[i][0] + pts[i + 1][0]) * 0.5;
            const cy = (pts[i][1] + pts[i + 1][1]) * 0.5;
            ctx.quadraticCurveTo(pts[i][0], pts[i][1], cx, cy);
          }
          ctx.lineTo(w, pts[pts.length - 1][1]);
          ctx.lineTo(w, h + 10);
          ctx.lineTo(0, h + 10);
          ctx.closePath();
          const fillGrad = ctx.createLinearGradient(0, 0, w, h);
          fillGrad.addColorStop(0, `rgba(${r}, ${g}, ${b}, ${rb.fillA})`);
          fillGrad.addColorStop(0.55, `rgba(${r}, ${g}, ${b}, ${(rb.fillA * 0.34).toFixed(4)})`);
          fillGrad.addColorStop(1, `rgba(${r}, ${g}, ${b}, 0)`);
          ctx.fillStyle = fillGrad;
          ctx.fill();

          ctx.beginPath();
          ctx.moveTo(pts[0][0], pts[0][1]);
          for (let i = 1; i < pts.length - 1; i++) {
            const cx = (pts[i][0] + pts[i + 1][0]) * 0.5;
            const cy = (pts[i][1] + pts[i + 1][1]) * 0.5;
            ctx.quadraticCurveTo(pts[i][0], pts[i][1], cx, cy);
          }
          ctx.lineTo(w, pts[pts.length - 1][1]);
          const strokeGrad = ctx.createLinearGradient(0, h, w, 0);
          strokeGrad.addColorStop(0, `rgba(${r}, ${g}, ${b}, 0)`);
          strokeGrad.addColorStop(0.32, `rgba(255, 250, 240, ${(rb.strokeA * 0.88).toFixed(3)})`);
          strokeGrad.addColorStop(0.62, `rgba(${r}, ${g}, ${b}, ${rb.strokeA})`);
          strokeGrad.addColorStop(1, `rgba(${r}, ${g}, ${b}, 0)`);
          ctx.strokeStyle = strokeGrad;
          ctx.lineWidth = rb.width;
          ctx.stroke();
        });
        return;
      }

      ribbons.forEach((rb, idx) => {
        const rgb = idx % 3 === 0 ? c1 : idx % 3 === 1 ? c2 : c3;
        const r = Math.round(rgb[0]);
        const g = Math.round(rgb[1]);
        const b = Math.round(rgb[2]);
        const driftPhase = t * rb.spd + rb.ph + ptrX * (idx + 1) * 0.07;
        const baseY = h * rb.yPct + ptrY * (idx + 1) * 7;

        const pts = [];
        for (let i = 0; i <= segs; i++) {
          const x = i * dx;
          const nx = x / w;
          const y =
            baseY +
            Math.sin(nx * Math.PI * rb.fA + driftPhase) * (h * rb.ampA) +
            Math.cos(nx * Math.PI * rb.fB - driftPhase * 0.72 + idx) * (h * rb.ampB);
          pts.push([x, y]);
        }

        // Translucent silk curtain below wave crest
        ctx.beginPath();
        ctx.moveTo(pts[0][0], pts[0][1]);
        for (let i = 1; i < pts.length - 1; i++) {
          const cx = (pts[i][0] + pts[i + 1][0]) * 0.5;
          const cy = (pts[i][1] + pts[i + 1][1]) * 0.5;
          ctx.quadraticCurveTo(pts[i][0], pts[i][1], cx, cy);
        }
        ctx.lineTo(w, pts[pts.length - 1][1]);
        ctx.lineTo(w, h + 10);
        ctx.lineTo(0, h + 10);
        ctx.closePath();

        const fillGrad = ctx.createLinearGradient(0, baseY - h * 0.14, 0, Math.min(h, baseY + h * 0.34));
        fillGrad.addColorStop(0, `rgba(${r}, ${g}, ${b}, ${rb.fillA})`);
        fillGrad.addColorStop(0.55, `rgba(${r}, ${g}, ${b}, ${(rb.fillA * 0.36).toFixed(4)})`);
        fillGrad.addColorStop(1, `rgba(${r}, ${g}, ${b}, 0)`);
        ctx.fillStyle = fillGrad;
        ctx.fill();

        // Delicate glowing ribbon crest
        ctx.beginPath();
        ctx.moveTo(pts[0][0], pts[0][1]);
        for (let i = 1; i < pts.length - 1; i++) {
          const cx = (pts[i][0] + pts[i + 1][0]) * 0.5;
          const cy = (pts[i][1] + pts[i + 1][1]) * 0.5;
          ctx.quadraticCurveTo(pts[i][0], pts[i][1], cx, cy);
        }
        ctx.lineTo(w, pts[pts.length - 1][1]);

        const strokeGrad = ctx.createLinearGradient(0, 0, w, 0);
        strokeGrad.addColorStop(0, `rgba(${r}, ${g}, ${b}, 0)`);
        strokeGrad.addColorStop(0.28, `rgba(255, 250, 240, ${(rb.strokeA * 0.85).toFixed(3)})`);
        strokeGrad.addColorStop(0.52, `rgba(${r}, ${g}, ${b}, ${rb.strokeA})`);
        strokeGrad.addColorStop(0.76, `rgba(255, 250, 240, ${(rb.strokeA * 0.72).toFixed(3)})`);
        strokeGrad.addColorStop(1, `rgba(${r}, ${g}, ${b}, 0)`);
        ctx.strokeStyle = strokeGrad;
        ctx.lineWidth = rb.width;
        ctx.stroke();
      });
    }

    rafId = requestAnimationFrame(drawFrame);

    return {
      refreshTargetPalette,
      setMode(nextMode) {
        flowMode = String(nextMode || 'silk');
      },
      destroy() {
        cancelAnimationFrame(rafId);
        visObserver?.disconnect?.();
        window.removeEventListener('resize', resize);
        if (!isCoarsePointer) {
          window.removeEventListener('pointermove', onMove);
        }
      },
    };
  }

  window.GKM_PS4_FLOW = { mount };
})();
