/**
 * Global Mobilya — Floating Architectural Pill Header (Jiro H&G Showroom Pattern)
 * Renders across all B2C Showroom pages with glassmorphism, morphing mobile drawer,
 * active link detection, scroll transition, and live collection/product search overlay.
 */
(function () {
  const PAGE = document.documentElement.dataset.page || '';
  const DARK_SURFACE_PAGES = new Set(['home', 'koleksiyon', 'galeri', 'urun', 'hakkimizda', 'iletisim', 'kvkk-ve-gizlilik', 'tekliflerim', 'blog']);
  const isDarkSurface = DARK_SURFACE_PAGES.has(PAGE);

  function ensureHeaderCssLoaded() {
    if (!document.querySelector('link[href*="showroom-motion.css"]')) {
      const l = document.createElement('link');
      l.rel = 'stylesheet';
      l.href = '/css/showroom-motion.css';
      document.head.appendChild(l);
    }
    if (!document.querySelector('link[href*="Instrument+Serif"]')) {
      const f = document.createElement('link');
      f.rel = 'stylesheet';
      f.href = 'https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Manrope:wght@400;500;600;700&display=swap';
      document.head.appendChild(f);
    }
  }

  function navClass(key) {
    return PAGE === key ? 'class="active"' : '';
  }

  function renderPillHeader() {
    const mount = document.getElementById('hgSiteHeader') || document.querySelector('header.site-header');
    if (!mount) return;

    const wrapper = document.createElement('header');
    wrapper.id = 'siteHeader';
    wrapper.className = 'hg-header-shell' + (isDarkSurface ? ' dark-surface' : '');
    wrapper.innerHTML = `
      <div class="hg-header-pill">
        <div class="hg-pill-top">
          <button type="button" class="hg-hamburger" id="hgHamburgerBtn" aria-label="Menüyü Aç/Kapat" aria-expanded="false">
            <span></span><span></span><span></span>
          </button>

          <a href="/index.html" class="hg-brand-link" aria-label="Global Mobilya Ana Sayfa">
            <span class="hg-brand-mark">
              <img src="/resim/logo.png" alt="Global Mobilya" onerror="this.src='/resim/logo.png'">
            </span>
            <span class="hg-brand-wordmark">Global Mobilya</span>
          </a>

          <nav class="hg-nav-center" aria-label="Ana Menü">
            <a href="/index.html" ${navClass('home')}>Ana Sayfa</a>
            <div class="hg-nav-dropdown-wrap">
              <a href="/koleksiyon.html?kategori=Kahve%20K%C3%B6%C5%9Fesi%20Koleksiyonlar%C4%B1" ${navClass('koleksiyon')} aria-haspopup="true">Koleksiyonlar <span class="hg-caret" aria-hidden="true">▾</span></a>
              <div class="hg-nav-dropdown" role="menu" aria-label="Koleksiyon Kategorileri">
                <div class="hg-nav-dropdown-panel">
                  <a href="/koleksiyon.html?kategori=Kahve%20K%C3%B6%C5%9Fesi%20Koleksiyonlar%C4%B1" class="hg-nav-drop-item" role="menuitem">
                    <span>Kahve Köşesi Koleksiyonları</span>
                    <span class="hg-nav-drop-arrow">→</span>
                  </a>
                  <a href="/koleksiyon.html?kategori=Dolap%20Koleksiyonlar%C4%B1" class="hg-nav-drop-item" role="menuitem">
                    <span>Dolap Koleksiyonları</span>
                    <span class="hg-nav-drop-arrow">→</span>
                  </a>
                  <a href="/koleksiyon.html?kategori=Yatak%20Odas%C4%B1%20Koleksiyonlar%C4%B1" class="hg-nav-drop-item" role="menuitem">
                    <span>Yatak Odası Koleksiyonları</span>
                    <span class="hg-nav-drop-arrow">→</span>
                  </a>
                </div>
              </div>
            </div>
            <div class="hg-nav-dropdown-wrap">
              <a href="/galeri.html" ${navClass('galeri')} aria-haspopup="true">Galeri <span class="hg-caret" aria-hidden="true">▾</span></a>
              <div class="hg-nav-dropdown" role="menu" aria-label="Galeri Kategorileri">
                <div class="hg-nav-dropdown-panel">
                  <a href="/galeri.html?kategori=Kahve%20K%C3%B6%C5%9Feleri" class="hg-nav-drop-item" role="menuitem">
                    <span>Kahve Köşeleri</span>
                    <span class="hg-nav-drop-arrow">→</span>
                  </a>
                  <a href="/galeri.html?kategori=Dolaplar" class="hg-nav-drop-item" role="menuitem">
                    <span>Dolaplar</span>
                    <span class="hg-nav-drop-arrow">→</span>
                  </a>
                  <a href="/galeri.html?kategori=Portmantolar" class="hg-nav-drop-item" role="menuitem">
                    <span>Portmantolar</span>
                    <span class="hg-nav-drop-arrow">→</span>
                  </a>
                  <a href="/galeri.html?kategori=%C5%9Eifonyerler" class="hg-nav-drop-item" role="menuitem">
                    <span>Şifonyerler</span>
                    <span class="hg-nav-drop-arrow">→</span>
                  </a>
                </div>
              </div>
            </div>
            <a href="/iletisim.html" ${navClass('iletisim')}>İletişim</a>
            <a href="/hesabim/tekliflerim" ${navClass('tekliflerim')}>Tekliflerim</a>
            <a href="/kvkk-ve-gizlilik" ${navClass('kvkk-ve-gizlilik')} style="font-size:12px;opacity:0.82;">KVKK</a>
          </nav>

          <div class="hg-actions-right">
            <button type="button" class="hg-icon-circle" id="hgSearchOpenBtn" aria-label="Koleksiyon ve Ürün Ara" title="Koleksiyon / Ürün Ara">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></svg>
            </button>
            <a href="https://wa.me/905050151035?text=Merhaba%20Global%20Mobilya%2C%20mobilya%20koleksiyonlar%C4%B1%20hakk%C4%B1nda%20bilgi%20almak%20istiyorum." target="_blank" rel="noopener" class="hg-icon-circle hg-wa-green" aria-label="WhatsApp Mimari Danışma" title="WhatsApp Hattı">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>
            </a>
            <a href="/koleksiyon.html?kategori=Kahve%20K%C3%B6%C5%9Fesi%20Koleksiyonlar%C4%B1" class="btn-hg-wipe">
              <span class="btn-hg-wipe-inner">
                <span class="btn-hg-wipe-row main">✦ Koleksiyonlar <span>→</span></span>
                <span class="btn-hg-wipe-row clone" aria-hidden="true">✦ Koleksiyonlar <span>→</span></span>
              </span>
            </a>
          </div>
        </div>

        <div class="hg-mobile-drawer" id="hgMobileDrawer">
          <div class="hg-mobile-drawer-inner">
            <ul class="hg-mobile-list">
              <li><a href="/index.html">Ana Sayfa <span class="arrow">→</span></a></li>
              <li><a href="/koleksiyon.html?kategori=Kahve%20K%C3%B6%C5%9Fesi%20Koleksiyonlar%C4%B1">Kahve Köşesi Koleksiyonları <span class="arrow">→</span></a></li>
              <li><a href="/koleksiyon.html?kategori=Dolap%20Koleksiyonlar%C4%B1">Dolap Koleksiyonları <span class="arrow">→</span></a></li>
              <li><a href="/koleksiyon.html?kategori=Yatak%20Odas%C4%B1%20Koleksiyonlar%C4%B1">Yatak Odası Koleksiyonları <span class="arrow">→</span></a></li>
              <li><a href="/galeri.html">Galeri — Tümü <span class="arrow">→</span></a></li>
              <li><a href="/galeri.html?kategori=Kahve%20K%C3%B6%C5%9Feleri">Galeri · Kahve Köşeleri <span class="arrow">→</span></a></li>
              <li><a href="/galeri.html?kategori=Dolaplar">Galeri · Dolaplar <span class="arrow">→</span></a></li>
              <li><a href="/galeri.html?kategori=Portmantolar">Galeri · Portmantolar <span class="arrow">→</span></a></li>
              <li><a href="/galeri.html?kategori=%C5%9Eifonyerler">Galeri · Şifonyerler <span class="arrow">→</span></a></li>
              <li><a href="/iletisim.html">İletişim &amp; Teklif <span class="arrow">→</span></a></li>
              <li><a href="/hesabim/tekliflerim">Tekliflerim (Müşteri Portalı) <span class="arrow">→</span></a></li>
              <li><a href="/kvkk-ve-gizlilik">KVKK &amp; Gizlilik <span class="arrow">→</span></a></li>
            </ul>
          </div>
        </div>
      </div>
    `;

    mount.replaceWith(wrapper);

    // Clean up any stale back-to-top button from earlier builds (footer.js provides #scrollTopLux)
    document.getElementById('hgBackTopBtn')?.remove();

    const burger = document.getElementById('hgHamburgerBtn');
    const drawer = document.getElementById('hgMobileDrawer');

    // Time-normalized (refresh-rate independent) 60/120fps rAF scroll glide across all pages
    const pillEl = wrapper.querySelector('.hg-header-pill');
    let currentProg = 0;
    let targetProg = 0;
    let rafId = 0;
    let lastTs = 0;
    let forceHidden = false;

    function applyHeaderFrame(p) {
      const clamped = Math.max(0, Math.min(1, p));
      const hidden = clamped > 0.985;
      wrapper.classList.toggle('hg-header-hidden', hidden);
      if (pillEl) {
        pillEl.style.pointerEvents = clamped > 0.72 ? 'none' : 'auto';
      }
      const yPx = (-112 * clamped).toFixed(2);
      const sc = (1 - 0.06 * clamped).toFixed(4);
      const op = Math.max(0, 1 - Math.pow(clamped, 1.35)).toFixed(3);
      wrapper.style.transform = `translate3d(0, ${yPx}px, 0) scale(${sc})`;
      wrapper.style.opacity = op;
    }

    function stepHeaderAnim(now) {
      const dt = lastTs ? Math.min(0.05, (now - lastTs) / 1000) : 0.016;
      lastTs = now;
      const diff = targetProg - currentProg;
      if (Math.abs(diff) < 0.002) {
        currentProg = targetProg;
        applyHeaderFrame(currentProg);
        rafId = 0;
        lastTs = 0;
        return;
      }
      const factor = 1 - Math.exp(-dt * 6.5);
      currentProg += diff * factor;
      applyHeaderFrame(currentProg);
      rafId = requestAnimationFrame(stepHeaderAnim);
    }

    const updateScroll = () => {
      const y = window.scrollY;
      wrapper.classList.toggle('scrolled', y > 10 || forceHidden);
      if (drawer?.classList.contains('open')) {
        targetProg = 0;
      } else if (forceHidden) {
        targetProg = 1;
      } else {
        targetProg = Math.max(0, Math.min(1, (y - 24) / 166));
      }
      if (!rafId) {
        lastTs = 0;
        rafId = requestAnimationFrame(stepHeaderAnim);
      }
    };

    window.GKM_HEADER = {
      setForceHidden(val) {
        forceHidden = Boolean(val);
        updateScroll();
      },
      isForceHidden() {
        return forceHidden;
      }
    };

    const initialTarget = Math.max(0, Math.min(1, (window.scrollY - 24) / 166));
    currentProg = initialTarget;
    targetProg = initialTarget;
    applyHeaderFrame(currentProg);
    window.addEventListener('scroll', updateScroll, { passive: true });

    // Mobile drawer morphing toggle
    burger?.addEventListener('click', () => {
      const next = !drawer.classList.contains('open');
      drawer.classList.toggle('open', next);
      burger.classList.toggle('open', next);
      burger.setAttribute('aria-expanded', String(next));
      updateScroll();
    });

    // Dropdown menünün tıklama/kaydırma sonrası takılı kalmasını önle
    const dropdownWraps = wrapper.querySelectorAll('.hg-nav-dropdown-wrap');
    const closeAllDropdowns = () => dropdownWraps.forEach(w => w.classList.remove('open'));
    dropdownWraps.forEach(w => {
      w.addEventListener('mouseleave', () => w.classList.remove('open'));
      w.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
        a.blur();
        closeAllDropdowns();
      }));
    });
    window.addEventListener('scroll', closeAllDropdowns, { passive: true });
    document.addEventListener('click', e => {
      if (!wrapper.contains(e.target)) closeAllDropdowns();
    });

    mountQuickSearchModal();
  }

  function mountQuickSearchModal() {
    if (document.getElementById('hgSearchBackdrop')) return;
    const modal = document.createElement('div');
    modal.id = 'hgSearchBackdrop';
    modal.className = 'hg-search-backdrop';
    modal.innerHTML = `
      <div class="hg-search-dialog" role="dialog" aria-modal="true" aria-label="Showroom Arama">
        <div class="hg-search-input-row">
          <input type="text" id="hgSearchInput" class="hg-search-input" placeholder="Koleksiyon veya bağımsız ürün ara (ör. Bergamo, Bohem, Dolap)..." autocomplete="off">
          <button type="button" id="hgSearchCloseBtn" style="width:42px;height:42px;border-radius:999px;border:1px solid rgba(42,41,37,0.16);background:#fff;cursor:pointer;font-size:16px;">✕</button>
        </div>
        <div class="hg-search-results" id="hgSearchResults">
          <div style="font-size:13px;color:#68635C;padding:8px 4px;">Aramak için yazmaya başlayın; tüm canlı koleksiyonlar ve bağımsız ürünler taranır.</div>
        </div>
      </div>
    `;
    document.body.appendChild(modal);

    const openBtn = document.getElementById('hgSearchOpenBtn');
    const closeBtn = document.getElementById('hgSearchCloseBtn');
    const inputEl = document.getElementById('hgSearchInput');
    const resultsEl = document.getElementById('hgSearchResults');

    const trFold = (str) => String(str || '')
      .replace(/İ/g, 'i')
      .replace(/I/g, 'ı')
      .toLowerCase()
      .replace(/ı/g, 'i')
      .replace(/ğ/g, 'g')
      .replace(/ü/g, 'u')
      .replace(/ş/g, 's')
      .replace(/ö/g, 'o')
      .replace(/ç/g, 'c')
      .replace(/[^a-z0-9\s-]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();

    const SITE_ROUTES = [
      { type: 'Kategori', title: 'Kahve Köşesi Koleksiyonları', img: '/resim/showroom/hero_marsilya.jpg', href: '/koleksiyon.html?kategori=Kahve+K%C3%B6%C5%9Fesi+Koleksiyonlar%C4%B1', keys: 'kahve kosesi espresso barista vitrin bufe bar kose cafe' },
      { type: 'Kategori', title: 'Dolap Koleksiyonları', img: '/resim/showroom/hero_dolap.jpg', href: '/koleksiyon.html?kategori=Dolap+Koleksiyonlar%C4%B1', keys: 'dolap gardirop kapakli giyinme elbise dolabi moduler' },
      { type: 'Kategori', title: 'Yatak Odası Koleksiyonları', img: '/resim/showroom/hero_portmanto.jpg', href: '/koleksiyon.html?kategori=Yatak+Odas%C4%B1+Koleksiyonlar%C4%B1', keys: 'yatak odasi karyola baslik komodin sifonyer takim uyku' },
      { type: 'Vitrin', title: 'Galeri & Bağımsız Ürünler Merkezi', img: '/resim/showroom/hero_atolye.jpg', href: '/galeri.html#sectionBagimsiz', keys: 'galeri bagimsiz tekil portmanto sifonyer dresuar sehpa konsol' },
      { type: 'Hizmet', title: 'Özel Ölçü & Fiyat Teklifi Al', img: '/resim/logo.png', href: '/index.html#hizliTeklif', keys: 'teklif fiyat ucret maliyet ozel olcu siparis yaptir ne kadar' },
      { type: 'Portal', title: 'Tekliflerim & Sipariş Takibi', img: '/resim/logo.png', href: '/hesabim/tekliflerim', keys: 'siparis takip tekliflerim hesap durum kargo' },
      { type: 'İletişim', title: 'Showroom Adres, Telefon & WhatsApp', img: '/resim/logo.png', href: '/iletisim.html', keys: 'iletisim adres nerede yer telefon bagcilar istanbul showroom harita' },
      { type: 'Rehber', title: 'Blog & Mimari Tasarım Rehberi', img: '/resim/showroom/warm_atelier.jpg', href: '/blog.html', keys: 'blog rehber yazi bakim dekorasyon bilgi oneriler' }
    ];

    const INTENT_SYNONYMS = [
      { test: /(kahve|barista|espresso|kupa|vitrin|bufe)/, boost: ['Kahve Köşesi', 'Vitrin'], route: SITE_ROUTES[0] },
      { test: /(dolap|gardirop|giyinme|kapili|kapakli|elbise|vestiyer)/, boost: ['Dolap', 'Gardırop', 'Kapılı'], route: SITE_ROUTES[1] },
      { test: /(yatak|karyola|komodin|sifonyer|uyku|baslik)/, boost: ['Yatak Odası', 'Komodin', 'Şifonyer'], route: SITE_ROUTES[2] },
      { test: /(portmanto|antre|giris|dresuar|sehpa|konsol|tekil|bagimsiz|galeri)/, boost: ['Portmanto', 'Şifonyer', 'Galeri'], route: SITE_ROUTES[3] },
      { test: /(fiyat|teklif|ucret|olcu|ozel|maliyet|taksit)/, boost: ['Teklif', 'Ölçü'], route: SITE_ROUTES[4] },
      { test: /(takip|siparis|hesap|giris|durum|kargo)/, boost: ['Sipariş', 'Tekliflerim'], route: SITE_ROUTES[5] },
      { test: /(adres|nerede|konum|iletisim|telefon|fabrika|bagcilar|istanbul)/, boost: ['İletişim', 'Showroom'], route: SITE_ROUTES[6] },
      { test: /(blog|yazi|bakim|rehber|temizlik)/, boost: ['Blog', 'Rehber'], route: SITE_ROUTES[7] }
    ];

    let cachedItems = null;
    async function ensureSearchData() {
      if (cachedItems) return cachedItems;
      const items = [...SITE_ROUTES];
      const seenHrefs = new Set(items.map(i => i.href));
      try {
        if (window.GKM_SUPABASE) {
          const [cols, prods] = await Promise.all([
            window.GKM_SUPABASE.getCollections().catch(() => []),
            window.GKM_SUPABASE.getProducts().catch(() => [])
          ]);
          (cols || []).forEach(c => {
            const cHref = `/koleksiyon.html?id=${encodeURIComponent(c.slug)}`;
            if (!seenHrefs.has(cHref)) {
              seenHrefs.add(cHref);
              const pieceNames = (c.pieces || []).map(pc => pc.name || '').join(' ');
              items.push({
                type: c.category || 'Koleksiyon',
                title: c.name,
                img: c.hero_image_url || '/resim/showroom/luxury_showroom.jpg',
                href: cHref,
                keys: `${c.slug} ${c.category || ''} ${c.design_story || ''} ${pieceNames}`
              });
            }
            (c.pieces || []).forEach(pc => {
              if (!pc?.slug) return;
              const pHref = `/urun?id=${encodeURIComponent(pc.slug)}`;
              if (seenHrefs.has(pHref)) return;
              seenHrefs.add(pHref);
              items.push({
                type: `${c.name} · Modül`,
                title: pc.name || c.name,
                img: pc.image_url || c.hero_image_url || '/resim/logo.png',
                href: pHref,
                keys: `${pc.slug} ${pc.sku || ''} ${pc.dimensions || ''} ${c.name} ${c.category || ''}`
              });
            });
          });
          (prods || []).forEach(p => {
            const pHref = `/urun?id=${encodeURIComponent(p.slug)}`;
            if (seenHrefs.has(pHref)) return;
            seenHrefs.add(pHref);
            items.push({
              type: p.kategori || 'Bağımsız Ürün',
              title: p.title || p.baslik,
              img: p.ana_resim || '/resim/logo.png',
              href: pHref,
              keys: `${p.slug} ${p.sku || ''} ${p.dimensions || p.body || ''} ${p.kisa_aciklama || ''}`
            });
          });
        }
      } catch (_) {}
      cachedItems = items.map(it => ({ ...it, _hay: trFold(`${it.title} ${it.type} ${it.keys || ''}`) }));
      return cachedItems;
    }

    async function renderSearch(q) {
      const list = await ensureSearchData();
      const rawQ = String(q || '').trim();
      const normQ = trFold(rawQ);
      const tokens = normQ ? normQ.split(/\s+/).filter(Boolean) : [];

      let hits = [];
      if (!tokens.length) {
        hits = list.filter(i => i.type === 'Kategori' || i.type.includes('Koleksiyon')).slice(0, 8);
      } else {
        const matchedIntents = INTENT_SYNONYMS.filter(inObj => inObj.test.test(normQ));
        hits = list
          .map(item => {
            let score = 0;
            const normTitle = trFold(item.title);
            if (normTitle.startsWith(normQ)) score += 90;
            else if (normTitle.includes(normQ)) score += 55;
            else if (item._hay.includes(normQ)) score += 30;
            let tokMatches = 0;
            for (const tk of tokens) {
              if (normTitle.includes(tk)) { score += 22; tokMatches += 1; }
              else if (item._hay.includes(tk)) { score += 10; tokMatches += 1; }
            }
            if (tokens.length > 1 && tokMatches === tokens.length) score += 25;
            for (const inObj of matchedIntents) {
              if (inObj.route && inObj.route.href === item.href) score += 35;
              if (inObj.boost.some(b => normTitle.includes(trFold(b)))) score += 18;
            }
            return { item, score };
          })
          .filter(x => x.score > 0)
          .sort((a, b) => b.score - a.score)
          .map(x => x.item)
          .slice(0, 9);
      }

      const fallbackRoutes = [];
      if (rawQ && hits.length < 3) {
        const waPrefill = encodeURIComponent(`Merhaba Global Mobilya, "${rawQ}" hakkında bilgi ve özel ölçü teklifi almak istiyorum.`);
        fallbackRoutes.push(
          {
            type: 'Hızlı Yönlendirme',
            title: `"${rawQ}" için Özel Ölçü Teklifi Al`,
            img: '/resim/logo.png',
            href: `/iletisim.html?konu=${encodeURIComponent(rawQ)}`
          },
          {
            type: 'WhatsApp Destek',
            title: `"${rawQ}" Hakkında Canlı Mimari Danışmanlık`,
            img: '/resim/showroom/hero_marsilya.jpg',
            href: `https://wa.me/905050151035?text=${waPrefill}`,
            external: true
          }
        );
        if (!hits.length) {
          fallbackRoutes.push(SITE_ROUTES[0], SITE_ROUTES[1], SITE_ROUTES[2]);
        }
      }

      const combined = [...hits, ...fallbackRoutes].slice(0, 10);
      const headerNote = (!hits.length && rawQ)
        ? `<div style="font-size:12px;font-weight:700;color:#254F78;padding:4px 4px 2px;">“${rawQ.replace(/[<>&"]/g, '')}” için akıllı yönlendirmeler:</div>`
        : '';

      resultsEl.innerHTML = headerNote + combined.map(h => `
        <a href="${h.href}" ${h.external ? 'target="_blank" rel="noopener"' : ''} class="hg-search-hit">
          <img src="${h.img}" alt="${h.title}" onerror="this.src='/resim/logo.png'">
          <div style="min-width:0;flex:1;">
            <div style="font-size:11px;font-weight:700;letter-spacing:0.12em;text-transform:uppercase;color:#2B6294;">${h.type}</div>
            <div style="font-size:15px;font-weight:600;color:#15253A;">${h.title}</div>
          </div>
          <span style="color:#254F78;font-weight:700;">→</span>
        </a>
      `).join('');
    }

    openBtn?.addEventListener('click', () => {
      modal.classList.add('open');
      setTimeout(() => inputEl?.focus(), 60);
      renderSearch('');
    });
    closeBtn?.addEventListener('click', () => modal.classList.remove('open'));
    modal.addEventListener('click', (e) => {
      if (e.target === modal) modal.classList.remove('open');
    });
    inputEl?.addEventListener('input', (e) => renderSearch(e.target.value));
    inputEl?.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        const firstHit = resultsEl.querySelector('a.hg-search-hit');
        if (firstHit) {
          e.preventDefault();
          if (firstHit.target === '_blank') window.open(firstHit.href, '_blank', 'noopener');
          else window.location.href = firstHit.href;
        }
      }
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal.classList.contains('open')) modal.classList.remove('open');
    });
  }

  async function hydrateHeaderFromCms() {
    try {
      const cms = await window.GKM_SUPABASE?.getCmsBundle?.();
      const genel = cms?.genel;
      if (!genel) return;
      const cleanBrand = String(genel.firma?.ad || '').trim();
      if (cleanBrand && !/membran|mdf|kapak/i.test(cleanBrand)) {
        document.querySelectorAll('.hg-brand-wordmark').forEach((el) => { el.textContent = cleanBrand; });
      }
      if (genel.nav_cta?.yazi) {
        document.querySelectorAll('.hg-actions-right .hg-cta').forEach((a) => {
          a.textContent = genel.nav_cta.yazi;
          if (genel.nav_cta.link) a.href = genel.nav_cta.link;
        });
      }
      if (genel.firma?.logo && window.GKM_SUPABASE?.normalizeMediaUrl) {
        const logoUrl = window.GKM_SUPABASE.normalizeMediaUrl(genel.firma.logo, '/resim/logo.png');
        const safeLogo = logoUrl.startsWith('http') || logoUrl.startsWith('/') || logoUrl.startsWith('data:') ? logoUrl : '/' + logoUrl;
        document.querySelectorAll('.hg-brand-mark img').forEach((img) => { img.src = safeLogo; });
      }
      const waRaw = String(genel.iletisim?.whatsapp || '').replace(/\D/g, '');
      if (waRaw) {
        document.querySelectorAll('.hg-actions-right a[href*="wa.me"]').forEach((a) => {
          a.href = `https://wa.me/${waRaw}`;
        });
      }
    } catch (_) {}
  }

  ensureHeaderCssLoaded();
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => { renderPillHeader(); hydrateHeaderFromCms(); });
  } else {
    renderPillHeader();
    hydrateHeaderFromCms();
  }
})();
