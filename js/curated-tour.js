/**
 * Global Mobilya — Küratörlü Showroom Turu Engine
 * Pure-code full-screen museum tour driven dynamically by `/data/tour-stops.json` + live `GKM_SUPABASE` data.
 * Auto-start NEVER happens on load; triggered explicitly via Hero CTA or Floating Pill.
 */
(function () {
  if (window.GKM_CURATED_TOUR) return;

  const FALLBACK_CONFIG = {
    tourMeta: {
      title: 'Global Mobilya · Küratörlü Showroom Sergisi',
      autoPlayMs: 6500
    },
    tourStops: [
      {
        id: 'atmosfer',
        stepLabel: '01 Atmosfer',
        eyebrow: '01 · Kürasyonlu Atmosfer',
        defaultTitle: 'Mekânla Bütünleşen Çizgiler',
        defaultSentence: 'Sıcak iç aydınlatma ve dengeli ahşap oranlarıyla evinizin odak noktasına dinginlik katar.',
        sourceType: 'collection_primary',
        ctaLabel: 'Detayı Gör',
        ctaType: 'drawer',
        fallbackImage: '/resim/showroom/hero_marsilya.jpg',
        palette: { bg: '#16110D', glow: '#EA580C', glowSecondary: '#F59E0B', accent: '#E2B761' }
      },
      {
        id: 'koleksiyonlar',
        stepLabel: '02 Koleksiyonlar',
        eyebrow: '02 · Mimari Koleksiyonlar',
        defaultTitle: 'Seri Bütünlüğü & Modülerlik',
        defaultSentence: 'Tavan boy modüler dolaplardan kahve köşelerine kadar tüm parçalar tek bir tasarım dilinde buluşur.',
        sourceType: 'collection_secondary',
        ctaLabel: 'Detayı Gör',
        ctaType: 'drawer',
        fallbackImage: '/resim/showroom/hero_dolap.jpg',
        palette: { bg: '#0A1924', glow: '#0EA5E9', glowSecondary: '#10B981', accent: '#7DD3FC' }
      },
      {
        id: 'ozel-secki',
        stepLabel: '03 Özel Seçki',
        eyebrow: '03 · Özel Seçki Parçaları',
        defaultTitle: 'Bağımsız Tasarım Odağı',
        defaultSentence: 'Portmanto, şifonyer ve bağımsız ikram istasyonları tekil kullanımlarda da mimari denge sunar.',
        sourceType: 'product_featured',
        ctaLabel: 'Detayı Gör',
        ctaType: 'drawer',
        fallbackImage: '/resim/showroom/hero_portmanto_entry.jpg',
        palette: { bg: '#0E1320', glow: '#6366F1', glowSecondary: '#06B6D4', accent: '#A5F3FC' }
      },
      {
        id: 'doku-detay',
        stepLabel: '04 Doku & Detay',
        eyebrow: '04 · Yüzey & Yakın Çekim',
        defaultTitle: 'Mat Cila ve Fluted İşçilik',
        defaultSentence: 'Mevcut yakın çekimlerde görülen dikey yivli yüzeyler ve zarif kulplar ışığı yumuşakça kırar.',
        sourceType: 'product_closeup',
        ctaLabel: 'Detayı Gör',
        ctaType: 'drawer',
        fallbackImage: '/resim/showroom/hero_sifonyer.jpg',
        palette: { bg: '#131B17', glow: '#4A7862', glowSecondary: '#D6B46E', accent: '#E8D5B5' }
      },
      {
        id: 'teklif',
        stepLabel: '05 Teklif',
        eyebrow: '05 · Özel Ölçü & Üretim',
        defaultTitle: 'Ölçünüze Özel Üretelim',
        defaultSentence: 'Beğendiğiniz duraktaki tasarım dili evinizin ölçülerine ve doku tercihlerinize uyarlanır.',
        sourceType: 'workshop_finale',
        ctaLabel: 'Teklif İste',
        ctaType: 'quote',
        fallbackImage: '/resim/showroom/hero_atolye.jpg',
        palette: { bg: '#0D1B2E', glow: '#254F78', glowSecondary: '#C9A45C', accent: '#E2C47F' }
      }
    ]
  };

  let _hydratedStops = null;
  let _autoPlayMs = 6500;
  let _isOpen = false;
  let _currentIdx = 0;
  let _isAutoPlaying = false;
  let _pausedForDrawer = false;
  let _autoTimer = 0;
  let _wheelLockUntil = 0;
  let _drawerOpen = false;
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

  function shortSentence(rawText, fallback) {
    const clean = String(rawText || '').replace(/\s+/g, ' ').trim();
    if (!clean) return fallback;
    const m = clean.match(/^(.+?[.!?])(?:\s|$)/);
    if (m && m[1].length >= 24 && m[1].length <= 165) return m[1];
    return clean.length > 155 ? clean.slice(0, 152).replace(/\s+\S*$/, '') + '...' : clean;
  }

  function collectCompatibleCols(allCols, preferredCategory, excludeSlug) {
    const matching = allCols.filter(c => c && c.slug !== excludeSlug && (!preferredCategory || c.category === preferredCategory));
    const pool = matching.length ? matching : allCols.filter(c => c && c.slug !== excludeSlug);
    return pool.slice(0, 4).map(c => ({
      name: c.name,
      href: `/koleksiyon.html?id=${encodeURIComponent(c.slug)}`
    }));
  }

  function deriveSkuCode(obj, fallbackCode) {
    const raw = String(obj?.sku || obj?.model_kodu || '').trim();
    if (raw) return raw;
    const slug = String(obj?.slug || '').trim();
    if (slug) return slug.replace(/-/g, ' ').toUpperCase();
    return fallbackCode;
  }

  async function fetchTourStopsTemplate() {
    try {
      const res = await fetch('/data/tour-stops.json', { cache: 'no-cache' });
      if (res.ok) {
        const json = await res.json();
        if (json && Array.isArray(json.tourStops) && json.tourStops.length) {
          return json;
        }
      }
    } catch (_) {}
    return FALLBACK_CONFIG;
  }

  async function buildDynamicTourStops() {
    const cfg = await fetchTourStopsTemplate();
    _autoPlayMs = Number(cfg?.tourMeta?.autoPlayMs) || 6500;
    const defs = Array.isArray(cfg?.tourStops) ? cfg.tourStops : FALLBACK_CONFIG.tourStops;

    let collections = [];
    let products = [];
    let cms = null;

    try {
      const [cRes, pRes, cmsRes] = await Promise.all([
        window.GKM_SUPABASE?.getCollections ? window.GKM_SUPABASE.getCollections().catch(() => []) : [],
        window.GKM_SUPABASE?.getProducts ? window.GKM_SUPABASE.getProducts().catch(() => []) : [],
        window.GKM_SUPABASE?.getCmsBundle ? window.GKM_SUPABASE.getCmsBundle().catch(() => null) : null
      ]);
      collections = Array.isArray(cRes) ? cRes : [];
      products = Array.isArray(pRes) ? pRes : [];
      cms = cmsRes;
    } catch (_) {}

    const usedPrimaryImgs = new Set();
    const pickUniqueImg = (candidates, fb) => {
      for (const raw of candidates) {
        const u = normUrl(raw, '');
        if (u && !usedPrimaryImgs.has(u)) {
          usedPrimaryImgs.add(u);
          return u;
        }
      }
      const fallbackResolved = normUrl(fb, '/resim/showroom/hero_marsilya.jpg');
      usedPrimaryImgs.add(fallbackResolved);
      return fallbackResolved;
    };

    const dolapCol = collections.find(c => /dolap/i.test(String(c.category || c.name))) || collections[1] || collections[0] || null;
    const kahveCol = collections.find(c => /kahve/i.test(String(c.category || c.name))) || collections[0] || null;
    const firstProd = products[0] || collections.find(c => /yatak|dolap/i.test(String(c.category))) || null;

    // Collect only existing extra/closeup angles from DB products & collection pieces (no invented interiors)
    const closeupPool = [];
    products.forEach(p => {
      const extras = [
        ...(Array.isArray(p.galeri) ? p.galeri : []),
        ...(Array.isArray(p.gallery_images) ? p.gallery_images : [])
      ].filter(Boolean);
      extras.forEach((imgUrl, idx) => {
        closeupPool.push({
          url: normUrl(imgUrl, ''),
          label: `${p.title || 'Ürün'} · Açı ${idx + 2}`,
          parent: p,
          type: 'product'
        });
      });
    });
    collections.forEach(c => {
      (Array.isArray(c.pieces) ? c.pieces : []).forEach(pc => {
        const pUrls = [pc.image_url, ...(Array.isArray(pc.gallery_images) ? pc.gallery_images : [])].filter(Boolean);
        pUrls.forEach((u, i) => {
          closeupPool.push({
            url: normUrl(u, ''),
            label: `${pc.name || c.name} · ${i === 0 ? 'Modül Görünümü' : 'Yakın Açı ' + i}`,
            parent: c,
            piece: pc,
            type: 'collection'
          });
        });
      });
    });

    const stops = defs.map((def, idx) => {
      const stop = {
        id: def.id,
        stepLabel: def.stepLabel,
        eyebrow: def.eyebrow,
        title: def.defaultTitle,
        sentence: def.defaultSentence,
        ctaLabel: def.ctaLabel || 'Detayı Gör',
        ctaType: def.ctaType || 'drawer',
        palette: def.palette || FALLBACK_CONFIG.tourStops[idx]?.palette,
        image: normUrl(def.fallbackImage, '/resim/showroom/hero_marsilya.jpg'),
        modelCode: 'GK-SERİ-' + String(idx + 1).padStart(2, '0'),
        drawerDesc: def.defaultSentence,
        angles: [],
        compatibleCollections: [],
        detailHref: '/koleksiyon.html'
      };

      if (def.sourceType === 'collection_primary' && kahveCol) {
        stop.title = kahveCol.name || stop.title;
        stop.sentence = shortSentence(kahveCol.design_story, stop.sentence);
        stop.drawerDesc = kahveCol.design_story || stop.sentence;
        stop.modelCode = deriveSkuCode(kahveCol, 'GK-KAHVE');
        stop.detailHref = `/koleksiyon.html?id=${encodeURIComponent(kahveCol.slug)}`;
        const pieceImgs = (kahveCol.pieces || []).flatMap(pc => [
          { url: normUrl(pc.image_url, ''), caption: pc.name || 'Modül Görünümü' },
          ...(pc.gallery_images || []).map((g, gi) => ({ url: normUrl(g, ''), caption: `${pc.name || 'Detay'} · Açı ${gi + 1}` }))
        ]);
        stop.image = pickUniqueImg([kahveCol.hero_image_url, ...pieceImgs.map(x => x.url)], def.fallbackImage);
        stop.angles = dedupeAngles([{ url: stop.image, caption: `${stop.title} · Ana Görünüm` }, ...pieceImgs]);
        stop.compatibleCollections = collectCompatibleCols(collections, kahveCol.category, kahveCol.slug);
      } else if (def.sourceType === 'collection_secondary' && dolapCol) {
        stop.title = dolapCol.name || stop.title;
        stop.sentence = shortSentence(dolapCol.design_story, stop.sentence);
        stop.drawerDesc = dolapCol.design_story || stop.sentence;
        stop.modelCode = deriveSkuCode(dolapCol, 'GK-DOLAP');
        stop.detailHref = `/koleksiyon.html?id=${encodeURIComponent(dolapCol.slug)}`;
        const pieceImgs = (dolapCol.pieces || []).flatMap(pc => [
          { url: normUrl(pc.image_url, ''), caption: pc.name || 'Dolap Modülü' },
          ...(pc.gallery_images || []).map((g, gi) => ({ url: normUrl(g, ''), caption: `${pc.name || 'Detay'} · Açı ${gi + 1}` }))
        ]);
        stop.image = pickUniqueImg([dolapCol.hero_image_url, ...pieceImgs.map(x => x.url)], def.fallbackImage);
        stop.angles = dedupeAngles([{ url: stop.image, caption: `${stop.title} · Genel Görünüm` }, ...pieceImgs]);
        stop.compatibleCollections = collectCompatibleCols(collections, dolapCol.category, dolapCol.slug);
      } else if (def.sourceType === 'product_featured' && firstProd) {
        const isProd = Boolean(firstProd.ana_resim || firstProd.title);
        stop.title = (isProd ? firstProd.title : firstProd.name) || stop.title;
        stop.sentence = shortSentence(firstProd.kisa_aciklama || firstProd.design_story, stop.sentence);
        stop.drawerDesc = firstProd.kisa_aciklama || firstProd.design_story || stop.sentence;
        stop.modelCode = deriveSkuCode(firstProd, 'GK-SEÇKİ');
        stop.detailHref = isProd ? `/urun?id=${encodeURIComponent(firstProd.slug)}` : `/koleksiyon.html?id=${encodeURIComponent(firstProd.slug)}`;
        const extras = [
          ...(Array.isArray(firstProd.galeri) ? firstProd.galeri : []),
          ...(Array.isArray(firstProd.gallery_images) ? firstProd.gallery_images : [])
        ].map((g, gi) => ({ url: normUrl(g, ''), caption: `${stop.title} · Açı ${gi + 2}` }));
        stop.image = pickUniqueImg([firstProd.ana_resim || firstProd.hero_image_url, ...extras.map(x => x.url)], def.fallbackImage);
        stop.angles = dedupeAngles([{ url: stop.image, caption: `${stop.title} · Ön Görünüm` }, ...extras]);
        stop.compatibleCollections = collectCompatibleCols(collections, firstProd.kategori || firstProd.category, firstProd.slug);
      } else if (def.sourceType === 'product_closeup') {
        const picked = closeupPool.find(item => item.url && !usedPrimaryImgs.has(item.url)) || closeupPool[0];
        if (picked) {
          usedPrimaryImgs.add(picked.url);
          stop.image = picked.url;
          const refObj = picked.piece || picked.parent || {};
          stop.title = refObj.title || refObj.name || stop.title;
          stop.sentence = shortSentence(refObj.description || refObj.kisa_aciklama || refObj.malzeme, stop.sentence);
          stop.drawerDesc = refObj.description || refObj.kisa_aciklama || stop.sentence;
          stop.modelCode = deriveSkuCode(refObj, 'GK-DOKU');
          const sibExtras = [
            ...(Array.isArray(refObj.galeri) ? refObj.galeri : []),
            ...(Array.isArray(refObj.gallery_images) ? refObj.gallery_images : [])
          ].map((u, gi) => ({ url: normUrl(u, ''), caption: `${stop.title} · Yakın Çekim ${gi + 1}` }));
          stop.angles = dedupeAngles([{ url: stop.image, caption: picked.label }, ...sibExtras]);
          stop.compatibleCollections = collectCompatibleCols(collections, picked.parent?.category, picked.parent?.slug);
        }
      } else if (def.sourceType === 'workshop_finale') {
        const atelierSlide = cms?.anasayfa_v2?.hero?.slides?.find(s => /atolye/i.test(String(s.image_url || s.caption)));
        stop.image = pickUniqueImg([atelierSlide?.image_url, collections[collections.length - 1]?.hero_image_url], def.fallbackImage);
        stop.angles = [{ url: stop.image, caption: 'Global Mobilya · İstanbul Atölyesi' }];
        stop.compatibleCollections = collectCompatibleCols(collections, null, null);
      }

      if (!stop.angles.length) {
        stop.angles = [{ url: stop.image, caption: `${stop.title} · Vitrin Açısı` }];
      }
      if (!stop.compatibleCollections.length) {
        stop.compatibleCollections = collectCompatibleCols(collections, null, null);
      }
      return stop;
    });

    return stops;
  }

  function dedupeAngles(list) {
    const out = [];
    const seen = new Set();
    list.forEach(item => {
      if (item && item.url && !seen.has(item.url)) {
        seen.add(item.url);
        out.push(item);
      }
    });
    return out.slice(0, 6);
  }

  function ensureDomRendered() {
    if (document.getElementById('gkmCuratedTourOverlay')) return;

    const overlay = document.createElement('div');
    overlay.id = 'gkmCuratedTourOverlay';
    overlay.className = 'gkm-tour-overlay';
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');
    overlay.setAttribute('aria-label', 'Küratörlü Showroom Sergi Modu');
    overlay.innerHTML = `
      <div class="gkm-tour-ambient" aria-hidden="true"></div>

      <div class="gkm-tour-hud-top">
        <div class="gkm-tour-hud-brand">
          <span class="gkm-tour-brand-pill">
            <span class="gkm-tour-brand-dot" aria-hidden="true"></span>
            <span>Küratörlü Sergi</span>
          </span>
          <span class="gkm-tour-counter" id="gkmTourCounter">01 / 05</span>
        </div>

        <div class="gkm-tour-hud-actions">
          <button type="button" class="gkm-tour-hud-btn" id="gkmTourPlayBtn" aria-pressed="false" title="Otomatik Sergi Akışı">
            ▶ Oynat
          </button>
          <button type="button" class="gkm-tour-hud-btn gkm-tour-close-btn" id="gkmTourCloseBtn">
            Turu Kapat <span class="gkm-tour-esc-hint">(ESC)</span> ✕
          </button>
        </div>
      </div>

      <button type="button" class="gkm-tour-side-btn prev" id="gkmTourPrevBtn" aria-label="Önceki Durak">←</button>
      <button type="button" class="gkm-tour-side-btn next" id="gkmTourNextBtn" aria-label="Sonraki Durak">→</button>

      <div class="gkm-tour-viewport" id="gkmTourViewport">
        <div class="gkm-tour-track" id="gkmTourTrack"></div>
      </div>

      <nav class="gkm-tour-hud-bottom" aria-label="Sergi Durakları">
        <div class="gkm-tour-stops-rail" id="gkmTourStopsRail"></div>
      </nav>

      <div class="gkm-tour-drawer-backdrop" id="gkmTourDrawerBackdrop">
        <aside class="gkm-tour-drawer" id="gkmTourDrawer" aria-label="Hızlı Ürün İnceleme">
          <div class="gkm-tour-drawer-head">
            <div>
              <span class="gkm-tour-drawer-sku" id="gkmTourDrawerSku">MODEL</span>
              <h3 class="gkm-tour-drawer-title" id="gkmTourDrawerTitle"></h3>
            </div>
            <button type="button" class="gkm-tour-drawer-close" id="gkmTourDrawerCloseBtn" aria-label="İncelemeyi Kapat">✕</button>
          </div>

          <div class="gkm-tour-drawer-stage">
            <img id="gkmTourDrawerImg" src="" alt="">
            <span class="gkm-tour-drawer-stage-cap" id="gkmTourDrawerCap"></span>
          </div>

          <div class="gkm-tour-drawer-thumbs" id="gkmTourDrawerThumbs"></div>

          <p class="gkm-tour-drawer-desc" id="gkmTourDrawerDesc"></p>

          <div id="gkmTourCompatWrap">
            <span class="gkm-tour-drawer-label">Uyumlu Koleksiyonlar</span>
            <div class="gkm-tour-compat-list" id="gkmTourCompatList"></div>
          </div>

          <div class="gkm-tour-drawer-actions">
            <button type="button" class="gkm-tour-btn-quote" id="gkmTourDrawerQuoteBtn">
              ✦ Ölçü &amp; Teklif İste →
            </button>
            <a id="gkmTourDrawerWaBtn" href="https://wa.me/905050151035" target="_blank" rel="noopener" class="gkm-tour-btn-wa">
              WhatsApp
            </a>
          </div>
        </aside>
      </div>
    `;
    document.body.appendChild(overlay);
    bindOverlayEvents(overlay);
  }

  function renderStopsHtml() {
    const track = document.getElementById('gkmTourTrack');
    const rail = document.getElementById('gkmTourStopsRail');
    if (!track || !rail || !_hydratedStops) return;

    track.innerHTML = _hydratedStops.map((stop, idx) => `
      <section class="gkm-tour-slide ${idx === _currentIdx ? 'is-active' : ''}" data-stop-idx="${idx}" aria-label="${esc(stop.stepLabel)}">
        <div class="gkm-tour-media-wrap">
          <img class="gkm-tour-media-img" src="${esc(stop.image)}" alt="${esc(stop.title)}">
          <div class="gkm-tour-media-scrim" aria-hidden="true"></div>
        </div>
        <div class="gkm-tour-slide-inner">
          <div class="gkm-tour-copy">
            <span class="gkm-tour-kicker">${esc(stop.eyebrow)}</span>
            <h2 class="gkm-tour-title">${esc(stop.title)}</h2>
            <p class="gkm-tour-sentence">${esc(stop.sentence)}</p>
            <div class="gkm-tour-cta-wrap">
              <button type="button" class="gkm-tour-action-btn" data-stop-action="${idx}">
                ${esc(stop.ctaLabel)} →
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
    [idx + 1, idx + 2].forEach(targetIdx => {
      const st = _hydratedStops[targetIdx];
      if (!st) return;
      [st.image, st.angles?.[0]?.url, st.angles?.[1]?.url].forEach(u => {
        if (u && !_preloadedUrls.has(u)) {
          _preloadedUrls.add(u);
          const img = new Image();
          img.src = u;
        }
      });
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
      if (i === idx && _isAutoPlaying && !_drawerOpen) {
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
    if (overlay) overlay.classList.toggle('is-paused', !_isAutoPlaying || _drawerOpen);
    restartProgressBar(_currentIdx);
  }

  function scheduleAutoAdvance() {
    if (_autoTimer) clearTimeout(_autoTimer);
    if (!_isOpen || !_isAutoPlaying || _drawerOpen || !_hydratedStops) return;
    _autoTimer = setTimeout(() => {
      const nextIdx = (_currentIdx + 1) % _hydratedStops.length;
      goToStop(nextIdx, { fromAuto: true });
    }, _autoPlayMs);
    restartProgressBar(_currentIdx);
  }

  function toggleAutoPlay(forceState) {
    const next = typeof forceState === 'boolean' ? forceState : !_isAutoPlaying;
    _isAutoPlaying = next;
    _pausedForDrawer = false;
    stopAutoPlay(false);
    if (_isAutoPlaying) scheduleAutoAdvance();
  }

  function syncActiveUi(idx, { scrollMobile = true } = {}) {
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
      track.style.transform = `translate3d(-${_currentIdx * 100}%, 0, 0)`;
    } else if (scrollMobile && isMobile) {
      const slideEl = document.querySelector(`#gkmTourTrack .gkm-tour-slide[data-stop-idx="${_currentIdx}"]`);
      if (slideEl) slideEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    document.querySelectorAll('#gkmTourTrack .gkm-tour-slide').forEach((s, i) => s.classList.toggle('is-active', i === _currentIdx));
    document.querySelectorAll('#gkmTourStopsRail .gkm-tour-stop-tab').forEach((t, i) => {
      const act = i === _currentIdx;
      t.classList.toggle('is-active', act);
      if (act && isMobile && typeof t.scrollIntoView === 'function') {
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
    if (!opts.fromAuto && _isAutoPlaying) {
      // Kullanıcı etkileşime geçince otomatik akış duraklar
      stopAutoPlay(true);
    }
    syncActiveUi(idx, opts);
    if (opts.fromAuto && _isAutoPlaying) {
      scheduleAutoAdvance();
    } else {
      restartProgressBar(_currentIdx);
    }
  }

  function openQuickViewDrawer(stopIdx) {
    const stop = _hydratedStops?.[stopIdx];
    if (!stop) return;
    _pausedForDrawer = _isAutoPlaying;
    stopAutoPlay(false);
    _drawerOpen = true;
    const overlay = document.getElementById('gkmCuratedTourOverlay');
    if (overlay) overlay.classList.add('is-paused');

    document.getElementById('gkmTourDrawerSku').textContent = stop.modelCode || 'ÖZEL MODEL';
    document.getElementById('gkmTourDrawerTitle').textContent = stop.title;
    document.getElementById('gkmTourDrawerDesc').textContent = stop.drawerDesc || stop.sentence;

    const angles = stop.angles && stop.angles.length ? stop.angles : [{ url: stop.image, caption: stop.title }];
    const stageImg = document.getElementById('gkmTourDrawerImg');
    const stageCap = document.getElementById('gkmTourDrawerCap');
    const setDrawerAngle = (idx) => {
      const a = angles[idx] || angles[0];
      stageImg.style.opacity = '0.25';
      setTimeout(() => {
        stageImg.src = a.url;
        stageImg.alt = a.caption || stop.title;
        stageCap.textContent = a.caption || stop.title;
        stageImg.style.opacity = '1';
      }, 110);
      document.querySelectorAll('#gkmTourDrawerThumbs .gkm-tour-drawer-thumb').forEach((t, ti) => t.classList.toggle('is-active', ti === idx));
    };
    stageImg.src = angles[0].url;
    stageCap.textContent = angles[0].caption || stop.title;

    const thumbsWrap = document.getElementById('gkmTourDrawerThumbs');
    thumbsWrap.style.display = angles.length > 1 ? 'flex' : 'none';
    thumbsWrap.innerHTML = angles.map((a, ai) => `
      <button type="button" class="gkm-tour-drawer-thumb ${ai === 0 ? 'is-active' : ''}" data-drawer-angle="${ai}" aria-label="${esc(a.caption)}">
        <img src="${esc(a.url)}" alt="">
      </button>
    `).join('');
    thumbsWrap.onclick = (ev) => {
      const btn = ev.target.closest('[data-drawer-angle]');
      if (btn) setDrawerAngle(Number(btn.dataset.drawerAngle) || 0);
    };

    const compatWrap = document.getElementById('gkmTourCompatWrap');
    const compatList = document.getElementById('gkmTourCompatList');
    if (stop.compatibleCollections?.length) {
      compatWrap.style.display = 'block';
      compatList.innerHTML = stop.compatibleCollections.map(col => `
        <a href="${esc(col.href)}" class="gkm-tour-compat-tag">${esc(col.name)} →</a>
      `).join('');
    } else {
      compatWrap.style.display = 'none';
      compatList.innerHTML = '';
    }

    const qLabel = `${stop.title}${stop.modelCode ? ` (${stop.modelCode})` : ''}`;
    document.getElementById('gkmTourDrawerQuoteBtn').onclick = () => triggerQuoteFromTour(qLabel);
    document.getElementById('gkmTourDrawerWaBtn').href = `https://wa.me/905050151035?text=${encodeURIComponent(`Merhaba Global Mobilya, küratörlü sergide gördüğüm "${qLabel}" tasarımı için özel ölçü ve fiyat bilgisi almak istiyorum.`)}`;

    document.getElementById('gkmTourDrawerBackdrop')?.classList.add('is-open');
  }

  function closeQuickViewDrawer() {
    if (!_drawerOpen) return;
    _drawerOpen = false;
    document.getElementById('gkmTourDrawerBackdrop')?.classList.remove('is-open');
    const overlay = document.getElementById('gkmCuratedTourOverlay');
    if (overlay) overlay.classList.toggle('is-paused', !_pausedForDrawer);
    if (_pausedForDrawer) {
      _pausedForDrawer = false;
      _isAutoPlaying = true;
      stopAutoPlay(false);
      scheduleAutoAdvance();
    }
  }

  function triggerQuoteFromTour(modelTitle) {
    if (typeof window.GKM_OPEN_GLOBAL_QUOTE === 'function') {
      window.GKM_OPEN_GLOBAL_QUOTE(modelTitle || '');
    } else {
      window.location.href = '/iletisim.html#iletisimForm';
    }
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
      if (!_isOpen) return;
      entries.forEach(entry => {
        if (entry.isIntersecting && entry.intersectionRatio >= 0.55) {
          const idx = Number(entry.target.dataset.stopIdx);
          if (!Number.isNaN(idx) && idx !== _currentIdx) {
            if (_isAutoPlaying) stopAutoPlay(true);
            syncActiveUi(idx, { scrollMobile: false });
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
      const act = e.target.closest('[data-stop-action]');
      if (!act) return;
      const idx = Number(act.dataset.stopAction);
      const stop = _hydratedStops?.[idx];
      if (!stop) return;
      if (stop.ctaType === 'quote') {
        if (_isAutoPlaying) stopAutoPlay(true);
        triggerQuoteFromTour(stop.title);
      } else {
        openQuickViewDrawer(idx);
      }
    });

    overlay.querySelector('#gkmTourDrawerCloseBtn').addEventListener('click', closeQuickViewDrawer);
    overlay.querySelector('#gkmTourDrawerBackdrop').addEventListener('click', (e) => {
      if (e.target.id === 'gkmTourDrawerBackdrop') closeQuickViewDrawer();
    });

    // Subtle layered typography parallax on desktop hover
    overlay.addEventListener('mousemove', (e) => {
      if (!_isOpen || _drawerOpen || window.matchMedia('(max-width: 900px)').matches) return;
      const nx = (e.clientX / Math.max(window.innerWidth, 1) - 0.5) * 24;
      const ny = (e.clientY / Math.max(window.innerHeight, 1) - 0.5) * 16;
      overlay.style.setProperty('--px', `${(-nx).toFixed(1)}px`);
      overlay.style.setProperty('--py', `${(-ny).toFixed(1)}px`);
    }, { passive: true });

    // Desktop mouse wheel slide stepping
    overlay.addEventListener('wheel', (e) => {
      if (!_isOpen) return;
      if (_drawerOpen || document.getElementById('gkmGlobalQuoteModal')?.classList.contains('open')) return;
      if (window.matchMedia('(max-width: 900px)').matches) return;
      e.preventDefault();
      const now = Date.now();
      if (now < _wheelLockUntil) return;
      const delta = Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
      if (Math.abs(delta) < 16) return;
      _wheelLockUntil = now + 680;
      if (delta > 0 && _currentIdx < (_hydratedStops?.length || 1) - 1) goToStop(_currentIdx + 1);
      else if (delta < 0 && _currentIdx > 0) goToStop(_currentIdx - 1);
    }, { passive: false });
  }

  function handleTourKeydown(e) {
    if (!_isOpen) return;
    const quoteModal = document.getElementById('gkmGlobalQuoteModal');
    if (quoteModal && quoteModal.classList.contains('open')) {
      if (e.key === 'Escape') quoteModal.classList.remove('open');
      return;
    }
    if (e.key === 'Escape') {
      e.preventDefault();
      if (_drawerOpen) closeQuickViewDrawer();
      else closeTour();
      return;
    }
    if (_drawerOpen) return;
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
    _scrollYBeforeOpen = window.scrollY || window.pageYOffset || 0;
    document.documentElement.classList.add('gkm-tour-open');

    if (!_hydratedStops) {
      _hydratedStops = await buildDynamicTourStops();
    }
    _currentIdx = Math.max(0, Math.min(_hydratedStops.length - 1, Number(startIdx) || 0));
    _isAutoPlaying = false;
    _pausedForDrawer = false;
    _drawerOpen = false;
    document.getElementById('gkmTourDrawerBackdrop')?.classList.remove('is-open');

    renderStopsHtml();
    syncActiveUi(_currentIdx, { scrollMobile: true });
    stopAutoPlay(true);

    const overlay = document.getElementById('gkmCuratedTourOverlay');
    if (overlay) {
      requestAnimationFrame(() => overlay.classList.add('is-open'));
    }
    window.addEventListener('keydown', handleTourKeydown, true);
  }

  function closeTour() {
    _drawerOpen = false;
    _pausedForDrawer = false;
    stopAutoPlay(true);
    document.getElementById('gkmTourDrawerBackdrop')?.classList.remove('is-open');
    const overlay = document.getElementById('gkmCuratedTourOverlay');
    if (overlay) overlay.classList.remove('is-open');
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

  // Track _isOpen cleanly inside openTour
  const origOpenTour = openTour;
  async function wrappedOpenTour(startIdx = 0) {
    _isOpen = true;
    return origOpenTour(startIdx);
  }

  // Pre-warm JSON template silently without opening tour UI
  document.addEventListener('DOMContentLoaded', () => {
    setTimeout(() => {
      if (!_hydratedStops) {
        buildDynamicTourStops().then(s => { if (!_hydratedStops) _hydratedStops = s; }).catch(() => {});
      }
    }, 1200);
  });

  window.GKM_CURATED_TOUR = {
    open: wrappedOpenTour,
    close: closeTour,
    goToStop,
    toggleAutoPlay,
    getStops: () => _hydratedStops || FALLBACK_CONFIG.tourStops
  };
})();
