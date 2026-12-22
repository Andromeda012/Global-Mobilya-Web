/**
 * Global Mobilya — Dinamik Luxury Atelier Footer
 * Tüm sayfalarda bu dosya include edilir, footer ve sabit iletişim araçları otomatik eklenir.
 */

(function () {
  const FOOTER_HTML = `
<footer>
  <div class="footer-cta-banner">
    <div class="footer-cta-inner">
      <div class="footer-cta-text">
        <span class="footer-cta-tag">✦ MİMARİ PROJE & ÖZEL ÖLÇÜ İMALAT</span>
        <h3>Hayalinizdeki Yaşam Alanını Birlikte Üretelim</h3>
        <p>2.000 m² modern üretim tesisimizde, projenize özel ölçü ve ahşap dokusu seçenekleriyle 5 iş gününde teslimat.</p>
      </div>
      <div class="footer-cta-actions">
        <a href="/iletisim.html" class="f-btn-primary">Hemen Teklif Alın →</a>
        <a href="https://wa.me/905050151035" target="_blank" class="f-btn-wa">WhatsApp Hattı</a>
      </div>
    </div>
  </div>
  <div class="footer-grid">
    <div class="footer-brand">
      <div class="f-logo-wrap">
        <img src="/resim/logo.png" alt="Global Mobilya Logo" nopin="nopin" loading="lazy" decoding="async" style="height:76px;width:auto;background:#FFFFFF;padding:8px 12px;border-radius:12px;box-shadow:0 8px 24px rgba(0,0,0,0.25);">
      </div>
      <div class="f-brand-name">Global Mobilya</div>
      <p>Yüksek işçilik standartları, E1 sertifikalı ahşap gövdeler ve modern mimari tasarım anlayışıyla mekanlarınıza zamansız estetik katıyoruz.</p>
      <div class="f-badges">
        <span>🛡️ 5 Yıl Garanti</span>
        <span>🌿 Doğa Dostu Üretim</span>
        <span>⚡ 5 İş Günü Teslimat</span>
      </div>
      <div class="f-socials">
        <a href="https://instagram.com" target="_blank" aria-label="Instagram">
          <svg viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>
        </a>
        <a href="https://facebook.com" target="_blank" aria-label="Facebook">
          <svg viewBox="0 0 24 24"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
        </a>
        <a href="https://wa.me/905050151035" target="_blank" aria-label="WhatsApp">
          <svg viewBox="0 0 24 24"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>
        </a>
      </div>
    </div>
    <div class="footer-col">
      <h4>Kurumsal Menü</h4>
      <a href="/index.html">Ana Sayfa</a>
      <a href="/koleksiyon.html">Koleksiyonlar (Showroom)</a>
      <a href="/galeri.html">Özel Ürünler / Seçki</a>
      <a href="/hakkimizda.html">Hakkımızda</a>
      <a href="/blog.html">Blog &amp; Mimari Rehber</a>
      <a href="/iletisim.html">İletişim</a>
    </div>
    <div class="footer-col">
      <h4>Showroom &amp; Takip</h4>
      <a href="/koleksiyon.html?kategori=kahve-kosesi">Kahve Köşesi Koleksiyonları</a>
      <a href="/koleksiyon.html?kategori=dolap">Dolap Koleksiyonları</a>
      <a href="/koleksiyon.html?kategori=yatak-odasi">Yatak Odası Koleksiyonları</a>
      <a href="/hesabim/tekliflerim">Tekliflerim (Müşteri Portalı)</a>
      <a href="/takip.html">Sipariş Durum Sorgulama</a>
    </div>
    <div class="footer-col">
      <h4>Fabrika & İletişim</h4>
      <a href="tel:05050151035">📞 0 (505) 015 1035</a>
      <a href="mailto:info@globalkapakmobilya.com">✉️ info@globalkapakmobilya.com</a>
      <a href="/iletisim.html">📍 Yalçın Koreş Cad. Bağlar Mah. No:6B<br>Bağcılar / İstanbul, Türkiye</a>
      <div class="f-hours">🕒 Pzt - Cmt: 08:00 – 18:00</div>
    </div>
  </div>
  <div class="footer-bottom">
    <p>© 2026 Global Mobilya — Tüm hakları saklıdır. | <a href="/kvkk-ve-gizlilik" style="color:#DFC793;text-decoration:none;font-weight:600;">KVKK ve Gizlilik</a> | <button type="button" onclick="window.GKM_CONSENT?.openPreferences?.()" style="background:none;border:none;padding:0;color:#DFC793;font:inherit;font-weight:600;cursor:pointer;text-decoration:none;">🍪 Çerez Tercihleri</button></p>
    <div class="f-craft-note">İstanbul Fabrika İmalatı • %100 Yerli & Doğa Dostu Üretim</div>
    <div class="socials" style="display:none"></div>
  </div>
</footer>
`;

  const FOOTER_CSS = `
<style id="footer-dynamic-css">
footer {
  background: linear-gradient(180deg, #102136 0%, #091422 100%) !important;
  padding: 0 40px 32px !important;
  color: #D8E2ED;
  position: relative;
  overflow: hidden;
  border-top: 1px solid rgba(226, 196, 127, 0.22);
}
.footer-cta-banner {
  max-width: 1180px;
  margin: 0 auto 56px;
  padding-top: 52px;
}
.footer-cta-inner {
  background: linear-gradient(135deg, rgba(37, 79, 120, 0.56) 0%, rgba(13, 28, 48, 0.92) 100%);
  border: 1px solid rgba(226, 196, 127, 0.28);
  border-radius: 20px;
  padding: 36px 42px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 30px;
  flex-wrap: wrap;
  backdrop-filter: blur(12px);
  box-shadow: 0 20px 50px rgba(5, 11, 20, 0.38);
}
.footer-cta-tag {
  display: inline-block;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 2.5px;
  color: #E2C47F;
  margin-bottom: 8px;
  font-family: 'Plus Jakarta Sans', 'Montserrat', sans-serif;
}
.footer-cta-text h3 {
  font-family: 'Cormorant Garamond', Georgia, serif !important;
  font-size: 32px !important;
  font-weight: 700 !important;
  color: #FAF8F4 !important;
  margin-bottom: 6px;
  line-height: 1.2;
}
.footer-cta-text p {
  font-size: 14px;
  color: rgba(235, 241, 247, 0.84);
  max-width: 580px;
  line-height: 1.65;
}
.footer-cta-actions {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
}
.f-btn-primary {
  background: linear-gradient(135deg, #2B6294 0%, #1C4266 100%);
  color: #FAF8F4 !important;
  padding: 14px 26px;
  border-radius: 12px;
  font-size: 13px;
  font-weight: 700;
  font-family: 'Plus Jakarta Sans', 'Montserrat', sans-serif;
  text-decoration: none;
  box-shadow: 0 10px 24px rgba(10, 22, 38, 0.42);
  transition: all 0.3s ease;
  border: 1px solid rgba(226, 196, 127, 0.42);
}
.f-btn-primary:hover {
  background: linear-gradient(135deg, #E2C47F 0%, #C9A45C 100%);
  color: #0D1B2E !important;
  transform: translateY(-2px);
}
.f-btn-wa {
  background: #25D366;
  color: #FFFFFF !important;
  border: 1px solid #25D366;
  padding: 14px 22px;
  border-radius: 12px;
  font-size: 13px;
  font-weight: 700;
  text-decoration: none;
  transition: all 0.3s ease;
}
.f-btn-wa:hover {
  background: #1EBE5D;
}
.footer-grid {
  display: grid;
  grid-template-columns: 1.8fr 1fr 1fr 1.2fr;
  gap: 44px;
  max-width: 1180px;
  margin: 0 auto 44px;
}
.f-logo-wrap {
  margin-bottom: 16px;
}
.f-brand-name {
  font-family: 'Cormorant Garamond', Georgia, serif;
  color: #FFFFFF;
  font-size: 24px;
  font-weight: 700;
  letter-spacing: 0.3px;
  margin-bottom: 10px;
}
.footer-brand p {
  font-size: 13.5px;
  color: rgba(216, 226, 237, 0.76);
  line-height: 1.8;
  margin-bottom: 16px;
}
.f-badges {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  margin-bottom: 18px;
}
.f-badges span {
  font-size: 11px;
  font-weight: 600;
  color: #EBF1F7;
  background: rgba(79, 162, 206, 0.16);
  border: 1px solid rgba(124, 194, 230, 0.28);
  padding: 5px 11px;
  border-radius: 30px;
}
.f-socials {
  display: flex;
  gap: 10px;
  margin-top: 6px;
}
.f-socials a {
  width: 38px;
  height: 38px;
  border-radius: 50%;
  border: 1px solid rgba(124, 194, 230, 0.28);
  background: rgba(255, 255, 255, 0.05);
  display: flex;
  align-items: center;
  justify-content: center;
  color: rgba(226, 236, 245, 0.78);
  transition: all 0.25s ease;
}
.f-socials a:hover {
  border-color: #E2C47F;
  background: linear-gradient(135deg, #4FA2CE, #254F78);
  color: #fff;
  transform: translateY(-3px);
}
.f-socials svg {
  width: 16px;
  height: 16px;
  stroke: currentColor;
  fill: none;
  stroke-width: 1.8;
}
.footer-col h4 {
  font-family: 'Plus Jakarta Sans', 'Montserrat', sans-serif;
  font-size: 11.5px;
  font-weight: 700;
  color: #7CC2E6 !important;
  letter-spacing: 2.2px;
  text-transform: uppercase;
  margin-bottom: 18px;
  position: relative;
  padding-bottom: 10px;
}
.footer-col h4::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 0;
  width: 28px;
  height: 2px;
  background: linear-gradient(90deg, #4FA2CE, #E2C47F);
  border-radius: 2px;
}
.footer-col a {
  display: block;
  font-size: 13.5px;
  color: rgba(226, 236, 245, 0.72) !important;
  margin-bottom: 11px;
  transition: all 0.22s ease;
  text-decoration: none;
}
.footer-col a:hover {
  color: #E2C47F !important;
  transform: translateX(4px);
}
.f-hours {
  margin-top: 12px;
  font-size: 12px;
  color: #B4DBF0;
  background: rgba(79, 162, 206, 0.16);
  border: 1px solid rgba(124, 194, 230, 0.28);
  padding: 8px 12px;
  border-radius: 8px;
  display: inline-block;
}
.footer-bottom {
  border-top: 1px solid rgba(124, 194, 230, 0.14);
  padding-top: 24px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  max-width: 1180px;
  margin: 0 auto;
  flex-wrap: wrap;
  gap: 12px;
}
.footer-bottom p, .f-craft-note {
  font-size: 12.5px;
  color: rgba(226, 236, 245, 0.45);
}
/* Sabit Teklif, WhatsApp & Yukarı Çık Butonları */
.wa-concierge-float {
  position: fixed;
  bottom: 26px;
  right: 26px;
  z-index: 9990;
  width: 52px;
  height: 52px;
  padding: 0;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #25D366 0%, #16A34A 100%);
  color: #fff !important;
  box-shadow: 0 12px 30px rgba(37, 211, 102, 0.38);
  text-decoration: none;
  transition: transform 0.3s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.3s ease;
  border: 1px solid rgba(255, 255, 255, 0.34);
}
.wa-concierge-float:hover {
  transform: translateY(-4px) scale(1.06);
  box-shadow: 0 18px 38px rgba(37, 211, 102, 0.52);
}
.wa-concierge-float svg {
  width: 24px;
  height: 24px;
  fill: currentColor;
  flex-shrink: 0;
}
.quote-concierge-float {
  position: fixed;
  bottom: 88px;
  right: 26px;
  z-index: 9991;
  width: 52px;
  height: 52px;
  padding: 0;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #D9B775 0%, #B78A3E 100%);
  color: #1A1612 !important;
  box-shadow: 0 12px 30px rgba(183, 138, 62, 0.42);
  cursor: pointer;
  border: 1px solid rgba(255, 255, 255, 0.45);
  transition: transform 0.3s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.3s ease;
}
.quote-concierge-float:hover {
  transform: translateY(-4px) scale(1.06);
  box-shadow: 0 18px 38px rgba(217, 183, 117, 0.56);
}
.quote-concierge-float svg {
  width: 21px;
  height: 21px;
  stroke: currentColor;
  fill: none;
  stroke-width: 2;
  flex-shrink: 0;
}
.quote-concierge-float:hover svg {
  transform: scale(1.04);
}
.exhibit-concierge-float {
  position: fixed;
  bottom: 150px;
  right: 26px;
  z-index: 9992;
  width: 52px;
  height: 52px;
  padding: 0;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #162840 0%, #0B1626 100%);
  color: #E2C47F !important;
  box-shadow: 0 12px 30px rgba(7, 15, 28, 0.45);
  text-decoration: none;
  cursor: pointer;
  border: 1px solid rgba(226, 196, 127, 0.56);
  transition: transform 0.3s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.3s ease, border-color 0.25s ease;
}
.exhibit-concierge-float:hover {
  transform: translateY(-4px) scale(1.06);
  border-color: #E2C47F;
  box-shadow: 0 18px 38px rgba(10, 22, 38, 0.62);
}
.exhibit-concierge-float svg {
  width: 21px;
  height: 21px;
  stroke: currentColor;
  fill: none;
  stroke-width: 1.9;
  flex-shrink: 0;
}
.fab-float-tooltip {
  position: absolute;
  right: 62px;
  top: 50%;
  transform: translateY(-50%) translateX(8px);
  background: rgba(13, 27, 46, 0.94);
  color: #FAF8F4;
  border: 1px solid rgba(226, 196, 127, 0.4);
  padding: 6px 12px;
  border-radius: 999px;
  font-size: 11.5px;
  font-weight: 700;
  white-space: nowrap;
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.22s ease, transform 0.22s ease;
  box-shadow: 0 8px 20px rgba(6, 14, 24, 0.36);
}
.wa-concierge-float:hover .fab-float-tooltip,
.quote-concierge-float:hover .fab-float-tooltip,
.exhibit-concierge-float:hover .fab-float-tooltip {
  opacity: 1;
  transform: translateY(-50%) translateX(0);
}
.gkm-global-quote-backdrop {
  position: fixed;
  inset: 0;
  z-index: 100350;
  background: rgba(8, 17, 30, 0.84);
  backdrop-filter: blur(10px);
  display: none;
  align-items: center;
  justify-content: center;
  padding: 18px;
  overflow-y: auto;
}
.gkm-global-quote-backdrop.open { display: flex; }
.gkm-global-quote-card {
  position: relative;
  width: 100%;
  max-width: 480px;
  background: #102136;
  color: #FAF8F4;
  border: 1px solid rgba(226, 196, 127, 0.35);
  border-radius: 22px;
  padding: 30px 26px 26px;
  box-shadow: 0 30px 80px rgba(5, 11, 20, 0.72);
  font-family: 'Manrope', 'Plus Jakarta Sans', sans-serif;
}
.gkm-gq-close {
  position: absolute;
  top: 14px;
  right: 14px;
  width: 34px;
  height: 34px;
  border-radius: 50%;
  background: rgba(255,255,255,0.08);
  border: 1px solid rgba(255,255,255,0.18);
  color: #fff;
  font-size: 16px;
  cursor: pointer;
}
.gkm-gq-input {
  width: 100%;
  padding: 11px 14px;
  border-radius: 10px;
  border: 1px solid rgba(124, 194, 230, 0.24);
  background: rgba(9, 19, 33, 0.78);
  color: #fff;
  font-size: 13.5px;
  margin-bottom: 10px;
  font-family: inherit;
}
.gkm-gq-input:focus { outline: none; border-color: #E2C47F; }
.gkm-gq-submit {
  width: 100%;
  padding: 13px 18px;
  border: none;
  border-radius: 12px;
  background: linear-gradient(135deg, #E2C47F, #C9A45C);
  color: #0D1B2E;
  font-weight: 800;
  font-size: 14px;
  cursor: pointer;
}
.scroll-top-lux {
  position: fixed;
  bottom: 212px;
  right: 30px;
  z-index: 9989;
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background: rgba(14, 29, 49, 0.88);
  backdrop-filter: blur(12px);
  color: #E2C47F;
  border: 1px solid rgba(226, 196, 127, 0.38);
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  box-shadow: 0 10px 26px rgba(6, 14, 24, 0.36);
  opacity: 0;
  visibility: hidden;
  transform: translateY(12px);
  transition: all 0.35s cubic-bezier(0.16, 1, 0.3, 1);
}
.scroll-top-lux.visible {
  opacity: 1;
  visibility: visible;
  transform: translateY(0);
}
.scroll-top-lux:hover {
  background: #254F78;
  border-color: #E2C47F;
  color: #FAF8F4;
  transform: translateY(-3px);
}
@media(max-width:1024px){
  .footer-grid{grid-template-columns:repeat(2,1fr);}
  .footer-cta-inner{padding:28px;}
}
@media(max-width:600px){
  footer{padding:0 20px 24px !important;}
  .footer-grid{grid-template-columns:1fr;gap:28px;}
  .footer-cta-inner{padding:24px 20px;text-align:center;justify-content:center;}
  .footer-cta-text h3{font-size:25px !important;}
  .wa-concierge-float span{display:none;}
  .wa-concierge-float{padding:14px;border-radius:50%;}
}
</style>
`;

  if (!document.getElementById('footer-dynamic-css')) {
    document.head.insertAdjacentHTML('beforeend', FOOTER_CSS);
  }

  const existing = document.querySelector('footer');
  if (existing) {
    existing.outerHTML = FOOTER_HTML;
  } else {
    document.body.insertAdjacentHTML('beforeend', FOOTER_HTML);
  }

  if (!document.querySelector('.wa-concierge-float') && !document.querySelector('.whatsapp-float')) {
    const floatHTML = `
      <a href="/koleksiyon.html?tur=1" class="exhibit-concierge-float" id="gkmTourFabBtn" aria-label="Gezmeye Başla" title="Otomatik Showroom Turu">
        <span class="fab-float-tooltip">Gezmeye Başla</span>
        <svg viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round"><polygon points="6 4 20 12 6 20 6 4"/></svg>
      </a>
      <button type="button" class="quote-concierge-float" id="gkmQuoteFabBtn" aria-label="Hızlı Teklif Al" title="Özel Ölçü Teklifi Al">
        <span class="fab-float-tooltip">Özel Ölçü Teklifi Al</span>
        <svg viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>
      </button>
      <a href="https://wa.me/905050151035" class="wa-concierge-float" target="_blank" rel="noopener" title="WhatsApp ile Hızlı Teklif" aria-label="WhatsApp ile Hızlı Teklif">
        <span class="fab-float-tooltip">WhatsApp Hattı</span>
        <svg viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
      </a>
      <button class="scroll-top-lux" id="scrollTopLux" onclick="window.scrollTo({top:0,behavior:'smooth'})" aria-label="Yukarı çık">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M18 15l-6-6-6 6"/></svg>
      </button>
      <div class="gkm-global-quote-backdrop" id="gkmGlobalQuoteModal">
        <div class="gkm-global-quote-card" role="dialog" aria-modal="true" aria-label="Özel Ölçü Teklif Formu">
          <button type="button" class="gkm-gq-close" id="gkmGqClose" aria-label="Kapat">✕</button>
          <div style="font-size:10.5px;font-weight:700;letter-spacing:0.18em;text-transform:uppercase;color:#DFC793;margin-bottom:4px;">Mimari Atölye Konsiyerj</div>
          <h3 style="font-family:'Cormorant Garamond',Georgia,serif;font-size:28px;font-weight:600;color:#fff;margin-bottom:6px;">Özel Ölçü &amp; Teklif Talebi</h3>
          <p style="font-size:13px;color:rgba(247,245,240,0.72);margin-bottom:16px;line-height:1.55;">İstediğiniz koleksiyon veya ölçüyü yazın; aynı gün net üretici teklifini iletelim.</p>
          <div id="gkmGqSuccess" style="display:none;padding:18px;border-radius:14px;background:rgba(16,185,129,0.14);border:1px solid rgba(52,211,153,0.45);text-align:center;">
            <div style="font-size:24px;color:#DFC793;margin-bottom:4px;">✦</div>
            <strong style="color:#6ee7b7;display:block;margin-bottom:6px;">Teklif Talebiniz Alındı</strong>
            <div id="gkmGqRef" style="font-size:15px;font-weight:800;color:#fff;margin-bottom:10px;"></div>
            <div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap;">
              <button type="button" id="gkmGqClaimBtn" style="display:inline-block;padding:9px 16px;border-radius:999px;border:none;cursor:pointer;background:linear-gradient(135deg,#DFC793,#C5A059);color:#16110D;font-size:12.5px;font-weight:700;">🔐 Tek Tıkla Hesaba Bağla</button>
              <a id="gkmGqTrackLink" href="/hesabim/tekliflerim" style="display:inline-block;padding:9px 16px;border-radius:999px;border:1px solid rgba(226,196,127,0.45);color:#FAF8F4;font-size:12.5px;font-weight:600;text-decoration:none;">Portalda Gör →</a>
            </div>
          </div>
          <form id="gkmGqForm">
            <input type="text" id="gkmGqName" class="gkm-gq-input" required placeholder="Adınız Soyadınız *">
            <input type="tel" id="gkmGqPhone" class="gkm-gq-input" required placeholder="Telefon / WhatsApp (05XX...) *">
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
              <input type="email" id="gkmGqEmail" class="gkm-gq-input" placeholder="E-posta (Teklif & kampanya)">
              <input type="text" id="gkmGqCity" class="gkm-gq-input" placeholder="İl / İlçe">
            </div>
            <select id="gkmGqPurpose" class="gkm-gq-input" style="cursor:pointer;">
              <option value="Özel Ölçü & Mimari Keşif">Amaç: Özel Ölçü &amp; Mimari Keşif</option>
              <option value="Standart Koleksiyon Teklifi">Amaç: Standart Koleksiyon Teklifi</option>
              <option value="Proje / Toplu Alım">Amaç: Proje / Toplu Alım</option>
              <option value="Malzeme & Renk Danışmanlığı">Amaç: Malzeme &amp; Renk Danışmanlığı</option>
            </select>
            <input type="text" id="gkmGqModel" class="gkm-gq-input" placeholder="İlgilendiğiniz Koleksiyon / Ürün (Örn. Bergamo Kahve Köşesi)">
            <textarea id="gkmGqNotes" rows="2" class="gkm-gq-input" style="resize:vertical;" placeholder="Ölçü, renk veya talebinize dair notunuz..."></textarea>
            <label style="display:flex;align-items:flex-start;gap:8px;font-size:11.5px;color:rgba(247,245,240,0.72);margin-bottom:10px;cursor:pointer;text-align:left;line-height:1.45;">
              <input type="checkbox" id="gkmGqConsent" checked style="margin-top:2px;accent-color:#DFC793;">
              <span>Yeni koleksiyonlar, özel fiyatlar ve kampanyalar hakkında e-posta/SMS ile bilgilendirilmek istiyorum (<a href="/kvkk-ve-gizlilik" target="_blank" style="color:#DFC793;">KVKK</a>).</span>
            </label>
            <div class="gkm-turnstile-slot" data-theme="dark"></div>
            <button type="submit" id="gkmGqSubmit" class="gkm-gq-submit">✦ Teklif Talebini İlet →</button>
          </form>
        </div>
      </div>
    `;
    document.body.insertAdjacentHTML('beforeend', floatHTML);
    window.addEventListener('scroll', function() {
      const btn = document.getElementById('scrollTopLux');
      if (btn) btn.classList.toggle('visible', window.scrollY > 360);
    }, { passive: true });

    const gqModal = document.getElementById('gkmGlobalQuoteModal');
    const gqForm = document.getElementById('gkmGqForm');
    const gqSuccess = document.getElementById('gkmGqSuccess');
    const openGlobalQuote = (prefillTitle = '') => {
      const tourIsOpen = document.documentElement.classList.contains('gkm-tour-open');
      if (!tourIsOpen && typeof window.openQuoteModal === 'function' && document.getElementById('prodQuoteModal')) {
        window.openQuoteModal();
        return;
      }
      if (!gqModal) return;
      const pre = window.GKM_SUPABASE?.getCustomerPrefill?.() || {};
      const nEl = document.getElementById('gkmGqName');
      const pEl = document.getElementById('gkmGqPhone');
      const eEl = document.getElementById('gkmGqEmail');
      const cEl = document.getElementById('gkmGqCity');
      const mEl = document.getElementById('gkmGqModel');
      if (nEl && !nEl.value && pre.name) nEl.value = pre.name;
      if (pEl && !pEl.value && pre.phone) pEl.value = pre.phone;
      if (eEl && !eEl.value && pre.email) eEl.value = pre.email;
      if (cEl && !cEl.value && pre.city) cEl.value = pre.city;
      if (mEl) {
        if (typeof prefillTitle === 'string' && prefillTitle.trim()) {
          mEl.value = prefillTitle.trim();
        } else if (!mEl.value) {
          const hTitle = document.getElementById('prodTitle')?.textContent || document.querySelector('.cam-col-slide.is-current .stage-title')?.textContent || '';
          if (hTitle && !hTitle.includes('Yükleniyor')) mEl.value = hTitle.trim();
        }
      }
      if (gqForm) gqForm.style.display = 'block';
      if (gqSuccess) gqSuccess.style.display = 'none';
      gqModal.classList.add('open');
      window.GKM_TURNSTILE?.mountAll?.(gqModal);
    };
    window.GKM_OPEN_GLOBAL_QUOTE = openGlobalQuote;
    document.getElementById('gkmTourFabBtn')?.addEventListener('click', (ev) => {
      if (ev.metaKey || ev.ctrlKey || ev.shiftKey || ev.altKey) return;
      ev.preventDefault();
      if (document.getElementById('gkmLaunchCurtain')) return;
      const curtain = document.createElement('div');
      curtain.id = 'gkmLaunchCurtain';
      curtain.style.cssText = 'position:fixed;inset:0;z-index:99999;background:radial-gradient(circle at 50% 44%, rgba(20,38,64,0.96) 0%, #050A12 72%);opacity:0;transition:opacity 0.56s cubic-bezier(0.22,1,0.36,1);pointer-events:all;';
      document.body.appendChild(curtain);
      requestAnimationFrame(() => { curtain.style.opacity = '1'; });
      try { sessionStorage.setItem('gkm_tour_dark_handoff', String(Date.now())); } catch (_) {}
      setTimeout(() => { window.location.href = '/koleksiyon.html?tur=1'; }, 560);
    });
    document.getElementById('gkmQuoteFabBtn')?.addEventListener('click', () => openGlobalQuote());
    document.getElementById('gkmGqClose')?.addEventListener('click', () => gqModal?.classList.remove('open'));
    gqModal?.addEventListener('click', (e) => { if (e.target === gqModal) gqModal.classList.remove('open'); });
    gqForm?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const subBtn = document.getElementById('gkmGqSubmit');
      if (subBtn) { subBtn.disabled = true; subBtn.textContent = 'Gönderiliyor...'; }
      try {
        const name = document.getElementById('gkmGqName').value.trim();
        const phone = document.getElementById('gkmGqPhone').value.trim();
        const email = document.getElementById('gkmGqEmail')?.value?.trim() || '';
        const city = document.getElementById('gkmGqCity')?.value?.trim() || '';
        const purpose = document.getElementById('gkmGqPurpose')?.value || 'Özel Ölçü & Mimari Keşif';
        const consent = Boolean(document.getElementById('gkmGqConsent')?.checked);
        const model = document.getElementById('gkmGqModel').value.trim() || 'Genel Mobilya Teklifi';
        const notes = document.getElementById('gkmGqNotes').value.trim();
        let ref = '';
        if (window.GKM_SUPABASE?.createQuoteRequest) {
          const res = await window.GKM_SUPABASE.createQuoteRequest({ name, phone, email, city, collection_id: model, quote_purpose: purpose, marketing_consent: consent, formElement: gqForm, notes });
          ref = res?.reference_code || '';
        }
        document.getElementById('gkmGqRef').textContent = ref ? `Referans: ${ref}` : 'Talebiniz İletildi';
        document.getElementById('gkmGqTrackLink').href = `/hesabim/tekliflerim?phone=${encodeURIComponent(phone)}&ref=${encodeURIComponent(ref)}`;
        const claimBtn = document.getElementById('gkmGqClaimBtn');
        if (claimBtn) {
          claimBtn.onclick = () => {
            gqModal?.classList.remove('open');
            window.GKM_CLERK_PORTAL?.openClaimPopup?.({ phone, ref });
          };
        }
        if (gqForm) gqForm.style.display = 'none';
        if (gqSuccess) gqSuccess.style.display = 'block';
      } catch (err) {
        alert(err?.message || 'Lütfen Ad Soyad ve geçerli bir telefon numarası girin.');
      } finally {
        if (subBtn) { subBtn.disabled = false; subBtn.textContent = '✦ Teklif Talebini İlet →'; }
      }
    });
  }

  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('footer .footer-col a').forEach(link => {
    if (link.getAttribute('href') === currentPage) {
      link.style.color = '#7CC2E6';
      link.style.fontWeight = '700';
    }
  });

  (async function hydrateFooterFromCms() {
    try {
      const cms = await window.GKM_SUPABASE?.getCmsBundle?.();
      const g = cms?.genel;
      if (!g) return;

      const safe = (v) => v && !/(membran|\bmdf\b|kapak\s*üret)/i.test(String(v));
      if (g.firma?.logo && window.GKM_SUPABASE?.normalizeMediaUrl) {
        const lu = window.GKM_SUPABASE.normalizeMediaUrl(g.firma.logo, '/resim/logo.png');
        const finalLogo = lu.startsWith('http') || lu.startsWith('/') || lu.startsWith('data:') ? lu : '/' + lu;
        document.querySelectorAll('footer .f-logo-wrap img').forEach(im => { im.src = finalLogo; });
      }
      if (safe(g.firma?.ad)) {
        const bn = document.querySelector('footer .f-brand-name');
        if (bn) bn.textContent = g.firma.ad;
      }
      if (safe(g.footer?.tanitim_metni)) {
        const bp = document.querySelector('footer .footer-brand > p');
        if (bp) bp.textContent = g.footer.tanitim_metni;
      }
      if (g.footer) {
        const ctaTag = document.querySelector('footer .footer-cta-tag');
        const ctaH = document.querySelector('footer .footer-cta-text h3');
        const ctaP = document.querySelector('footer .footer-cta-text p');
        const ctaBtn = document.querySelector('footer .f-btn-primary');
        if (ctaTag && safe(g.footer.cta_tag)) ctaTag.textContent = g.footer.cta_tag;
        if (ctaH && safe(g.footer.cta_title)) ctaH.textContent = g.footer.cta_title;
        if (ctaP && safe(g.footer.cta_desc)) ctaP.textContent = g.footer.cta_desc;
        if (ctaBtn && safe(g.footer.cta_btn_text)) ctaBtn.textContent = g.footer.cta_btn_text;

        const badges = document.querySelectorAll('footer .f-badges span');
        if (badges[0] && safe(g.footer.badge_1)) badges[0].textContent = g.footer.badge_1;
        if (badges[1] && safe(g.footer.badge_2)) badges[1].textContent = g.footer.badge_2;
        if (badges[2] && safe(g.footer.badge_3)) badges[2].textContent = g.footer.badge_3;

        const craftNote = document.querySelector('footer .f-craft-note');
        if (craftNote && safe(g.footer.craft_note)) craftNote.textContent = g.footer.craft_note;
      }
      if (g.iletisim) {
        const tel = g.iletisim.telefon;
        const wa = String(g.iletisim.whatsapp || '').replace(/\D/g, '');
        const email = g.iletisim.email;
        const adres = g.iletisim.adres;
        const saat = g.iletisim.calisma_saatleri;
        if (tel) {
          document.querySelectorAll('footer a[href^="tel:"]').forEach(a => {
            a.href = 'tel:' + tel.replace(/\s+/g, '');
            a.textContent = '📞 ' + tel;
          });
        }
        if (email) {
          document.querySelectorAll('footer a[href^="mailto:"]').forEach(a => {
            a.href = 'mailto:' + email;
            a.textContent = '✉️ ' + email;
          });
        }
        if (wa) {
          document.querySelectorAll('a[href*="wa.me"]').forEach(a => {
            const qIdx = a.href.indexOf('?');
            a.href = 'https://wa.me/' + wa + (qIdx >= 0 ? a.href.slice(qIdx) : '');
          });
        }
        if (adres) {
          const adEl = document.querySelector('footer .footer-col a[href*="iletisim.html"]');
          if (adEl) adEl.textContent = '📍 ' + adres;
        }
        if (saat) {
          const hrEl = document.querySelector('footer .f-hours');
          if (hrEl) hrEl.textContent = '🕒 ' + saat;
        }
      }
      if (g.sosyal_medya) {
        const ig = document.querySelector('footer .f-socials a[aria-label="Instagram"]');
        const fb = document.querySelector('footer .f-socials a[aria-label="Facebook"]');
        if (ig && g.sosyal_medya.instagram) ig.href = g.sosyal_medya.instagram;
        if (fb && g.sosyal_medya.facebook) fb.href = g.sosyal_medya.facebook;
      }
    } catch (_) {}
  })();
})();
