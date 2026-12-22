// ============================================================================
// GLOBAL MOBİLYA — KVKK ÇEREZ ONAY YÖNETİCİSİ, TELEMETRİ & REKLAM PİKSELLERİ
// Google Consent Mode v2 + PostHog EU + GA4/Google Ads + Meta Pixel + Pinterest Tag
// ============================================================================

(function () {
  if (window.__NOVA_TELEMETRY_LOADED__) return;
  window.__NOVA_TELEMETRY_LOADED__ = true;

  const POSTHOG_KEY = 'phc_Crdjof4YyydPjfsUo7gSV6FrQRnbVZcY5ov85rfBqQNG';
  const POSTHOG_HOST = 'https://eu.i.posthog.com';
  const SENTRY_B2C_DSN = 'https://bc4bf8cf80c00fed21b340cef7474be4@o4512471153246208.ingest.de.sentry.io/4512471175331920';
  const CONSENT_KEY = 'gkm_cookie_consent_v1';

  // Google Consent Mode v2 varsayılanları (Ziyaretçi tercihine kadar anonim/reddedilmiş)
  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  window.gtag = window.gtag || gtag;
  gtag('consent', 'default', {
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
    analytics_storage: 'denied',
    functionality_storage: 'granted',
    security_storage: 'granted',
    wait_for_update: 500
  });

  function readConsent() {
    try {
      const raw = localStorage.getItem(CONSENT_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== 'object') return null;
      return {
        necessary: true,
        analytics: Boolean(parsed.analytics),
        marketing: Boolean(parsed.marketing),
        updatedAt: Number(parsed.updatedAt || Date.now())
      };
    } catch (_) {
      return null;
    }
  }

  function writeConsent(prefs) {
    const clean = {
      necessary: true,
      analytics: Boolean(prefs?.analytics),
      marketing: Boolean(prefs?.marketing),
      updatedAt: Date.now()
    };
    try {
      localStorage.setItem(CONSENT_KEY, JSON.stringify(clean));
    } catch (_) {}
    return clean;
  }

  let _gaLoadedId = '';
  let _metaLoadedId = '';
  let _pinLoadedId = '';

  function getMarketingIds() {
    const fromCfg = window.GKM_MARKETING_CONFIG || {};
    return {
      gaId: String(fromCfg.ga_measurement_id || window.GKM_GA_ID || '').trim(),
      metaId: String(fromCfg.meta_pixel_id || window.GKM_META_PIXEL_ID || '').trim(),
      pinId: String(fromCfg.pinterest_tag_id || window.GKM_PINTEREST_TAG_ID || '').trim(),
      pinVerify: String(fromCfg.pinterest_domain_verify || '').trim()
    };
  }

  function applyPinterestDomainVerify(code) {
    const clean = String(code || '').trim();
    if (!clean) return;
    let meta = document.querySelector('meta[name="p:domain_verify"]');
    if (!meta) {
      meta = document.createElement('meta');
      meta.setAttribute('name', 'p:domain_verify');
      document.head.appendChild(meta);
    }
    meta.setAttribute('content', clean);
  }

  function loadGoogleAnalytics(gaId) {
    if (!gaId || _gaLoadedId === gaId) return;
    _gaLoadedId = gaId;
    const s = document.createElement('script');
    s.async = true;
    s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gaId)}`;
    document.head.appendChild(s);
    gtag('js', new Date());
    gtag('config', gaId, { anonymize_ip: true });
  }

  function loadMetaPixel(pixelId) {
    if (!pixelId || _metaLoadedId === pixelId) return;
    _metaLoadedId = pixelId;
    !(function (f, b, e, v, n, t, s) {
      if (f.fbq) return;
      n = f.fbq = function () {
        n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments);
      };
      if (!f._fbq) f._fbq = n;
      n.push = n;
      n.loaded = !0;
      n.version = '2.0';
      n.queue = [];
      t = b.createElement(e);
      t.async = !0;
      t.src = v;
      s = b.getElementsByTagName(e)[0];
      s.parentNode.insertBefore(t, s);
    })(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');
    window.fbq('init', pixelId);
    window.fbq('track', 'PageView');
  }

  function loadPinterestTag(tagId) {
    if (!tagId || _pinLoadedId === tagId) return;
    _pinLoadedId = tagId;
    !(function (e) {
      if (!window.pintrk) {
        window.pintrk = function () {
          window.pintrk.queue.push(Array.prototype.slice.call(arguments));
        };
        const n = window.pintrk;
        n.queue = [];
        n.version = '3.0';
        const t = document.createElement('script');
        t.async = !0;
        t.src = e;
        const r = document.getElementsByTagName('script')[0];
        r.parentNode.insertBefore(t, r);
      }
    })('https://s.pinimg.com/ct/core.js');
    window.pintrk('load', tagId);
    window.pintrk('page');
  }

  // ── 1. SENTRY EU (nova-b2c-web hata izleme) ─────────────────────────────
  (function initSentryB2C() {
    const s = document.createElement('script');
    s.src = 'https://browser.sentry-cdn.com/8.33.1/bundle.min.js';
    s.async = true;
    s.crossOrigin = 'anonymous';
    s.onload = () => {
      if (window.Sentry && typeof window.Sentry.init === 'function') {
        window.Sentry.init({
          dsn: SENTRY_B2C_DSN,
          environment: 'production',
          integrations: []
        });
      }
    };
    document.head.appendChild(s);
  })();

  // ── 2. POSTHOG EU ────────────────────────────────────────────────────────
  !(function (t, e) {
    var o, n, p, r;
    e.__SV || (window.posthog = e, e._i = [], e.init = function (i, s, a) {
      function g(t, e) {
        var o = e.split('.');
        2 == o.length && (t = t[o[0]], e = o[1]), t[e] = function () {
          t.push([e].concat(Array.prototype.slice.call(arguments, 0)));
        };
      }
      (p = t.createElement('script')).type = 'text/javascript', p.crossOrigin = 'anonymous', p.async = !0, p.src = s.api_host.replace('.i.posthog.com', '-assets.i.posthog.com') + '/static/array.js', (r = t.getElementsByTagName('script')[0]).parentNode.insertBefore(p, r);
      var u = e;
      for (void 0 !== a ? u = e[a] = [] : a = 'posthog', u.people = u.people || [], u.toString = function (t) {
        var e = 'posthog';
        return 'posthog' !== a && (e += '.' + a), t || (e += ' (stub)'), e;
      }, u.people.toString = function () { return u.toString(1) + '.people (stub)'; }, o = 'init capture register register_once unregister identify alias reset opt_in_capturing opt_out_capturing has_opted_in_capturing has_opted_out_capturing'.split(' '), n = 0; n < o.length; n++) g(u, o[n]);
      e._i.push([i, s, a]);
    }, e.__SV = 1);
  })(document, window.posthog || []);

  const initialConsent = readConsent();
  window.posthog.init(POSTHOG_KEY, {
    api_host: POSTHOG_HOST,
    person_profiles: 'identified_only',
    persistence: initialConsent?.analytics ? 'localStorage+cookie' : 'memory',
    capture_pageview: Boolean(!initialConsent || initialConsent.analytics),
    capture_pageleave: true
  });

  function applyConsentState(consent) {
    const c = consent || { necessary: true, analytics: false, marketing: false };
    gtag('consent', 'update', {
      analytics_storage: c.analytics ? 'granted' : 'denied',
      ad_storage: c.marketing ? 'granted' : 'denied',
      ad_user_data: c.marketing ? 'granted' : 'denied',
      ad_personalization: c.marketing ? 'granted' : 'denied'
    });

    try {
      if (window.posthog) {
        if (c.analytics) window.posthog.opt_in_capturing?.();
        else window.posthog.opt_out_capturing?.();
      }
    } catch (_) {}

    const ids = getMarketingIds();
    applyPinterestDomainVerify(ids.pinVerify);
    if (c.analytics || c.marketing) {
      if (ids.gaId) loadGoogleAnalytics(ids.gaId);
    }
    if (c.marketing) {
      if (ids.metaId) loadMetaPixel(ids.metaId);
      if (ids.pinId) loadPinterestTag(ids.pinId);
    }
  }

  if (initialConsent) {
    applyConsentState(initialConsent);
  }

  // ── 3. KVKK ÇEREZ YÖNETİM ARAYÜZÜ ────────────────────────────────────────
  function ensureCookieBannerStyles() {
    if (document.getElementById('gkmConsentStyles')) return;
    const st = document.createElement('style');
    st.id = 'gkmConsentStyles';
    st.textContent = `
      .gkm-cookie-bar {
        position: fixed;
        left: 20px;
        bottom: 20px;
        z-index: 9992;
        max-width: min(440px, calc(100vw - 104px));
        background: rgba(14, 29, 49, 0.96);
        backdrop-filter: blur(14px);
        -webkit-backdrop-filter: blur(14px);
        border: 1px solid rgba(226, 196, 127, 0.34);
        border-radius: 18px;
        padding: 16px 18px;
        color: #FAF8F4;
        box-shadow: 0 22px 60px rgba(4, 10, 18, 0.62);
        font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif;
        font-size: 12.5px;
        line-height: 1.55;
      }
      .gkm-cookie-title {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        font-size: 13.5px;
        font-weight: 700;
        color: #E2C47F;
        margin-bottom: 6px;
      }
      .gkm-cookie-text a {
        color: #E2C47F;
        text-decoration: underline;
      }
      .gkm-cookie-prefs {
        display: none;
        margin: 12px 0;
        padding: 10px 12px;
        border-radius: 12px;
        background: rgba(255, 255, 255, 0.05);
        border: 1px solid rgba(255, 255, 255, 0.12);
        gap: 8px;
        flex-direction: column;
      }
      .gkm-cookie-prefs.open { display: flex; }
      .gkm-cookie-opt {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
        font-size: 12px;
      }
      .gkm-cookie-opt small {
        display: block;
        color: rgba(235, 241, 247, 0.68);
        font-size: 11px;
      }
      .gkm-cookie-actions {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
        margin-top: 12px;
      }
      .gkm-ck-btn {
        border: 1px solid rgba(255, 255, 255, 0.2);
        background: rgba(255, 255, 255, 0.08);
        color: #FAF8F4;
        padding: 8px 13px;
        border-radius: 999px;
        font-size: 11.5px;
        font-weight: 700;
        cursor: pointer;
        font-family: inherit;
      }
      .gkm-ck-btn.primary {
        background: linear-gradient(135deg, #E2C47F, #C9A45C);
        color: #0E1D31;
        border-color: transparent;
      }
      @media (max-width: 640px) {
        .gkm-cookie-bar {
          left: 12px;
          right: 12px;
          bottom: 12px;
          max-width: none;
          z-index: 10050;
        }
      }
    `;
    document.head.appendChild(st);
  }

  function renderCookieBanner(forceShow = false, expandPrefs = false) {
    if (typeof document === 'undefined' || !document.body) return;
    const saved = readConsent();
    if (saved && !forceShow) return;

    ensureCookieBannerStyles();
    let wrap = document.getElementById('gkmCookieBanner');
    if (!wrap) {
      wrap = document.createElement('div');
      wrap.id = 'gkmCookieBanner';
      wrap.className = 'gkm-cookie-bar';
      wrap.setAttribute('role', 'dialog');
      wrap.setAttribute('aria-label', 'Çerez Tercihleri');
      document.body.appendChild(wrap);
    }

    const curAnalytics = saved ? saved.analytics : true;
    const curMarketing = saved ? saved.marketing : true;

    wrap.innerHTML = `
      <div class="gkm-cookie-title">
        <span>🍪 Çerez &amp; KVKK Gizlilik Tercihleri</span>
        ${saved ? '<button type="button" id="gkmCkClose" style="background:none;border:none;color:rgba(255,255,255,0.7);cursor:pointer;font-size:15px;">✕</button>' : ''}
      </div>
      <div class="gkm-cookie-text">
        Güvenlik ve oturum akışı için zorunlu çerezleri; deneyimi ve ürün önerilerini geliştirmek için izin vermeniz halinde analitik ve pazarlama (Google, Meta, Pinterest) çerezlerini kullanıyoruz.
        <a href="/kvkk-ve-gizlilik">KVKK Aydınlatma Metni</a>
      </div>
      <div class="gkm-cookie-prefs ${expandPrefs ? 'open' : ''}" id="gkmCkPrefsPanel">
        <div class="gkm-cookie-opt">
          <div><strong>Zorunlu &amp; Güvenlik Çerezleri</strong><small>Bot koruması (Turnstile), teklif oturumu ve portal erişimi.</small></div>
          <input type="checkbox" checked disabled>
        </div>
        <label class="gkm-cookie-opt" style="cursor:pointer;">
          <div><strong>Analitik &amp; Performans</strong><small>Sayfa hızı ve popüler mobilya tasarımları ölçümü.</small></div>
          <input type="checkbox" id="gkmCkAnalytics" ${curAnalytics ? 'checked' : ''}>
        </label>
        <label class="gkm-cookie-opt" style="cursor:pointer;">
          <div><strong>Pazarlama, Pinterest &amp; Reklamlar</strong><small>Kişiselleştirilmiş koleksiyon ve kampanya eşleştirme.</small></div>
          <input type="checkbox" id="gkmCkMarketing" ${curMarketing ? 'checked' : ''}>
        </label>
      </div>
      <div class="gkm-cookie-actions">
        <button type="button" class="gkm-ck-btn primary" id="gkmCkAcceptAll">Tümünü Kabul Et</button>
        <button type="button" class="gkm-ck-btn" id="gkmCkOnlyNec">Yalnızca Zorunlular</button>
        <button type="button" class="gkm-ck-btn" id="gkmCkTogglePrefs">${expandPrefs ? 'Seçimi Kaydet' : 'Tercihler'}</button>
      </div>
    `;

    const commitChoice = (analytics, marketing) => {
      const next = writeConsent({ analytics, marketing });
      applyConsentState(next);
      wrap.remove();
    };

    document.getElementById('gkmCkClose')?.addEventListener('click', () => wrap.remove());
    document.getElementById('gkmCkAcceptAll')?.addEventListener('click', () => commitChoice(true, true));
    document.getElementById('gkmCkOnlyNec')?.addEventListener('click', () => commitChoice(false, false));
    document.getElementById('gkmCkTogglePrefs')?.addEventListener('click', () => {
      const panel = document.getElementById('gkmCkPrefsPanel');
      if (panel && !panel.classList.contains('open')) {
        panel.classList.add('open');
        document.getElementById('gkmCkTogglePrefs').textContent = 'Seçimi Kaydet';
        return;
      }
      const an = Boolean(document.getElementById('gkmCkAnalytics')?.checked);
      const mk = Boolean(document.getElementById('gkmCkMarketing')?.checked);
      commitChoice(an, mk);
    });
  }

  window.GKM_CONSENT = {
    getState: readConsent,
    openPreferences: () => renderCookieBanner(true, true),
    refreshMarketingConfig: (cfg) => {
      if (cfg && typeof cfg === 'object') {
        window.GKM_MARKETING_CONFIG = cfg;
        applyPinterestDomainVerify(cfg.pinterest_domain_verify);
        const cur = readConsent();
        if (cur) applyConsentState(cur);
      }
    }
  };

  function getUtmProps() {
    try {
      const p = new URLSearchParams(window.location.search);
      return {
        utm_source: p.get('utm_source') || undefined,
        utm_medium: p.get('utm_medium') || undefined,
        utm_campaign: p.get('utm_campaign') || undefined
      };
    } catch (_) {
      return {};
    }
  }

  function trackEvent(eventName, props = {}) {
    const consent = readConsent();
    try {
      if (window.posthog && typeof window.posthog.capture === 'function' && (!consent || consent.analytics)) {
        window.posthog.capture(eventName, {
          ...getUtmProps(),
          page_type: document.documentElement.dataset.page || window.location.pathname,
          ...props
        });
      }
      if (consent?.analytics || consent?.marketing) {
        if (window.gtag && _gaLoadedId) {
          const gaEvent = eventName === 'quote_or_order_submitted' ? 'generate_lead'
            : (eventName === 'product_viewed' ? 'view_item'
            : (eventName === 'collection_viewed' ? 'view_item_list' : eventName));
          window.gtag('event', gaEvent, props);
        }
      }
      if (consent?.marketing) {
        if (window.fbq && _metaLoadedId) {
          if (eventName === 'quote_or_order_submitted') window.fbq('track', 'Lead', { content_name: props.model_name || '' });
          else if (eventName === 'product_viewed') window.fbq('track', 'ViewContent', { content_name: props.model_name || '' });
        }
        if (window.pintrk && _pinLoadedId) {
          if (eventName === 'quote_or_order_submitted') window.pintrk('track', 'lead', { lead_type: props.model_name || 'Teklif' });
          else if (eventName === 'product_viewed') window.pintrk('track', 'pagevisit', { product_name: props.model_name || '' });
        }
      }
    } catch (_) {}
  }

  function identifyClerkUser(clerkUser) {
    try {
      const consent = readConsent();
      if (consent && !consent.analytics) return;
      if (!clerkUser?.id || !window.posthog?.identify) return;
      const email = clerkUser.primaryEmailAddress?.emailAddress || undefined;
      const name = [clerkUser.firstName, clerkUser.lastName].filter(Boolean).join(' ').trim() || undefined;
      window.posthog.identify(clerkUser.id, { email, name, channel: 'b2c_storefront' });
    } catch (_) {}
  }

  window.NOVA_TELEMETRY = {
    trackEvent,
    identifyClerkUser,
    captureError(err, context = {}) {
      try {
        if (window.Sentry?.captureException) {
          window.Sentry.captureException(err, { extra: context });
        }
      } catch (_) {}
    }
  };

  window.addEventListener('gkm:cms-marketing-ready', (ev) => {
    if (ev?.detail) window.GKM_CONSENT.refreshMarketingConfig(ev.detail);
  });

  // ── 4. OTOMATİK ETKİLEŞİM & ÇEREZ BANNER BAŞLATMA ────────────────────────
  let _telemetryBooted = false;
  function bootTelemetryAndConsent() {
    if (_telemetryBooted) return;
    _telemetryBooted = true;

    setTimeout(() => renderCookieBanner(false, false), 350);

    const pageType = document.documentElement.dataset.page || '';
    const params = new URLSearchParams(window.location.search);
    const slug = params.get('id') || params.get('slug') || params.get('collection') || '';

    if (pageType === 'koleksiyon' || window.location.pathname.includes('koleksiyon')) {
      trackEvent('collection_viewed', {
        collection_slug: slug || 'all_collections',
        model_name: slug || 'Koleksiyonlar Showroom'
      });
    } else if (pageType === 'urun' || window.location.pathname.includes('urun')) {
      setTimeout(() => {
        const title = document.getElementById('prodTitle')?.textContent?.trim() || slug || document.title;
        trackEvent('product_viewed', {
          collection_slug: slug,
          model_name: title
        });
      }, 900);
    }

    document.querySelectorAll('model-viewer, [data-3d-viewer]').forEach(mv => {
      let tracked3d = false;
      const onInteract = () => {
        if (tracked3d) return;
        tracked3d = true;
        trackEvent('3d_model_interacted', {
          model_name: mv.getAttribute('alt') || mv.getAttribute('src') || document.title,
          model_src: mv.getAttribute('src') || ''
        });
      };
      mv.addEventListener('pointerdown', onInteract, { passive: true });
      mv.addEventListener('camera-change', onInteract, { passive: true });
      mv.addEventListener('error', (ev) => {
        window.NOVA_TELEMETRY.captureError(new Error(`3D Model yükleme hatası: ${mv.getAttribute('src') || 'unknown'}`), {
          event: String(ev?.type || 'error')
        });
      });
    });

    document.addEventListener('click', (e) => {
      const btn = e.target.closest('.btn-editorial-cta, .btn-editorial-gold, .nav-cta, [onclick*="openQuote"]');
      if (!btn) return;
      if ((btn.textContent || '').toLowerCase().includes('teklif') || (btn.textContent || '').toLowerCase().includes('fiyat')) {
        trackEvent('quote_modal_opened', {
          model_name: document.getElementById('prodTitle')?.textContent?.trim() || document.title
        });
      }
    });
  }

  // supabase-config.js bu betiği DOMContentLoaded sonrası enjekte edebileceği için readyState kontrol edilir
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootTelemetryAndConsent, { once: true });
  } else {
    bootTelemetryAndConsent();
  }
})();
