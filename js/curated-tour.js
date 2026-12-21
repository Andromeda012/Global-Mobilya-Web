/**
 * Global Mobilya — Tam Ekran Sergi Modu (View-Master Akışı)
 * - Opening screen darkens 1-2s smoothly before revealing Slide 01
 * - Sequential live flow: ALL Koleksiyonlar first, then ALL Özel Ürünler
 * - Slow staggered word-by-word intro text animation + Ken Burns + 380ms Dip-to-Dark transitions
 * - Max 5s per stop with progress bar; Detayı Gör jumps straight to Collection / Product detail page
 */
(function () {
  if (window.GKM_CURATED_TOUR) return;

  const DEFAULT_CONFIG = {
    tourMeta: {
      title: 'Global Mobilya · Sergi',
      autoPlayMs: 5000,
      openingBlackoutMs: 1350,
      dipDurationMs: 380
    },
    categoryThemes: {
      collection: {
        kahve: { bg: '#16110D', glow: '#EA580C', glowSecondary: '#F59E0B', accent: '#E2B761' },
        dolap: { bg: '#0A1924', glow: '#0EA5E9', glowSecondary: '#10B981', accent: '#7DD3FC' },
        yatak: { bg: '#1A1120', glow: '#A855F7', glowSecondary: '#EC4899', accent: '#F0ABFC' },
        default: { bg: '#16110D', glow: '#F59E0B', glowSecondary: '#0EA5E9', accent: '#E2B761' }
      },
      product: {
        kahve: { bg: '#19100B', glow: '#EA580C', glowSecondary: '#F59E0B', accent: '#F6C86E' },
        dolap: { bg: '#0A1924', glow: '#38BDF8', glowSecondary: '#34D399', accent: '#93D2F2' },
        portmanto: { bg: '#0E1320', glow: '#6366F1', glowSecondary: '#06B6D4', accent: '#A5F3FC' },
        sifonyer: { bg: '#131B17', glow: '#4A7862', glowSecondary: '#D6B46E', accent: '#E8D5B5' },
        default: { bg: '#0E1320', glow: '#4FA2CE', glowSecondary: '#C9A45C', accent: '#E2C47F' }
      }
    },
    fallbackStops: [
      {
        kind: 'collection',
        slug: 'marsilya-kahve-kosesi',
        eyebrow: 'Koleksiyon · Kahve Köşesi',
        title: 'Marsilya Kahve Köşesi',
        sentence: 'Kemerli nişleri ve sıcak iç aydınlatmasıyla yaşam alanlarınıza davetkâr bir kahve ritüeli kazandırır.',
        image: '/resim/showroom/hero_marsilya.jpg',
        palette: { bg: '#16110D', glow: '#EA580C', glowSecondary: '#F59E0B', accent: '#E2B761' },
        detailHref: '/koleksiyon.html'
      },
      {
        kind: 'collection',
        slug: 'milano-dolap-serisi',
        eyebrow: 'Koleksiyon · Dolap',
        title: 'Milano Dolap Serisi',
        sentence: 'Tavandan zemine kesintisiz yivli ahşap cepheler ve bronz cam detaylarıyla mekâna bütünsel mimari sunar.',
        image: '/resim/showroom/hero_dolap.jpg',
        palette: { bg: '#0A1924', glow: '#0EA5E9', glowSecondary: '#10B981', accent: '#7DD3FC' },
        detailHref: '/koleksiyon.html'
      },
      {
        kind: 'product',
        slug: 'portmanto-seckisi',
        eyebrow: 'Özel Ürün · Portmanto',
        title: 'Modern Antre Portmantosu',
        sentence: 'Entegre oturma bankı, boy aynası ve gizli ayakkabılığı tek çizgide buluşturan bağımsız giriş tasarımı.',
        image: '/resim/showroom/hero_portmanto_entry.jpg',
        palette: { bg: '#0E1320', glow: '#6366F1', glowSecondary: '#06B6D4', accent: '#A5F3FC' },
        detailHref: '/galeri.html?kategori=Portmantolar'
      }
    ]
  };

  let _hydratedStops = null;
  let _autoPlayMs = 5000;
  let _openingBlackoutMs = 1350;
  let _dipDurationMs = 380;
  let _isOpen = false;
  let _currentIdx = 0;
  let _isAutoPlaying = false;
  let _isDipping = false;
  let _autoTimer = 0;
  let _dipTimer = 0;
  let _openTimer = 0;
  let _wheelLockUntil = 0;
  let _observer = null;
  let _scrollYBeforeOpen = 0;
  const _preloadedUrls = new Set();

  function esc(str) {
    return String(str || '').replace(/[&<>"']/g, m => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[m]));
  }

  function normUrl(u, fallback) {
    if (window.GKM_SUPABASE?.normalizeMediaUrl) {
      return window.GKM_SUPABASE.normalizeMediaUrl(u, fallback);
    }
    const clean = String(u || '').trim();
    return clean || fallback;
  }

  function cleanIntroStory(rawText, fallback) {
    const cleaned = String(rawText || '')
      .replace(/#[a-zA-Z0-9_ğüşöçıİĞÜŞÖÇ]+/g, '')
      .replace(/\s+/g, ' ')
      .trim();
    if (!cleaned) return fallback;
    if (cleaned.length <= 240) return cleaned;
    return cleaned.slice(0, 236).replace(/\s+\S*$/, '') + '...';
  }

  function shortenTabLabel(idx, title) {
    const num = String(idx + 1).padStart(2, '0');
    const firstWords = String(title || 'Sergi').replace(/koleksiyon(u|ları)?/ig, '').trim().split(/\s+/).slice(0, 2).join(' ');
    const compact = firstWords.length > 14 ? firstWords.slice(0, 13) + '…' : firstWords;
    return `${num} ${compact || 'Durak'}`;
  }

  function resolveCollectionPalette(category, themes) {
    const t = themes?.collection || DEFAULT_CONFIG.categoryThemes.collection;
    const cat = String(category || '').toLowerCase();
    if (cat.includes('dolap')) return t.dolap;
    if (cat.includes('yatak')) return t.yatak;
    if (cat.includes('kahve')) return t.kahve;
    return t.default;
  }

  function resolveProductPalette(category, themes) {
    const t = themes?.product || DEFAULT_CONFIG.categoryThemes.product;
    const cat = String(category || '').toLowerCase();
    if (cat.includes('kahve')) return t.kahve;
    if (cat.includes('dolap') || cat.includes('gard')) return t.dolap;
    if (cat.includes('portmanto')) return t.portmanto;
    if (cat.includes('şifonyer') || cat.includes('sifonyer')) return t.sifonyer;
    return t.default;
  }

  async function fetchTourConfig() {
    try {
      const res = await fetch('/data/tour-stops.json', { cache: 'no-cache' });
      if (res.ok) {
        const json = await res.json();
        if (json && typeof json === 'object') return json;
      }
    } catch (_) {}
    return DEFAULT_CONFIG;
  }

  async function buildDynamicTourStops() {
    const cfg = await fetchTourConfig();
    _autoPlayMs = Math.min(5000, Number(cfg?.tourMeta?.autoPlayMs) || 5000);
    _openingBlackoutMs = Math.max(900, Math.min(2000, Number(cfg?.tourMeta?.openingBlackoutMs) || 1350));
    _dipDurationMs = Math.max(280, Math.min(440, Number(cfg?.tourMeta?.dipDurationMs) || 380));
    const themes = cfg?.categoryThemes || DEFAULT_CONFIG.categoryThemes;

    let collections = [];
    let products = [];
    try {
      const [cRes, pRes] = await Promise.all([
        window.GKM_SUPABASE?.getCollections ? window.GKM_SUPABASE.getCollections().catch(() => []) : [],
        window.GKM_SUPABASE?.getProducts ? window.GKM_SUPABASE.getProducts().catch(() => []) : []
      ]);
      collections = Array.isArray(cRes) ? cRes.filter(c => c && c.yayinda !== false) : [];
      products = Array.isArray(pRes) ? pRes.filter(p => p && p.yayinda !== false && p.web_gorunur !== false) : [];
    } catch (_) {}

    const stops = [];

    // 1) Sırayla Tüm Koleksiyonlar (Ana Tanıtım Yazısı + Koleksiyon Ana Tanıtım Ekranına Yönlendirme)
    collections.forEach((c) => {
      const catLabel = String(c.category || 'Koleksiyon').replace(/Koleksiyonlar[ıi]/i, 'Koleksiyonu');
      stops.push({
        id: `col-${c.slug}`,
        kind: 'collection',
        slug: c.slug,
        eyebrow: `${catLabel}`,
        title: c.name || 'Koleksiyon',
        sentence: cleanIntroStory(c.design_story, 'Zamansız mimari oranlar ve ince işçilikle yaşam alanınıza özel tasarlanan seri.'),
        image: normUrl(c.hero_image_url, '/resim/showroom/hero_marsilya.jpg'),
        palette: resolveCollectionPalette(c.category, themes),
        detailHref: `/koleksiyon.html?id=${encodeURIComponent(c.slug)}`,
        stepLabel: shortenTabLabel(stops.length, c.name)
      });
    });

    // 2) Ardından Tüm Özel Ürünler (Ana Tanıtım Yazısı + Ürün Detay Sayfasına Doğrudan Yönlendirme)
    products.forEach((p) => {
      const catLabel = String(p.kategori || 'Özel Ürün').trim();
      stops.push({
        id: `prod-${p.slug}`,
        kind: 'product',
        slug: p.slug,
        eyebrow: `Özel Ürün · ${catLabel}`,
        title: p.title || p.baslik || 'Özel Tasarım',
        sentence: cleanIntroStory(p.kisa_aciklama || p.aciklama || p.description, 'Mekânınızın karakterine uyum sağlayan bağımsız özel ölçü tasarım parçası.'),
        image: normUrl(p.ana_resim || p.image_url, '/resim/showroom/hero_portmanto_entry.jpg'),
        palette: resolveProductPalette(p.kategori, themes),
        detailHref: `/urun.html?id=${encodeURIComponent(p.slug)}`,
        stepLabel: shortenTabLabel(stops.length, p.title || p.baslik)
      });
    });

    if (!stops.length) {
      const fb = Array.isArray(cfg?.fallbackStops) && cfg.fallbackStops.length
        ? cfg.fallbackStops
        : DEFAULT_CONFIG.fallbackStops;
      return fb.map((item, idx) => ({
        ...item,
        image: normUrl(item.image, '/resim/showroom/hero_marsilya.jpg'),
        stepLabel: shortenTabLabel(idx, item.title)
      }));
    }

    return stops;
  }

  function renderAnimatedWords(text, baseDelaySec, stepDelaySec, maxIndex = 24) {
    const words = String(text || '').trim().split(/\s+/).filter(Boolean);
    return words.map((word, wi) => {
      const capped = Math.min(wi, maxIndex);
      const delay = (baseDelaySec + capped * stepDelaySec).toFixed(3);
      return `<span class="gkm-tour-word" style="--w-delay:${delay}s;">${esc(word)}</span>`;
    }).join(' ');
  }

  function ensureDomRendered() {
    if (!document.getElementById('gkmTourOpeningVeil')) {
      const veil = document.createElement('div');
      veil.id = 'gkmTourOpeningVeil';
      veil.className = 'gkm-tour-opening-veil';
      veil.setAttribute('aria-hidden', 'true');
      document.body.appendChild(veil);
    }

    if (document.getElementById('gkmCuratedTourOverlay')) return;

    const overlay = document.createElement('div');
    overlay.id = 'gkmCuratedTourOverlay';
    overlay.className = 'gkm-tour-overlay';
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');
    overlay.setAttribute('aria-label', 'Sergi Modu');
    overlay.innerHTML = `
      <div class="gkm-tour-ambient" aria-hidden="true"></div>
      <div class="gkm-tour-dip-curtain" id="gkmTourDipCurtain" aria-hidden="true"></div>

      <div class="gkm-tour-hud-top">
        <div class="gkm-tour-hud-brand">
          <span class="gkm-tour-brand-pill">
            <span class="gkm-tour-brand-dot" aria-hidden="true"></span>
            <span id="gkmTourBrandLabel">Sergi</span>
          </span>
          <span class="gkm-tour-counter" id="gkmTourCounter">01 / 01</span>
        </div>

        <div class="gkm-tour-hud-actions">
          <button type="button" class="gkm-tour-hud-btn" id="gkmTourPlayBtn" aria-pressed="true" title="Sergi Akışı">
            ⏸ Duraklat
          </button>
          <button type="button" class="gkm-tour-hud-btn gkm-tour-close-btn" id="gkmTourCloseBtn">
            Turu Kapat <span class="gkm-tour-esc-hint">(ESC)</span> ✕
          </button>
        </div>
      </div>

      <button type="button" class="gkm-tour-side-btn prev" id="gkmTourPrevBtn" aria-label="Önceki">←</button>
      <button type="button" class="gkm-tour-side-btn next" id="gkmTourNextBtn" aria-label="Sonraki">→</button>

      <div class="gkm-tour-viewport" id="gkmTourViewport">
        <div class="gkm-tour-track" id="gkmTourTrack"></div>
      </div>

      <nav class="gkm-tour-hud-bottom" aria-label="Sergi Durakları">
        <div class="gkm-tour-stops-rail" id="gkmTourStopsRail"></div>
      </nav>
    `;
    document.body.appendChild(overlay);
    bindOverlayEvents(overlay);
  }

  function renderStopsHtml() {
    const track = document.getElementById('gkmTourTrack');
    const rail = document.getElementById('gkmTourStopsRail');
    if (!track || !rail || !_hydratedStops) return;

    track.innerHTML = _hydratedStops.map((stop, idx) => `
      <section class="gkm-tour-slide" data-stop-idx="${idx}" aria-label="${esc(stop.title)}">
        <div class="gkm-tour-media-wrap">
          <img class="gkm-tour-media-img" src="${esc(stop.image)}" alt="${esc(stop.title)}">
          <div class="gkm-tour-media-scrim" aria-hidden="true"></div>
        </div>
        <div class="gkm-tour-slide-inner">
          <div class="gkm-tour-copy">
            <span class="gkm-tour-kicker">${esc(stop.eyebrow)}</span>
            <h2 class="gkm-tour-title">${renderAnimatedWords(stop.title, 0.28, 0.11, 8)}</h2>
            <p class="gkm-tour-sentence">${renderAnimatedWords(stop.sentence, 0.62, 0.055, 24)}</p>
            <div class="gkm-tour-cta-wrap">
              <button type="button" class="gkm-tour-action-btn" data-stop-detail="${idx}">
                Detayı Gör →
              </button>
            </div>
          </div>
        </div>
      </section>
    `).join('');

    rail.innerHTML = _hydratedStops.map((stop, idx) => `
      <button type="button" class="gkm-tour-stop-tab ${idx === _currentIdx ? 'is-active' : ''}" data-stop-tab="${idx}">
        ${esc(stop.stepLabel)}
        <span class="gkm-tour-stop-progress"></span>
      </button>
    `).join('');

    setupMobileSnapObserver();
  }

  function preloadNextStops(idx) {
    if (!_hydratedStops) return;
    [idx, idx + 1, idx + 2].forEach(targetIdx => {
      const st = _hydratedStops[targetIdx];
      if (!st?.image || _preloadedUrls.has(st.image)) return;
      _preloadedUrls.add(st.image);
      const img = new Image();
      img.src = st.image;
    });
  }

  function applyStopTheme(idx) {
    const overlay = document.getElementById('gkmCuratedTourOverlay');
    const stop = _hydratedStops?.[idx];
    if (!overlay || !stop?.palette) return;
    overlay.style.setProperty('--tour-bg', stop.palette.bg || '#16110D');
    overlay.style.setProperty('--tour-glow', stop.palette.glow || '#EA580C');
    overlay.style.setProperty('--tour-glow-2', stop.palette.glowSecondary || '#F59E0B');
    overlay.style.setProperty('--tour-accent', stop.palette.accent || '#E2B761');
  }

  function restartProgressBar(idx) {
    document.querySelectorAll('#gkmTourStopsRail .gkm-tour-stop-progress').forEach((bar, i) => {
      bar.classList.remove('is-running');
      bar.style.animationDuration = '';
      if (i === idx && _isAutoPlaying) {
        void bar.offsetWidth;
        bar.style.animationDuration = `${_autoPlayMs}ms`;
        bar.classList.add('is-running');
      }
    });
  }

  function stopAutoPlay(clearIntent = true) {
    if (_autoTimer) {
      clearTimeout(_autoTimer);
      _autoTimer = 0;
    }
    if (clearIntent) _isAutoPlaying = false;
    const playBtn = document.getElementById('gkmTourPlayBtn');
    const overlay = document.getElementById('gkmCuratedTourOverlay');
    if (playBtn) {
      playBtn.classList.toggle('is-playing', _isAutoPlaying);
      playBtn.setAttribute('aria-pressed', String(_isAutoPlaying));
      playBtn.textContent = _isAutoPlaying ? '⏸ Duraklat' : '▶ Oynat';
    }
    if (overlay) overlay.classList.toggle('is-paused', !_isAutoPlaying);
    restartProgressBar(_currentIdx);
  }

  function scheduleAutoAdvance() {
    if (_autoTimer) clearTimeout(_autoTimer);
    if (!_isOpen || !_isAutoPlaying || !_hydratedStops || _hydratedStops.length < 2) return;
    _autoTimer = setTimeout(() => {
      const nextIdx = (_currentIdx + 1) % _hydratedStops.length;
      goToStop(nextIdx, { fromAuto: true });
    }, _autoPlayMs);
    restartProgressBar(_currentIdx);
  }

  function toggleAutoPlay(forceState) {
    const next = typeof forceState === 'boolean' ? forceState : !_isAutoPlaying;
    _isAutoPlaying = next;
    stopAutoPlay(false);
    if (_isAutoPlaying) scheduleAutoAdvance();
  }

  function commitSlideVisuals(idx, { scrollMobile = true, instant = false } = {}) {
    if (!_hydratedStops) return;
    _currentIdx = Math.max(0, Math.min(_hydratedStops.length - 1, idx));
    applyStopTheme(_currentIdx);
    preloadNextStops(_currentIdx);

    const counter = document.getElementById('gkmTourCounter');
    if (counter) {
      counter.textContent = `${String(_currentIdx + 1).padStart(2, '0')} / ${String(_hydratedStops.length).padStart(2, '0')}`;
    }

    const track = document.getElementById('gkmTourTrack');
    const isMobile = window.matchMedia('(max-width: 900px)').matches;
    if (track && !isMobile) {
      if (instant) track.style.transition = 'none';
      track.style.transform = `translate3d(-${_currentIdx * 100}%, 0, 0)`;
      if (instant) {
        void track.offsetWidth;
        track.style.transition = '';
      }
    } else if (scrollMobile && isMobile) {
      const slideEl = document.querySelector(`#gkmTourTrack .gkm-tour-slide[data-stop-idx="${_currentIdx}"]`);
      if (slideEl) slideEl.scrollIntoView({ behavior: instant ? 'instant' : 'smooth', block: 'start' });
    }

    document.querySelectorAll('#gkmTourTrack .gkm-tour-slide').forEach((s, i) => {
      s.classList.remove('is-active');
      if (i === _currentIdx) {
        void s.offsetWidth;
        s.classList.add('is-active');
      }
    });

    document.querySelectorAll('#gkmTourStopsRail .gkm-tour-stop-tab').forEach((t, i) => {
      const act = i === _currentIdx;
      t.classList.toggle('is-active', act);
      if (act && typeof t.scrollIntoView === 'function') {
        try { t.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' }); } catch (_) {}
      }
    });

    const prevBtn = document.getElementById('gkmTourPrevBtn');
    const nextBtn = document.getElementById('gkmTourNextBtn');
    if (prevBtn) prevBtn.disabled = _currentIdx === 0;
    if (nextBtn) nextBtn.disabled = _currentIdx === _hydratedStops.length - 1;
  }

  function goToStop(idx, opts = {}) {
    if (!_hydratedStops) return;
    const bounded = Math.max(0, Math.min(_hydratedStops.length - 1, idx));
    if (!opts.fromAuto && _isAutoPlaying) {
      stopAutoPlay(true);
    }

    const dipCurtain = document.getElementById('gkmTourDipCurtain');
    const halfDip = Math.round(_dipDurationMs * 0.48);

    if (opts.skipDip || !dipCurtain || bounded === _currentIdx) {
      commitSlideVisuals(bounded, { scrollMobile: opts.scrollMobile !== false, instant: true });
      if (opts.fromAuto && _isAutoPlaying) scheduleAutoAdvance();
      else restartProgressBar(_currentIdx);
      return;
    }

    if (_dipTimer) clearTimeout(_dipTimer);
    _isDipping = true;
    dipCurtain.classList.add('is-dipping');

    _dipTimer = setTimeout(() => {
      commitSlideVisuals(bounded, { scrollMobile: opts.scrollMobile !== false, instant: true });
      requestAnimationFrame(() => {
        dipCurtain.classList.remove('is-dipping');
        setTimeout(() => {
          _isDipping = false;
        }, Math.round(_dipDurationMs * 0.52));
      });
      if (opts.fromAuto && _isAutoPlaying) scheduleAutoAdvance();
      else restartProgressBar(_currentIdx);
    }, halfDip);
  }

  function navigateToStopTarget(stopIdx) {
    const stop = _hydratedStops?.[stopIdx];
    if (!stop) return;
    stopAutoPlay(true);
    const veil = document.getElementById('gkmTourOpeningVeil');
    if (veil) veil.classList.add('is-active');
    setTimeout(() => {
      window.location.href = stop.detailHref || (stop.kind === 'product' ? '/galeri.html' : '/koleksiyon.html');
    }, 280);
  }

  function setupMobileSnapObserver() {
    if (_observer) {
      _observer.disconnect();
      _observer = null;
    }
    if (!window.matchMedia('(max-width: 900px)').matches) return;
    const viewport = document.getElementById('gkmTourViewport');
    if (!viewport || !('IntersectionObserver' in window)) return;
    _observer = new IntersectionObserver((entries) => {
      if (!_isOpen || _isDipping) return;
      entries.forEach(entry => {
        if (entry.isIntersecting && entry.intersectionRatio >= 0.55) {
          const idx = Number(entry.target.dataset.stopIdx);
          if (!Number.isNaN(idx) && idx !== _currentIdx) {
            if (_isAutoPlaying) stopAutoPlay(true);
            commitSlideVisuals(idx, { scrollMobile: false });
          }
        }
      });
    }, { root: viewport, threshold: 0.6 });

    viewport.querySelectorAll('.gkm-tour-slide').forEach(el => _observer.observe(el));
  }

  function bindOverlayEvents(overlay) {
    overlay.querySelector('#gkmTourCloseBtn').addEventListener('click', closeTour);
    overlay.querySelector('#gkmTourPlayBtn').addEventListener('click', () => toggleAutoPlay());
    overlay.querySelector('#gkmTourPrevBtn').addEventListener('click', () => goToStop(_currentIdx - 1));
    overlay.querySelector('#gkmTourNextBtn').addEventListener('click', () => goToStop(_currentIdx + 1));

    overlay.querySelector('#gkmTourStopsRail').addEventListener('click', (e) => {
      const tab = e.target.closest('[data-stop-tab]');
      if (tab) goToStop(Number(tab.dataset.stopTab) || 0);
    });

    overlay.querySelector('#gkmTourTrack').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-stop-detail]');
      if (btn) navigateToStopTarget(Number(btn.dataset.stopDetail));
    });

    // Subtle layered typography parallax on desktop mouse move
    overlay.addEventListener('mousemove', (e) => {
      if (!_isOpen || window.matchMedia('(max-width: 900px)').matches) return;
      const nx = (e.clientX / Math.max(window.innerWidth, 1) - 0.5) * 20;
      const ny = (e.clientY / Math.max(window.innerHeight, 1) - 0.5) * 14;
      overlay.style.setProperty('--px', `${(-nx).toFixed(1)}px`);
      overlay.style.setProperty('--py', `${(-ny).toFixed(1)}px`);
    }, { passive: true });

    // Desktop mouse wheel View-Master slide stepping
    overlay.addEventListener('wheel', (e) => {
      if (!_isOpen || _isDipping) return;
      if (window.matchMedia('(max-width: 900px)').matches) return;
      e.preventDefault();
      const now = Date.now();
      if (now < _wheelLockUntil) return;
      const delta = Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
      if (Math.abs(delta) < 16) return;
      _wheelLockUntil = now + 760;
      if (delta > 0 && _currentIdx < (_hydratedStops?.length || 1) - 1) goToStop(_currentIdx + 1);
      else if (delta < 0 && _currentIdx > 0) goToStop(_currentIdx - 1);
    }, { passive: false });
  }

  function handleTourKeydown(e) {
    if (!_isOpen) return;
    if (e.key === 'Escape') {
      e.preventDefault();
      closeTour();
      return;
    }
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      e.preventDefault();
      if (_currentIdx < (_hydratedStops?.length || 1) - 1) goToStop(_currentIdx + 1);
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      e.preventDefault();
      if (_currentIdx > 0) goToStop(_currentIdx - 1);
    }
  }

  async function openTour(startIdx = 0) {
    ensureDomRendered();
    if (_openTimer) clearTimeout(_openTimer);
    if (_dipTimer) clearTimeout(_dipTimer);
    _isOpen = true;
    _scrollYBeforeOpen = window.scrollY || window.pageYOffset || 0;
    document.documentElement.classList.add('gkm-tour-open');

    // Step 1: Darken screen cleanly for ~1-1.5s theater entrance
    const veil = document.getElementById('gkmTourOpeningVeil');
    if (veil) veil.classList.add('is-active');

    const startTime = Date.now();
    if (!_hydratedStops) {
      _hydratedStops = await buildDynamicTourStops();
    }

    _currentIdx = Math.max(0, Math.min(_hydratedStops.length - 1, Number(startIdx) || 0));
    renderStopsHtml();
    preloadNextStops(_currentIdx);
    applyStopTheme(_currentIdx);

    const elapsed = Date.now() - startTime;
    const remainingDarkWait = Math.max(300, _openingBlackoutMs - elapsed);

    _openTimer = setTimeout(() => {
      if (!_isOpen) return;
      const overlay = document.getElementById('gkmCuratedTourOverlay');
      if (overlay) overlay.classList.add('is-open');

      requestAnimationFrame(() => {
        commitSlideVisuals(_currentIdx, { scrollMobile: true, instant: true });
        _isAutoPlaying = true;
        stopAutoPlay(false);
        scheduleAutoAdvance();

        if (veil) veil.classList.remove('is-active');
      });
    }, remainingDarkWait);

    window.addEventListener('keydown', handleTourKeydown, true);
  }

  function closeTour() {
    if (_openTimer) clearTimeout(_openTimer);
    if (_dipTimer) clearTimeout(_dipTimer);
    _isDipping = false;
    stopAutoPlay(true);
    document.getElementById('gkmTourOpeningVeil')?.classList.remove('is-active');
    document.getElementById('gkmTourDipCurtain')?.classList.remove('is-dipping');
    document.getElementById('gkmCuratedTourOverlay')?.classList.remove('is-open');
    document.documentElement.classList.remove('gkm-tour-open');
    window.removeEventListener('keydown', handleTourKeydown, true);
    if (_observer) {
      _observer.disconnect();
      _observer = null;
    }
    _isOpen = false;
    if (_scrollYBeforeOpen) {
      window.scrollTo({ top: _scrollYBeforeOpen, behavior: 'instant' });
    }
  }

  // Background pre-warm without opening overlay
  document.addEventListener('DOMContentLoaded', () => {
    setTimeout(() => {
      if (!_hydratedStops) {
        buildDynamicTourStops().then(s => { if (!_hydratedStops) _hydratedStops = s; }).catch(() => {});
      }
    }, 1000);
  });

  window.GKM_CURATED_TOUR = {
    open: openTour,
    close: closeTour,
    goToStop,
    toggleAutoPlay,
    getStops: () => _hydratedStops || DEFAULT_CONFIG.fallbackStops
  };
})();
