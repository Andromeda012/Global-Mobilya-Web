/**
 * Global Mobilya — Supabase Cloud Database & Storage İstemcisi
 * Ürünler, tedarikçiler, galeri, blog, firma ayarları ve kurumsal videoları
 * doğrudan Supabase PostgreSQL REST API (no-store, sıfır önbellek) ve Supabase Storage'dan yükler.
 */
(function () {
  const DEFAULT_SUPABASE_URL = 'https://vrfujrpsjzqjthaqdalx.supabase.co';
  const DEFAULT_SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InZyZnVqcnBzanpxanRoYXFkYWx4Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTMwOTcxMzQsImV4cCI6MjEwODY3MzEzNH0.P427jKJ8YX7wGvhK1mBwD2-vuOluvSm8QfVWpwAgQl4';

  // URL parametrelerinden (?sb_url=...&sb_key=...) gelen bağlantıyı otomatik kaydet
  try {
    const params = new URLSearchParams(window.location.search);
    const paramUrl = params.get('sb_url');
    const paramKey = params.get('sb_key');
    if (paramUrl && paramKey) {
      localStorage.setItem('gkm_supabase_url', paramUrl.trim().replace(/\/+$/, ''));
      localStorage.setItem('gkm_supabase_key', paramKey.trim());
      params.delete('sb_url');
      params.delete('sb_key');
      const newSearch = params.toString();
      const cleanUrl = window.location.pathname + (newSearch ? '?' + newSearch : '') + window.location.hash;
      window.history.replaceState({}, document.title, cleanUrl);
    }
  } catch (e) {}

  // Varsayılan Supabase bağlantısını her tarayıcıda garantile
  try {
    const storedUrl = (localStorage.getItem('gkm_supabase_url') || '').trim();
    const storedKey = (localStorage.getItem('gkm_supabase_key') || '').trim();
    if (!storedUrl || !storedKey || storedUrl.includes('gfxcnmpfksxghbmtvows')) {
      localStorage.setItem('gkm_supabase_url', DEFAULT_SUPABASE_URL);
      localStorage.setItem('gkm_supabase_key', DEFAULT_SUPABASE_ANON_KEY);
    }
  } catch (e) {}

  function getCredentials() {
    let url = DEFAULT_SUPABASE_URL;
    let key = DEFAULT_SUPABASE_ANON_KEY;
    try {
      const u = (localStorage.getItem('gkm_supabase_url') || '').trim();
      const k = (localStorage.getItem('gkm_supabase_key') || '').trim();
      if (u && k && !u.includes('gfxcnmpfksxghbmtvows')) {
        url = u.replace(/\/+$/, '');
        key = k;
      }
    } catch (e) {}
    return { url, key };
  }

  const R2_CDN_BASE = 'https://cdn.globalkapakmobilya.com';
  const B2C_API_ENDPOINTS = [
    'https://erp.globalkapakmobilya.com/api/b2c-public?site=mobilya',
    'https://insta-deployment-rho.vercel.app/api/b2c-public?site=mobilya'
  ];
  const B2C_CACHE_KEY = 'gkm_b2c_public_v2';
  const CMS_CACHE_KEY = 'gkm_cms_bundle_v1';
  const CACHE_SOFT_TTL_MS = 5 * 1000;
  const CACHE_HARD_TTL_MS = 15 * 1000;
  let cachedB2CPublicPayload = null;
  let inflightUnifiedPromise = null;
  let cachedCmsPromise = null;
  const CMS_KEYS = ['anasayfa_v2', 'koleksiyon_sayfasi', 'galeri_sayfasi', 'iletisim_sayfasi', 'hakkimizda', 'genel'];

  function detectFreshRequest() {
    let bypass = false;
    try {
      const sp = new URLSearchParams(window.location.search);
      if (sp.get('fresh') === '1' || sp.get('fresh') === 'true') {
        bypass = true;
        sp.delete('fresh');
        const nextSearch = sp.toString();
        const cleanUrl = window.location.pathname + (nextSearch ? `?${nextSearch}` : '') + window.location.hash;
        if (window.history && typeof window.history.replaceState === 'function') {
          window.history.replaceState(null, '', cleanUrl);
        }
      }
      const navEntry = performance.getEntriesByType?.('navigation')?.[0];
      if (navEntry && navEntry.type === 'reload') {
        bypass = true;
      }
    } catch (_) {}
    if (bypass) {
      try {
        sessionStorage.removeItem(B2C_CACHE_KEY);
        sessionStorage.removeItem(CMS_CACHE_KEY);
      } catch (_) {}
    }
    return bypass;
  }

  let _forceFreshSession = detectFreshRequest();

  function readSessionCache(key, maxAgeMs) {
    if (_forceFreshSession) return null;
    try {
      if (typeof sessionStorage === 'undefined') return null;
      const raw = sessionStorage.getItem(key);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (!parsed || !parsed.ts || !parsed.data) return null;
      const age = Date.now() - Number(parsed.ts);
      if (age > maxAgeMs) return null;
      return { data: parsed.data, isStale: age > CACHE_SOFT_TTL_MS };
    } catch (_) {
      return null;
    }
  }

  function writeSessionCache(key, data) {
    try {
      if (typeof sessionStorage === 'undefined' || !data) return;
      sessionStorage.setItem(key, JSON.stringify({ ts: Date.now(), data }));
    } catch (_) {}
  }

  function fetchUnifiedFromNetwork(forceFresh = false) {
    if (inflightUnifiedPromise && !forceFresh) return inflightUnifiedPromise;
    const useFresh = Boolean(forceFresh || _forceFreshSession);
    inflightUnifiedPromise = (async () => {
      for (const ep of B2C_API_ENDPOINTS) {
        try {
          const reqUrl = useFresh ? `${ep}${ep.includes('?') ? '&' : '?'}fresh=1&_t=${Date.now()}` : ep;
          const res = await fetch(reqUrl, { method: 'GET', cache: useFresh ? 'no-store' : 'default' });
          if (res.ok) {
            const json = await res.json();
            if (json && json.ok) {
              _forceFreshSession = false;
              cachedB2CPublicPayload = json;
              writeSessionCache(B2C_CACHE_KEY, json);
              if (typeof syncTurnstileFromPayload === 'function') syncTurnstileFromPayload(json);
              return json;
            }
          }
        } catch (_) {}
      }
      return null;
    })().finally(() => {
      inflightUnifiedPromise = null;
    });
    return inflightUnifiedPromise;
  }

  async function fetchUnifiedB2CPublicCatalog(forceFresh = false) {
    if (!forceFresh && !_forceFreshSession && cachedB2CPublicPayload) return cachedB2CPublicPayload;
    const stored = !forceFresh ? readSessionCache(B2C_CACHE_KEY, CACHE_HARD_TTL_MS) : null;
    if (stored?.data) {
      cachedB2CPublicPayload = stored.data;
      if (typeof syncTurnstileFromPayload === 'function') syncTurnstileFromPayload(stored.data);
      if (stored.isStale) fetchUnifiedFromNetwork(true).catch(() => {});
      return cachedB2CPublicPayload;
    }
    return fetchUnifiedFromNetwork(forceFresh || _forceFreshSession);
  }

  // Cloudflare Turnstile Bot Koruması Yöneticisi (Site Key tanımlandığında otomatik aktif olur)
  let _turnstileSiteKey = String((typeof window !== 'undefined' && window.GKM_TURNSTILE_SITE_KEY) || '').trim();
  let _turnstileScriptPromise = null;
  const _turnstileWidgets = new Map();

  function syncTurnstileFromPayload(payload) {
    const key = String(
      payload?.security?.turnstile_site_key ||
      payload?.brand?.turnstile_site_key ||
      payload?.cms?.genel?.guvenlik?.turnstile_site_key ||
      ''
    ).trim();
    if (key && key !== _turnstileSiteKey) {
      _turnstileSiteKey = key;
      mountAllTurnstiles(document);
    }
    const mkt = payload?.marketing || payload?.cms?.genel?.pazarlama;
    if (mkt && typeof mkt === 'object') {
      window.GKM_MARKETING_CONFIG = mkt;
      if (typeof window.GKM_CONSENT?.refreshMarketingConfig === 'function') {
        window.GKM_CONSENT.refreshMarketingConfig(mkt);
      } else {
        window.dispatchEvent(new CustomEvent('gkm:cms-marketing-ready', { detail: mkt }));
      }
      if (mkt.pinterest_domain_verify && typeof window.GKM_SEO?.setMeta === 'function') {
        window.GKM_SEO.setMeta('name', 'p:domain_verify', String(mkt.pinterest_domain_verify).trim());
      }
    }
  }

  // Google Görsel Arama, Schema.org Yapısal Veri & Pinterest Rich Pin Yöneticisi
  const SITE_PUBLIC_ORIGIN = 'https://globalkapakmobilya.com';
  const ANGLE_LABELS_TR = [
    'Ön Görünüm',
    'Mekân Yerleşim Açısı',
    'Yan Perspektif',
    'Detay & Yüzey Dokusu',
    'İç Tasarım & İşçilik'
  ];

  function toAbsolutePublicUrl(rawUrl) {
    const raw = normalizeMediaUrl(rawUrl, '');
    if (!raw) return `${SITE_PUBLIC_ORIGIN}/resim/showroom/warm_atelier.jpg`;
    if (/^https?:\/\//i.test(raw)) return raw;
    return `${SITE_PUBLIC_ORIGIN}/${raw.replace(/^\/+/, '')}`;
  }

  function setHeadMeta(attrName, attrVal, content) {
    if (typeof document === 'undefined' || !content) return;
    let el = document.head.querySelector(`meta[${attrName}="${attrVal}"]`);
    if (!el) {
      el = document.createElement('meta');
      el.setAttribute(attrName, attrVal);
      document.head.appendChild(el);
    }
    el.setAttribute('content', String(content));
  }

  function buildImageAlt({ title = 'Özel Üretim Mobilya', category = '', role = '', dimensions = '', index = 0 } = {}) {
    const cleanTitle = String(title || 'Özel Üretim Mobilya').trim();
    const parts = [cleanTitle];
    if (role && !cleanTitle.toLowerCase().includes(role.toLowerCase())) parts.push(role);
    if (dimensions && !/\b1\b/.test(dimensions)) parts.push(`(${dimensions})`);
    const catClean = String(category || '').trim();
    const angle = Number(index) > 0 ? (ANGLE_LABELS_TR[Number(index)] || `Görünüm ${Number(index) + 1}`) : '';
    const suffix = [catClean, angle, 'Global Mobilya'].filter(Boolean).join(' · ');
    return `${parts.join(' ')} — ${suffix}`;
  }

  function applyPageSeo({
    title,
    description,
    canonicalUrl,
    imageUrl,
    imageAlt,
    ogType = 'website',
    jsonLd = null
  } = {}) {
    if (typeof document === 'undefined') return;
    if (title) {
      document.title = title;
      setHeadMeta('property', 'og:title', title);
      setHeadMeta('name', 'twitter:title', title);
    }
    if (description) {
      setHeadMeta('name', 'description', description);
      setHeadMeta('property', 'og:description', description);
      setHeadMeta('name', 'twitter:description', description);
    }
    if (canonicalUrl) {
      let can = document.head.querySelector('link[rel="canonical"]');
      if (!can) {
        can = document.createElement('link');
        can.setAttribute('rel', 'canonical');
        document.head.appendChild(can);
      }
      can.setAttribute('href', canonicalUrl);
      setHeadMeta('property', 'og:url', canonicalUrl);
    }
    if (imageUrl) {
      const absImg = toAbsolutePublicUrl(imageUrl);
      setHeadMeta('property', 'og:image', absImg);
      setHeadMeta('name', 'twitter:image', absImg);
    }
    if (imageAlt) {
      setHeadMeta('property', 'og:image:alt', imageAlt);
    }
    setHeadMeta('property', 'og:type', ogType);
    setHeadMeta('property', 'og:locale', 'tr_TR');
    setHeadMeta('property', 'og:site_name', 'Global Mobilya');
    setHeadMeta('name', 'twitter:card', 'summary_large_image');
    setHeadMeta('name', 'robots', 'index, follow, max-image-preview:large');
    if (ogType === 'product') {
      setHeadMeta('name', 'pinterest-rich-pin', 'true');
      setHeadMeta('property', 'product:brand', 'Global Mobilya');
      setHeadMeta('property', 'product:availability', 'in stock');
      setHeadMeta('property', 'product:condition', 'new');
    }

    if (jsonLd) {
      let ldEl = document.getElementById('gkmDynamicJsonLd');
      if (!ldEl) {
        ldEl = document.createElement('script');
        ldEl.id = 'gkmDynamicJsonLd';
        ldEl.type = 'application/ld+json';
        document.head.appendChild(ldEl);
      }
      ldEl.textContent = JSON.stringify(jsonLd);
    }
  }

  function openPinterestSave({ url, media, description } = {}) {
    const targetUrl = url || window.location.href;
    const mediaAbs = toAbsolutePublicUrl(media);
    const descClean = String(description || document.title || 'Global Mobilya Özel Tasarım').trim();
    const pinHref = `https://www.pinterest.com/pin/create/button/?url=${encodeURIComponent(targetUrl)}&media=${encodeURIComponent(mediaAbs)}&description=${encodeURIComponent(descClean)}`;
    try {
      window.NOVA_TELEMETRY?.trackEvent?.('pinterest_pin_clicked', { url: targetUrl, media: mediaAbs });
    } catch (_) {}
    window.open(pinHref, '_blank', 'noopener,noreferrer,width=780,height=640');
  }

  window.GKM_SEO = {
    setMeta: setHeadMeta,
    buildImageAlt,
    toAbsolutePublicUrl,
    applyPageSeo,
    openPinterestSave
  };

  function ensureTurnstileScriptLoaded() {
    if (typeof window === 'undefined' || !_turnstileSiteKey) return Promise.resolve(null);
    if (window.turnstile && typeof window.turnstile.render === 'function') {
      return Promise.resolve(window.turnstile);
    }
    if (_turnstileScriptPromise) return _turnstileScriptPromise;
    _turnstileScriptPromise = new Promise((resolve) => {
      window.__gkmOnTurnstileLoad = () => resolve(window.turnstile || null);
      const s = document.createElement('script');
      s.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit&onload=__gkmOnTurnstileLoad';
      s.async = true;
      s.defer = true;
      s.onerror = () => resolve(null);
      document.head.appendChild(s);
      setTimeout(() => resolve(window.turnstile || null), 6000);
    });
    return _turnstileScriptPromise;
  }

  async function mountAllTurnstiles(rootEl = document) {
    if (!_turnstileSiteKey || typeof document === 'undefined') return;
    const api = await ensureTurnstileScriptLoaded();
    if (!api || typeof api.render !== 'function') return;
    const slots = (rootEl || document).querySelectorAll('.gkm-turnstile-slot');
    slots.forEach((slot) => {
      if (_turnstileWidgets.has(slot)) return;
      slot.style.display = 'flex';
      slot.style.justifyContent = 'center';
      slot.style.margin = '10px 0 12px';
      const theme = slot.dataset.theme === 'light' ? 'light' : 'dark';
      try {
        const wid = api.render(slot, {
          sitekey: _turnstileSiteKey,
          theme,
          language: 'tr',
        });
        _turnstileWidgets.set(slot, wid);
      } catch (_) {}
    });
  }

  function getTurnstileToken(formEl = null) {
    if (!_turnstileSiteKey) return '';
    if (formEl) {
      const inp = formEl.querySelector('input[name="cf-turnstile-response"]');
      if (inp && inp.value) return inp.value.trim();
      const slot = formEl.querySelector('.gkm-turnstile-slot');
      if (slot && _turnstileWidgets.has(slot) && window.turnstile?.getResponse) {
        return String(window.turnstile.getResponse(_turnstileWidgets.get(slot)) || '').trim();
      }
    }
    for (const [slot, wid] of _turnstileWidgets.entries()) {
      if (!slot.isConnected) continue;
      if (slot.offsetParent !== null || slot.closest('.open, dialog[open], main')) {
        const tok = window.turnstile?.getResponse ? String(window.turnstile.getResponse(wid) || '').trim() : '';
        if (tok) return tok;
      }
    }
    const anyInp = document.querySelector('input[name="cf-turnstile-response"]');
    return anyInp?.value?.trim() || '';
  }

  function resetAllTurnstiles() {
    if (!window.turnstile?.reset) return;
    for (const wid of _turnstileWidgets.values()) {
      try { window.turnstile.reset(wid); } catch (_) {}
    }
  }

  window.GKM_TURNSTILE = {
    getSiteKey: () => _turnstileSiteKey,
    mountAll: mountAllTurnstiles,
    getToken: getTurnstileToken,
    resetAll: resetAllTurnstiles,
  };

  function normalizeMediaUrl(url, fallback = 'resim/logo.png') {
    if (!url || typeof url !== 'string') return fallback;
    const trimmed = url.trim();
    if (!trimmed) return fallback;
    // Eski Supabase Storage bağlantılarını doğrudan Cloudflare R2 CDN'e (cdn.globalkapakmobilya.com) yönlendir
    const supaMatch = trimmed.match(/\/storage\/v1\/object\/(?:public\/)?media\/(.+)$/i);
    if (supaMatch && supaMatch[1]) {
      return `${R2_CDN_BASE}/${supaMatch[1].replace(/^\/+/, '')}`;
    }
    if (trimmed.startsWith('/r2/')) {
      return `${R2_CDN_BASE}/${trimmed.slice(4).replace(/^\/+/, '')}`;
    }
    const gwMatch = trimmed.match(/^https?:\/\/(?:erp\.globalkapakmobilya\.com|insta-deployment-rho\.vercel\.app)\/r2\/(.+)$/i);
    if (gwMatch && gwMatch[1]) {
      return `${R2_CDN_BASE}/${gwMatch[1].replace(/^\/+/, '')}`;
    }
    if (trimmed.startsWith('http://') || trimmed.startsWith('https://') || trimmed.startsWith('data:') || trimmed.startsWith('blob:')) {
      return trimmed;
    }
    return trimmed.replace(/^\/+/, '');
  }

  async function restSelect(tableAndQuery) {
    const { url, key } = getCredentials();
    if (!url || !key) return null;
    try {
      const res = await fetch(`${url}/rest/v1/${tableAndQuery}`, {
        method: 'GET',
        cache: 'no-store',
        headers: {
          'apikey': key,
          'Authorization': `Bearer ${key}`,
          'Accept': 'application/json'
        }
      });
      if (!res.ok) return null;
      return await res.json();
    } catch (err) {
      console.error('Supabase REST hatası:', err);
      return null;
    }
  }

  async function restInsert(table, body) {
    const { url, key } = getCredentials();
    if (!url || !key) return null;
    try {
      const res = await fetch(`${url}/rest/v1/${table}`, {
        method: 'POST',
        headers: {
          'apikey': key,
          'Authorization': `Bearer ${key}`,
          'Content-Type': 'application/json',
          'Prefer': 'return=representation'
        },
        body: JSON.stringify(body)
      });
      if (!res.ok) {
        const txt = await res.text();
        console.warn('Supabase restInsert rejected:', res.status, txt);
        return null;
      }
      return await res.json();
    } catch (err) {
      console.error('Supabase restInsert error:', err);
      return null;
    }
  }

  // Koleksiyon parçası ve kodu tespit deseni (Modül 2 ve Modül 7 ile %100 uyumlu)
  const PIECE_SLUG_REGEX = /-(?:6-kapili-dolap|5-kapili-dolap|4-kapili-dolap|3-kapili-dolap|komodin|sifonyer|kucuk-kahve-kosesi|orta-kahve-kosesi|buyuk-kahve-kosesi|main-bed|wardrobe|nightstand|dresser|vanity|mirror|bed|dolap|parca|part)-\d+$/i;
  const PIECE_SKU_REGEX = /-(?:P\d+|parca|piece)$/i;

  const COLLECTION_CATEGORIES = [
    'Kahve Köşesi Koleksiyonları',
    'Dolap Koleksiyonları',
    'Yatak Odası Koleksiyonları'
  ];

  function normalizeCollectionCategory(rawCategory = '', title = '') {
    const src = `${rawCategory} ${title}`.toLowerCase();
    if (src.includes('kahve') || src.includes('coffee')) return 'Kahve Köşesi Koleksiyonları';
    if (src.includes('dolap') || src.includes('gardırop') || src.includes('gardirop') || src.includes('wardrobe')) return 'Dolap Koleksiyonları';
    if (src.includes('yatak') || src.includes('bedroom') || src.includes('suite')) return 'Yatak Odası Koleksiyonları';
    return 'Kahve Köşesi Koleksiyonları';
  }

  // Sahte örnek koleksiyonlar tamamen kaldırıldı — yalnızca Modül 7 / Supabase üzerindeki gerçek koleksiyonlar gösterilir.
  const FALLBACK_COLLECTIONS = [];

  function stripPublicPriceFields(obj) {
    if (!obj || typeof obj !== 'object') return obj;
    const clean = { ...obj };
    delete clean.price;
    delete clean.fiyat;
    delete clean.base_price;
    delete clean.sale_price;
    delete clean.quoted_price;
    delete clean.base_m2_price;
    delete clean.unit_price;
    return clean;
  }

  function stripHashtags(raw) {
    return String(raw || '')
      .replace(/(^|\s)#[\p{L}\p{N}_-]+/gu, ' ')
      .replace(/\s{2,}/g, ' ')
      .trim();
  }

  function parseFeaturesList(raw) {
    let arr = [];
    if (Array.isArray(raw)) {
      arr = raw;
    } else if (typeof raw === 'string') {
      const t = raw.trim();
      if (t.startsWith('[') && t.endsWith(']')) {
        try {
          const p = JSON.parse(t);
          if (Array.isArray(p)) arr = p;
        } catch (_) {
          const inner = t.slice(1, -1).trim();
          const m = Array.from(inner.matchAll(/'((?:\\'|[^'])*)'|"((?:\\"|[^"])*)"/g));
          arr = m.length ? m.map(x => (x[1] ?? x[2] ?? '').replace(/\\(['"])/g, '$1')) : t.split(/\r?\n+/);
        }
      } else {
        arr = t.split(/\r?\n+/);
      }
    }
    return arr
      .map(s => stripHashtags(String(s || '').replace(/^[\s•✦\-\*]+/, '')))
      .filter(s => s && s.length > 2 && !/^#/.test(s) && !/\b(membran|\bmdf\b|vakum\s*pres)\b/i.test(s));
  }

  function pickRichDescription(candidates = [], titleHint = '') {
    const tLow = String(titleHint || '').trim().toLowerCase();
    const isShortTitleOnly = (val) => {
      const s = stripHashtags(val);
      if (!s) return true;
      if (/\(\s*[\d\s/x×cm.-]+\s*\)$/i.test(s) && s.length < 75) return true;
      if (tLow && s.toLowerCase().startsWith(tLow) && s.length <= tLow.length + 28) return true;
      return s.length < 32 && !/[.!?…]/.test(s);
    };
    const cleaned = candidates.map(c => stripHashtags(c)).filter(Boolean);
    return cleaned.find(c => !isShortTitleOnly(c) && !/\b(membran|\bmdf\b|vakum\s*pres)\b/i.test(c)) || cleaned[0] || '';
  }

  window.GKM_SUPABASE = {
    normalizeMediaUrl,
    COLLECTION_CATEGORIES,
    normalizeCollectionCategory,
    stripHashtags,
    parseFeaturesList,
    pickRichDescription,

    isConfigured() {
      const { url, key } = getCredentials();
      return !!(url && key);
    },

    /**
     * Modül 7 / Supabase üzerindeki gerçek koleksiyonları alt kategorileriyle getirir.
     */
    async getCollections() {
      // 1. Önce Faz 6 Birleşik B2C & 3D Showroom API'sinden (Modül 7 + Modül 8 .glb + Cloudflare R2) çek
      const unified = await fetchUnifiedB2CPublicCatalog();
      if (unified && Array.isArray(unified.collections) && unified.collections.length > 0) {
        return unified.collections.map(c => {
          const cat = normalizeCollectionCategory(c.category, c.name || c.title || c.slug);
          return {
            ...c,
            category: cat,
            design_story: stripHashtags(c.design_story || '').replace(/\b(18mm\s*E1\s*masif\s*MDF|MDF|membran(?:\s+kapak)?)\b/gi, 'E1 Sertifikalı Ahşap'),
            features: parseFeaturesList(c.features || c.ai_details || []),
            ai_focal_plan: (c.ai_focal_plan && typeof c.ai_focal_plan === 'object') ? c.ai_focal_plan : null,
            hero_image_url: normalizeMediaUrl(c.hero_image_url, 'resim/showroom/luxury_showroom.jpg'),
            model_3d_url: c.model_3d_url ? normalizeMediaUrl(c.model_3d_url, '') : null,
            pieces: (c.pieces || []).map(pc => {
              const rawGallery = Array.isArray(pc.gallery_images)
                ? pc.gallery_images
                : (Array.isArray(pc.galeri) ? pc.galeri : []);
              const primaryUrl = normalizeMediaUrl(pc.image_url, 'resim/logo.png');
              const galleryUrls = [primaryUrl, ...rawGallery.map(g => normalizeMediaUrl(g, '')).filter(Boolean)];
              return stripPublicPriceFields({
                ...pc,
                description: pickRichDescription([pc.description, pc.kisa_aciklama, c.design_story], pc.name || pc.title),
                features: parseFeaturesList(pc.features || pc.ozellikler || c.features || []),
                material: (pc.material && !/membran|mdf|kapak/i.test(pc.material)) ? pc.material : '1. Sınıf E1 Ahşap Gövde & Mimari İşçilik',
                image_url: primaryUrl,
                gallery_images: [...new Set(galleryUrls)],
                model_3d_url: pc.model_3d_url ? normalizeMediaUrl(pc.model_3d_url, '') : null
              });
            })
          };
        });
      }

      // 2. Fallback: doğrudan Supabase site_settings('module7_extended_catalog') & products tablosu
      const [prods, extData] = await Promise.all([
        restSelect('products?select=*&order=created_at.desc'),
        this.getSiteSetting('module7_extended_catalog').catch(() => null)
      ]);
      const allProds = Array.isArray(prods) ? prods : [];
      const prodBySlug = new Map(allProds.map(p => [p.slug, p]));
      const extCols = Array.isArray(extData?.collections) ? extData.collections : [];
      const extLinks = Array.isArray(extData?.collection_products) ? extData.collection_products : [];
      const pMetaMap = (extData?.product_meta && typeof extData.product_meta === 'object') ? extData.product_meta : {};

      if (extCols.length > 0) {
        return extCols.filter(c => c && c.slug && c.is_visible !== false).map(c => {
          const base = prodBySlug.get(c.slug) || {};
          const title = c.title || c.name || base.title || c.slug;
          const colStory = pickRichDescription([c.promo_quote, c.intro_story_text, c.design_story, c.description, base.kisa_aciklama, base.body], title);
          const colFeatures = parseFeaturesList(
            (Array.isArray(c.ai_details) && c.ai_details.length) ? c.ai_details : (c.features || c.ai_focal_plan?.details || base.ozellikler || [])
          );
          const linked = extLinks
            .filter(cp => cp.collection_id === c.slug || cp.collection_id === c.id)
            .map(cp => {
              const pc = prodBySlug.get(cp.product_slug) || {};
              const pcMeta = pMetaMap[cp.product_slug] || {};
              const rawGal = Array.isArray(cp.gallery_images) && cp.gallery_images.length ? cp.gallery_images : (pcMeta.gallery_images || []);
              const imgs = [pc.ana_resim, cp.image_url, ...rawGal, base.ana_resim].map(u => normalizeMediaUrl(u, '')).filter(Boolean);
              const pcTitle = pc.title || cp.title || cp.product_slug;
              return {
                slug: cp.product_slug,
                sku: pc.sku || cp.sku || '',
                name: pcTitle,
                role_in_collection: cp.role_in_collection || pcMeta.role_in_collection || '',
                dimensions: cp.dimensions || pc.body || 'Özel Mimari Ölçü',
                material: '1. Sınıf E1 Ahşap Gövde & Mimari İşçilik',
                description: pickRichDescription([pcMeta.promo_quote, pcMeta.intro_story_text, pcMeta.description, pc.kisa_aciklama, colStory], pcTitle),
                features: parseFeaturesList((Array.isArray(pcMeta.ai_details) && pcMeta.ai_details.length) ? pcMeta.ai_details : (pc.ozellikler || colFeatures)),
                image_url: imgs[0] || 'resim/logo.png',
                gallery_images: [...new Set(imgs)]
              };
            });
          return {
            id: c.slug,
            slug: c.slug,
            name: title,
            category: normalizeCollectionCategory(c.category || base.kategori, title),
            design_story: colStory || 'Modern mimari anlayış ve el işçiliğiyle üretilen seçkin mobilya koleksiyonu.',
            architecture_style: c.category || 'Modern Mimari Tasarım',
            color_palette: Array.isArray(c.color_palette) && c.color_palette.length ? c.color_palette : (base.renkler || []),
            features: colFeatures,
            ai_focal_plan: (c.ai_focal_plan && typeof c.ai_focal_plan === 'object') ? c.ai_focal_plan : null,
            hero_image_url: normalizeMediaUrl(c.hero_image || c.hero_image_url || base.ana_resim, 'resim/showroom/luxury_showroom.jpg'),
            pieces: linked
          };
        });
      }

      const parentSlugs = new Set();
      allProds.forEach(p => {
        if (PIECE_SLUG_REGEX.test(p.slug) || PIECE_SKU_REGEX.test(p.sku || '')) {
          parentSlugs.add(p.slug.replace(PIECE_SLUG_REGEX, ''));
        }
      });

      const dynamicCollections = [];
      parentSlugs.forEach(parentSlug => {
        const parentProd = allProds.find(p => p.slug === parentSlug);
        if (!parentProd) return;
        const pieces = allProds.filter(p => p.slug.startsWith(parentSlug + '-') && p.slug !== parentSlug);
        dynamicCollections.push({
          id: parentSlug,
          slug: parentSlug,
          name: parentProd.title,
          category: normalizeCollectionCategory(parentProd.kategori, parentProd.title),
          design_story: parentProd.kisa_aciklama || parentProd.body || 'Modern mimari anlayışıyla üretilen seçkin koleksiyon.',
          architecture_style: parentProd.kategori || 'Modern Mimari Tasarım',
          color_palette: Array.isArray(parentProd.renkler) ? parentProd.renkler : [],
          hero_image_url: normalizeMediaUrl(parentProd.ana_resim || pieces.find(pc => pc.ana_resim)?.ana_resim, 'resim/showroom/luxury_showroom.jpg'),
          pieces: pieces.map(pc => ({
            name: pc.title,
            dimensions: pc.body || pc.kisa_aciklama || 'Özel Mimari Ölçü',
            material: '1. Sınıf E1 Ahşap Gövde & Mimari İşçilik',
            image_url: normalizeMediaUrl(pc.ana_resim, 'resim/logo.png'),
            slug: pc.slug
          }))
        });
      });

      return dynamicCollections;
    },

    async getCollectionBySlug(slug) {
      if (!slug) return null;
      const all = await this.getCollections();
      return all.find(c => c.slug === slug || c.id === slug || c.slug.startsWith(slug) || slug.startsWith(c.slug)) || null;
    },

    async createQuoteRequest(quoteData) {
      const fallbackRef = 'GM-' + (new Date().getFullYear()) + '-' + Math.floor(1000 + Math.random() * 9000);
      const clerkUser = window.Clerk?.user || null;
      const primaryEmail = clerkUser?.primaryEmailAddress?.emailAddress || quoteData.email || null;
      const fullName = String(quoteData.name || quoteData.full_name || [clerkUser?.firstName, clerkUser?.lastName].filter(Boolean).join(' ') || '').trim();
      const phone = String(quoteData.phone || clerkUser?.phoneNumbers?.[0]?.phoneNumber || '').trim();
      const phoneDigits = phone.replace(/\D/g, '');
      if (!fullName || fullName.length < 2) {
        throw new Error('Lütfen adınızı ve soyadınızı yazınız.');
      }
      if (phoneDigits.length < 10) {
        throw new Error('Lütfen geçerli bir 10 haneli telefon/WhatsApp numarası giriniz (Örn: 05XX XXX XX XX).');
      }
      const collectionName = String(quoteData.collection_id || quoteData.collection_name || '').trim();

      let token = '';
      try {
        if (window.Clerk?.session) {
          token = await window.Clerk.session.getToken();
        }
      } catch (_) {}

      const bodyPayload = {
        full_name: fullName,
        phone,
        email: primaryEmail,
        city: quoteData.city || null,
        source: 'web',
        collection_name: collectionName,
        quote_purpose: quoteData.quote_purpose || '',
        turnstile_token: quoteData.turnstile_token || getTurnstileToken(quoteData.formElement || null),
        product_details: {
          modules: Array.isArray(quoteData.selected_pieces)
            ? quoteData.selected_pieces
            : Array.isArray(quoteData.modules)
            ? quoteData.modules
            : [],
          dimensions: quoteData.dimensions || '',
          finish_color: quoteData.finish_color || '',
          quote_purpose: quoteData.quote_purpose || '',
          marketing_consent: Boolean(quoteData.marketing_consent),
          notes: quoteData.notes || '',
          category: quoteData.category || '',
          page_url: window.location.pathname + window.location.search
        }
      };

      const erpEndpoints = [
        'https://erp.globalkapakmobilya.com/api/b2c-lazy-quote',
        'https://insta-deployment-rho.vercel.app/api/b2c-lazy-quote'
      ];

      let apiResult = null;
      let lastError = '';
      for (const ep of erpEndpoints) {
        try {
          const r = await fetch(ep, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              ...(token ? { Authorization: `Bearer ${token}` } : {})
            },
            body: JSON.stringify(bodyPayload)
          });
          const json = await r.json().catch(() => null);
          if (r.ok && json && json.ok) {
            apiResult = json;
            break;
          }
          if (r.status >= 400 && r.status < 500) {
            resetAllTurnstiles();
            throw new Error(json?.error || 'Lütfen form alanlarını ve güvenlik doğrulamasını kontrol ediniz.');
          }
          if (json && json.error) lastError = json.error;
        } catch (err) {
          if (err && err.message && /doğrulam|telefon|adınızı|kontrol ediniz/i.test(err.message)) {
            throw err;
          }
          lastError = err?.message || '';
        }
      }

      if (!apiResult) {
        resetAllTurnstiles();
        throw new Error(lastError || 'Teklif servisine şu an ulaşılamıyor. Lütfen tekrar deneyin veya WhatsApp üzerinden yazın.');
      }

      const finalRef = apiResult.reference_code || fallbackRef;
      try {
        localStorage.setItem('gkm_last_guest_quote', JSON.stringify({
          name: fullName,
          phone,
          email: primaryEmail || '',
          city: quoteData.city || '',
          ref: finalRef,
          collection: collectionName,
          ts: Date.now()
        }));
      } catch (_) {}
      if (window.NOVA_TELEMETRY?.trackEvent) {
        window.NOVA_TELEMETRY.trackEvent('quote_or_order_submitted', {
          reference_code: finalRef,
          model_name: collectionName || 'Özel Ölçü Mobilya',
          city: quoteData.city || '',
          clerk_user_id: clerkUser?.id || undefined
        });
      }

      return {
        ok: true,
        reference_code: finalRef,
        customer: apiResult.customer || null,
        lead: apiResult.lead || null,
        message: apiResult.message || 'Talebiniz alındı! Teklif durumunuzu dilediğiniz zaman bu telefon numarasıyla giriş yaparak takip edebilirsiniz.'
      };
    },

    getLastGuestQuote() {
      try {
        const raw = localStorage.getItem('gkm_last_guest_quote');
        if (!raw) return null;
        const parsed = JSON.parse(raw);
        if (!parsed || !parsed.ts) return null;
        if (Date.now() - Number(parsed.ts) > 14 * 86400000) return null;
        return parsed;
      } catch (_) {
        return null;
      }
    },

    getCustomerPrefill() {
      const cu = window.Clerk?.user || null;
      const last = this.getLastGuestQuote() || {};
      const clerkName = cu ? [cu.firstName, cu.lastName].filter(Boolean).join(' ').trim() || cu.username || '' : '';
      return {
        name: clerkName || last.name || '',
        phone: cu?.phoneNumbers?.[0]?.phoneNumber || last.phone || '',
        email: cu?.primaryEmailAddress?.emailAddress || last.email || '',
        city: last.city || ''
      };
    },

    copyRefCode(ref, btnEl) {
      if (!ref) return;
      try {
        navigator.clipboard?.writeText(String(ref));
        if (btnEl) {
          const orig = btnEl.textContent;
          btnEl.textContent = '✓ Kopyalandı';
          setTimeout(() => { btnEl.textContent = orig; }, 1800);
        }
      } catch (_) {}
    },

    /**
     * Yalnızca BAĞIMSIZ ürünleri (Portmanto, Dresuar, Tekil Dolap vb.) getirir.
     * Koleksiyon parçaları ve koleksiyon kök kayıtları kesinlikle süzülür.
     */
    async getProducts() {
      const unified = await fetchUnifiedB2CPublicCatalog();
      if (unified && Array.isArray(unified.products)) {
        return unified.products
          .filter(p => p && !PIECE_SLUG_REGEX.test(p.slug) && !PIECE_SKU_REGEX.test(p.sku || '') && p.web_gorunur !== false)
          .map(p => stripPublicPriceFields({
            ...p,
            id: p.slug,
            title: p.title || p.baslik || p.slug,
            kisa_aciklama: pickRichDescription([p.kisa_aciklama, p.description], p.title || p.baslik || p.slug),
            ozellikler: parseFeaturesList(p.ozellikler || p.features || []),
            ana_resim: normalizeMediaUrl(p.ana_resim, 'resim/logo.png')
          }));
      }

      const [data, extData] = await Promise.all([
        restSelect('products?select=*&order=created_at.desc'),
        this.getSiteSetting('module7_extended_catalog').catch(() => null)
      ]);
      if (!Array.isArray(data)) return [];

      const collectionSlugs = new Set(
        (Array.isArray(extData?.collections) ? extData.collections : []).map(c => c?.slug).filter(Boolean)
      );
      const linkedPieceSlugs = new Set(
        (Array.isArray(extData?.collection_products) ? extData.collection_products : []).map(cp => cp?.product_slug).filter(Boolean)
      );

      // Koleksiyon parçalarını ve üst koleksiyon slug'larını tespit et
      const parentSlugs = new Set(collectionSlugs);
      data.forEach(p => {
        if (PIECE_SLUG_REGEX.test(p.slug) || PIECE_SKU_REGEX.test(p.sku || '')) {
          parentSlugs.add(p.slug.replace(PIECE_SLUG_REGEX, ''));
        }
      });

      // Koleksiyon parçası ve koleksiyon olmayan tekil bağımsız ürünler
      const independentOnly = data.filter(p => {
        const isPiece = PIECE_SLUG_REGEX.test(p.slug) || PIECE_SKU_REGEX.test(p.sku || '') || linkedPieceSlugs.has(p.slug) || p.product_type === 'collection_piece';
        const isCollection = parentSlugs.has(p.slug) || p.product_type === 'collection';
        const isVisible = p.web_gorunur !== false;
        return !isPiece && !isCollection && isVisible;
      });

      return independentOnly.map(p => stripPublicPriceFields({
        ...p,
        id: p.slug,
        title: p.title || p.baslik || p.slug,
        ana_resim: normalizeMediaUrl(p.ana_resim, 'resim/logo.png')
      }));
    },

    async getProductBySlug(slug) {
      if (!slug) return null;

      const extractFromUnified = (unified) => {
        let extraMeta = null;
        let parentCol = null;
        if (!unified) return { extraMeta, parentCol };
        const uProd = (unified.products || []).find(p => p && (p.slug === slug || p.id === slug));
        if (uProd) extraMeta = uProd;
        if (!extraMeta && Array.isArray(unified.collections)) {
          for (const col of unified.collections) {
            if (col.slug === slug || col.id === slug) {
              extraMeta = {
                slug: col.slug,
                title: col.name,
                kategori: col.category,
                kisa_aciklama: col.design_story,
                ana_resim: col.hero_image_url,
                renkler: col.color_palette,
                ozellikler: col.features,
                model_3d_url: col.model_3d_url || null,
                model_usdz_url: col.model_usdz_url || null
              };
              parentCol = col;
              break;
            }
            const piece = (col.pieces || []).find(pc => pc && pc.slug === slug);
            if (piece) {
              const pieceGallery = Array.isArray(piece.gallery_images) && piece.gallery_images.length
                ? piece.gallery_images
                : (Array.isArray(piece.galeri) ? piece.galeri : [piece.image_url].filter(Boolean));
              extraMeta = {
                slug: piece.slug,
                sku: piece.sku || '',
                title: piece.name,
                dimensions: piece.dimensions,
                ana_resim: piece.image_url,
                galeri: pieceGallery,
                gallery_images: pieceGallery,
                ozellikler: (Array.isArray(piece.features) && piece.features.length)
                  ? piece.features
                  : (Array.isArray(col.features) ? col.features : []),
                kisa_aciklama: piece.description || col.design_story || '',
                model_3d_url: piece.model_3d_url || col.model_3d_url || null
              };
              parentCol = col;
              break;
            }
          }
        }
        return { extraMeta, parentCol };
      };

      // 1. Önce önbellekli B2C katalogdan kontrol et (sayfa geçişinde ~0ms!)
      const unified = await fetchUnifiedB2CPublicCatalog().catch(() => null);
      let { extraMeta, parentCol } = extractFromUnified(unified);

      // Sadece katalogda yoksa veya ek alan gerekiyorsa canlı Supabase REST sorgusu çalıştır
      let data = null;
      if (!extraMeta) {
        data = await restSelect(`products?select=*&slug=eq.${encodeURIComponent(slug)}&limit=1`);
      }

      const item = (Array.isArray(data) && data.length > 0) ? data[0] : extraMeta;
      if (!item) return null;
      const mergedMainImg = normalizeMediaUrl(item.ana_resim || extraMeta?.ana_resim, 'resim/logo.png');
      const rawGalleries = [
        ...(Array.isArray(item.galeri) ? item.galeri : []),
        ...(Array.isArray(item.gallery_images) ? item.gallery_images : []),
        ...(Array.isArray(extraMeta?.galeri) ? extraMeta.galeri : []),
        ...(Array.isArray(extraMeta?.gallery_images) ? extraMeta.gallery_images : [])
      ].map(g => normalizeMediaUrl(g, '')).filter(Boolean);
      const mergedGallery = [...new Set([mergedMainImg, ...rawGalleries].filter(Boolean))];
      const resolvedTitle = item.title || item.baslik || extraMeta?.title || slug;
      const itemFeats = parseFeaturesList(item.ozellikler || item.features);
      const extraFeats = parseFeaturesList(extraMeta?.ozellikler || extraMeta?.features);
      const parentFeats = parseFeaturesList(parentCol?.features || parentCol?.ai_details);
      const mergedFeatures = itemFeats.length ? itemFeats : (extraFeats.length ? extraFeats : parentFeats);
      const resolvedDesc = pickRichDescription([
        extraMeta?.kisa_aciklama,
        extraMeta?.description,
        item.promo_quote,
        item.intro_story_text,
        item.kisa_aciklama,
        item.description,
        parentCol?.design_story
      ], resolvedTitle);

      return stripPublicPriceFields({
        ...item,
        id: item.slug || slug,
        title: resolvedTitle,
        ana_resim: mergedMainImg,
        galeri: mergedGallery,
        gallery_images: mergedGallery,
        ozellikler: mergedFeatures,
        kisa_aciklama: resolvedDesc,
        dimensions: item.dimensions || item.olculer || extraMeta?.dimensions || '',
        model_3d_url: item.model_3d_url || extraMeta?.model_3d_url || null,
        model_usdz_url: item.model_usdz_url || extraMeta?.model_usdz_url || null,
        parent_collection: parentCol
      });
    },

    async getSuppliers() {
      const data = await restSelect('suppliers?select=*&order=siralama.asc');
      if (!Array.isArray(data)) return null;
      return data.map(s => ({
        ...s,
        logo: normalizeMediaUrl(s.logo, 'resim/logo.png')
      }));
    },

    async getGallery() {
      const data = await restSelect('gallery?select=*&order=siralama.desc');
      if (!Array.isArray(data)) return null;
      return data.map(g => ({
        ...g,
        id: g.slug,
        resim: normalizeMediaUrl(g.resim, 'resim/logo.png')
      }));
    },

    async getBlogs() {
      const data = await restSelect('blogs?select=*&order=tarih.desc');
      if (!Array.isArray(data)) return null;
      return data.map(b => ({
        ...b,
        id: b.slug,
        kapak_resim: normalizeMediaUrl(b.kapak_resim, 'resim/logo.png'),
        pdf_url: b.pdf_url ? normalizeMediaUrl(b.pdf_url, '') : '',
        pdf_page_count: Number(b.pdf_page_count || 0) || 0,
        icerik_tipi: b.icerik_tipi || (b.pdf_url ? 'pdf' : 'yazi')
      }));
    },

    async getBlogBySlug(slug) {
      if (!slug) return null;
      const data = await restSelect(`blogs?select=*&slug=eq.${encodeURIComponent(slug)}&limit=1`);
      if (!Array.isArray(data) || data.length === 0) return null;
      const item = data[0];
      return {
        ...item,
        id: item.slug,
        kapak_resim: normalizeMediaUrl(item.kapak_resim, 'resim/logo.png'),
        pdf_url: item.pdf_url ? normalizeMediaUrl(item.pdf_url, '') : '',
        pdf_page_count: Number(item.pdf_page_count || 0) || 0,
        icerik_tipi: item.icerik_tipi || (item.pdf_url ? 'pdf' : 'yazi')
      };
    },

    async getSiteSetting(key) {
      if (!key) return null;
      const data = await restSelect(`site_settings?select=data&key=eq.${encodeURIComponent(key)}&limit=1`);
      if (!Array.isArray(data) || data.length === 0 || !data[0].data) return null;
      return data[0].data;
    },

    async getCmsBundle(forceFresh = false) {
      if (forceFresh) cachedCmsPromise = null;
      if (!cachedCmsPromise) {
        cachedCmsPromise = (async () => {
          const out = {};
          try {
            const rows = await restSelect(`site_settings?key=in.(${CMS_KEYS.join(',')})&select=key,data`);
            if (Array.isArray(rows)) {
              for (const r of rows) {
                if (r?.key && r.data && typeof r.data === 'object') out[r.key] = r.data;
              }
            }
          } catch (_) {}
          if (Object.keys(out).length) {
            writeSessionCache(CMS_CACHE_KEY, out);
            syncTurnstileFromPayload({ cms: out });
            // Arka planda B2C public env (Turnstile key vb.) senkronizasyonunu tetikle
            fetchUnifiedB2CPublicCatalog(forceFresh).catch(() => {});
            return out;
          }
          const stored = !forceFresh ? readSessionCache(CMS_CACHE_KEY, CACHE_HARD_TTL_MS) : null;
          if (stored?.data) {
            syncTurnstileFromPayload({ cms: stored.data });
            return stored.data;
          }
          const pub = await fetchUnifiedB2CPublicCatalog(forceFresh).catch(() => null);
          if (pub?.cms && typeof pub.cms === 'object' && Object.keys(pub.cms).length) {
            writeSessionCache(CMS_CACHE_KEY, pub.cms);
            syncTurnstileFromPayload(pub);
            return pub.cms;
          }
          return out;
        })();
      }
      return cachedCmsPromise;
    }
  };

  // ==========================================================================
  // ==========================================================================
  // CLERK OPT-IN HESAP SAHİPLENME & MÜŞTERİ TEKLİF PORTALI (/hesabim/tekliflerim)
  // NOT: Hiçbir teklif formu öncesinde login duvarı uygulanmaz! Misafir kullanıcılar
  // Ad Soyad + Telefon + Şehir ile özgürce teklif alabilir (Lazy Register).
  // Dileyen müşteri sonradan Clerk hesabını açıp aynı telefonla taleplerini devralır.
  // ==========================================================================
  const CLERK_PK = 'pk_live_Y2xlcmsuZ2xvYmFsa2FwYWttb2JpbHlhLmNvbSQ';
  const ERP_API_BASES = [
    'https://erp.globalkapakmobilya.com',
    'https://insta-deployment-rho.vercel.app'
  ];
  let clerkLoadPromise = null;

  function normalizeTurkishPhone(rawPhone) {
    if (!rawPhone) return '';
    let digits = String(rawPhone).trim().replace(/\D/g, '');
    if (!digits) return '';
    if (digits.startsWith('00')) digits = digits.slice(2);
    if (digits.length === 10 && digits.startsWith('5')) digits = '90' + digits;
    else if (digits.length === 11 && digits.startsWith('05')) digits = '9' + digits;
    else if (digits.length === 11 && digits.startsWith('0')) digits = '90' + digits.slice(1);
    else if (digits.length === 10) digits = '90' + digits;
    return '+' + digits;
  }

  async function ensureClerkLoaded() {
    if (window.Clerk && window.Clerk.loaded) return window.Clerk;
    if (clerkLoadPromise) return clerkLoadPromise;

    clerkLoadPromise = (async () => {
      const uiSrcs = [
        'https://clerk.globalkapakmobilya.com/npm/@clerk/ui@1/dist/ui.browser.js',
        'https://cdn.jsdelivr.net/npm/@clerk/ui@1/dist/ui.browser.js'
      ];
      for (const uiSrc of uiSrcs) {
        if (window.__internal_ClerkUICtor) break;
        try {
          await new Promise((resolve, reject) => {
            const s = document.createElement('script');
            s.src = uiSrc;
            s.async = true;
            s.crossOrigin = 'anonymous';
            s.onload = resolve;
            s.onerror = reject;
            document.head.appendChild(s);
          });
        } catch (_) {}
      }
      const srcs = [
        'https://clerk.globalkapakmobilya.com/npm/@clerk/clerk-js@6/dist/clerk.browser.js',
        'https://cdn.jsdelivr.net/npm/@clerk/clerk-js@6/dist/clerk.browser.js'
      ];
      for (const src of srcs) {
        if (window.Clerk) break;
        try {
          await new Promise((resolve, reject) => {
            const s = document.createElement('script');
            s.src = src;
            s.async = true;
            s.crossOrigin = 'anonymous';
            s.setAttribute('data-clerk-publishable-key', CLERK_PK);
            s.onload = resolve;
            s.onerror = reject;
            document.head.appendChild(s);
          });
        } catch (_) {}
      }
      if (window.Clerk && !window.Clerk.loaded) {
        await window.Clerk.load({
          publishableKey: CLERK_PK,
          ...(window.__internal_ClerkUICtor ? { ui: { ClerkUI: window.__internal_ClerkUICtor } } : {})
        });
      }
      return window.Clerk || null;
    })();
    return clerkLoadPromise;
  }

  async function callAuthenticatedCustomerApi(path, { method = 'GET', body = null } = {}) {
    const clerk = await ensureClerkLoaded();
    if (!clerk || !clerk.session) {
      throw new Error('Oturum açık değil.');
    }
    const token = await clerk.session.getToken();
    if (!token) {
      throw new Error('Clerk oturum anahtarı alınamadı.');
    }

    let lastErr = '';
    for (const base of ERP_API_BASES) {
      try {
        const res = await fetch(`${base}${path}`, {
          method,
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`
          },
          ...(body !== null ? { body: JSON.stringify(body) } : {})
        });
        const json = await res.json().catch(() => null);
        if (res.ok && json) return json;
        lastErr = json?.error || `HTTP ${res.status}`;
      } catch (e) {
        lastErr = e?.message || 'Ağ hatası';
      }
    }
    throw new Error(lastErr || 'Sunucuya ulaşılamadı.');
  }

  async function claimMyLeadsWithClerk({ phone = '', ref = '' } = {}) {
    return callAuthenticatedCustomerApi('/api/b2c-claim-leads', {
      method: 'POST',
      body: {
        ...(phone ? { phone } : {}),
        ...(ref ? { reference_code: ref } : {})
      }
    });
  }

  async function fetchMyLeads({ phone = '', ref = '' } = {}) {
    const qp = new URLSearchParams();
    if (phone) qp.set('phone', phone);
    if (ref) qp.set('reference_code', ref);
    const qs = qp.toString() ? `?${qp.toString()}` : '';
    return callAuthenticatedCustomerApi(`/api/b2c-my-leads${qs}`, { method: 'GET' });
  }

  async function respondToLeadPrice(leadId, decision) {
    return callAuthenticatedCustomerApi('/api/b2c-my-leads', {
      method: 'PATCH',
      body: { lead_id: leadId, decision }
    });
  }

  async function openCustomerAuthModal({ onAuthenticated, phone = '', ref = '' } = {}) {
    const clerk = await ensureClerkLoaded();
    if (!clerk) return;
    if (clerk.user) {
      const claimed = await claimMyLeadsWithClerk({ phone, ref }).catch(() => null);
      if (typeof onAuthenticated === 'function') onAuthenticated(claimed);
      return;
    }

    let backdrop = document.getElementById('gkm-clerk-virtual-modal');
    if (!backdrop) {
      backdrop = document.createElement('div');
      backdrop.id = 'gkm-clerk-virtual-modal';
      backdrop.style.cssText = 'position:fixed;inset:0;z-index:999999;background:rgba(15,20,28,0.86);backdrop-filter:blur(10px);display:flex;align-items:center;justify-content:center;padding:20px;overflow-y:auto;';
      backdrop.innerHTML = `
        <div style="position:relative;background:#FAF8F4;border-radius:20px;padding:28px 24px 24px;max-width:460px;width:100%;box-shadow:0 30px 90px rgba(8,17,30,0.45);text-align:center;">
          <button type="button" id="gkm-clerk-modal-close" style="position:absolute;top:14px;right:14px;width:34px;height:34px;border-radius:50%;border:1px solid #d5e0ec;background:#f3f7fb;cursor:pointer;font-size:16px;">✕</button>
          <div style="font-size:11px;font-weight:800;letter-spacing:2px;color:#254F78;text-transform:uppercase;margin-bottom:6px;">GLOBAL MOBİLYA • MÜŞTERİ PORTALI</div>
          <h3 style="font-family:'Cormorant Garamond',Georgia,serif;font-size:26px;color:#1e293b;margin:0 0 8px;">Tekliflerinizi Takip Etmek İçin Giriş Yapın</h3>
          <p style="font-size:12.5px;color:#64748b;margin:0 0 18px;line-height:1.55;">
            Talebinizi oluşturduğunuz telefon numarası veya e-posta ile giriş yaptığınızda tüm teklifleriniz hesabınıza otomatik aktarılır.
          </p>
          <div id="gkm-clerk-signin-mount" style="display:flex;justify-content:center;min-height:320px;"></div>
        </div>
      `;
      document.body.appendChild(backdrop);
      document.getElementById('gkm-clerk-modal-close')?.addEventListener('click', () => {
        const mount = document.getElementById('gkm-clerk-signin-mount');
        if (mount && window.Clerk?.unmountSignIn) {
          try { window.Clerk.unmountSignIn(mount); } catch (_) {}
        }
        backdrop.style.display = 'none';
      });
    } else {
      backdrop.style.display = 'flex';
    }

    const mountEl = document.getElementById('gkm-clerk-signin-mount');
    if (mountEl) {
      mountEl.innerHTML = '';
      clerk.mountSignIn(mountEl, { routing: 'virtual' });
      const unsub = clerk.addListener(async ({ user }) => {
        if (user) {
          try { clerk.unmountSignIn(mountEl); } catch (_) {}
          backdrop.style.display = 'none';
          if (typeof unsub === 'function') unsub();
          const claimed = await claimMyLeadsWithClerk({ phone, ref }).catch(() => null);
          if (typeof onAuthenticated === 'function') onAuthenticated(claimed);
        }
      });
    }
  }

  window.GKM_CLERK_PORTAL = {
    ensureClerkLoaded,
    normalizeTurkishPhone,
    openCustomerAuthModal,
    openClaimPopup({ phone = '', ref = '' } = {}) {
      const targetUrl = `/hesabim/tekliflerim?phone=${encodeURIComponent(phone || '')}&ref=${encodeURIComponent(ref || '')}`;
      return openCustomerAuthModal({
        phone,
        ref,
        onAuthenticated: () => {
          window.location.href = targetUrl;
        }
      });
    },
    claimMyLeadsWithClerk,
    fetchMyLeads,
    respondToLeadPrice
  };

  // Geriye dönük uyumluluk için zararsız no-op köprü (login duvarı YOK)
  window.GKM_CLERK_LAZY = {
    ensureClerkLoaded,
    requireSignInForQuote(proceedCallback) {
      if (typeof proceedCallback === 'function') proceedCallback();
    },
    syncB2CCustomerToSupabase: async () => {}
  };

  document.addEventListener('DOMContentLoaded', () => {
    // Sayfada login varsa otomatik arka planda sahiplen (kullanıcıyı engellemeden)
    if (window.location.pathname.includes('/hesabim/')) {
      ensureClerkLoaded().catch(() => null);
    }

    // Turnstile güvenlik anahtarı varsa tüm görünür formlara bağla; yoksa arka planda CMS'ten öğren
    if (_turnstileSiteKey) {
      mountAllTurnstiles(document);
    } else if (document.querySelector('.gkm-turnstile-slot')) {
      window.GKM_SUPABASE?.getCmsBundle?.().then(() => mountAllTurnstiles(document)).catch(() => null);
    }

    // B2C Vitrin PostHog EU + Sentry EU Telemetri Modülünü Otomatik Yükle
    if (!window.__NOVA_TELEMETRY_LOADED__) {
      const ts = document.createElement('script');
      ts.src = '/js/nova-telemetry.js';
      ts.async = true;
      document.head.appendChild(ts);
    }
  });
})();
