/**
 * Global Mobilya — Ana Görsel Üzeri Etkileşimli Koleksiyon Sahnesi (Gemini Konum Verisi)
 * -------------------------------------------------------------------------------------
 * Tüm koleksiyonlarda (Kahve Köşesi, Dolap, Yatak Odası) düşen/ayrılan dekor katmanları
 * yerine doğrudan ana stüdyo fotoğrafını eksiksiz oranıyla sunar; Gemini Vision tarafından
 * belirlenen ünite koordinatlarını piksel-duyarlı tıklanabilir hotspot alanlarına dönüştürür.
 */

import React, { useEffect, useState } from 'https://esm.sh/react@18.3.1';
import { createRoot } from 'https://esm.sh/react-dom@18.3.1/client';
import { AnimatePresence, MotionConfig, motion } from 'https://esm.sh/framer-motion@11.11.17?deps=react@18.3.1,react-dom@18.3.1';
import { resolveCollectionSceneConfig, formatCanonicalPieceTitle } from './heroConfig.js';

const h = React.createElement;
const STAGE_ENTRIES = new Map();
const PRELOADED_URLS = new Set();
let _urunPrefetched = false;
let _collectionsList = [];
let _activeSlug = '';

function preloadDetailIntent(imgUrl = '') {
  if (typeof document === 'undefined') return;
  if (!_urunPrefetched) {
    _urunPrefetched = true;
    try {
      const link = document.createElement('link');
      link.rel = 'prefetch';
      link.href = '/urun';
      link.as = 'document';
      document.head.appendChild(link);
    } catch (_) {}
  }
  if (imgUrl && !PRELOADED_URLS.has(imgUrl) && typeof Image !== 'undefined') {
    PRELOADED_URLS.add(imgUrl);
    try {
      const img = new Image();
      img.decoding = 'async';
      img.src = imgUrl;
    } catch (_) {}
  }
}

function InteractiveHotspotZone({ item, isActive, isDimmed, onActivate, onDeactivate }) {
  const hasLink = Boolean(item.link && item.link !== '#');
  const tagName = hasLink ? 'a' : 'div';
  const props = {
    className: `scase-hotspot-zone${isActive ? ' is-hovered' : ''}${isDimmed ? ' is-dimmed' : ''}`,
    'data-module-id': item.id,
    'aria-label': hasLink ? `${item.label} detaylarını incele` : item.label,
    style: {
      left: `${item.leftPct}%`,
      top: `${item.topPct}%`,
      width: `${item.widthPct}%`,
      height: `${item.heightPct}%`,
      zIndex: isActive ? 48 : 42,
      cursor: hasLink ? 'pointer' : 'default',
    },
    onMouseEnter: () => {
      if (hasLink) preloadDetailIntent(item.pieceImageUrl);
      onActivate(item.id);
    },
    onFocus: () => {
      if (hasLink) preloadDetailIntent(item.pieceImageUrl);
      onActivate(item.id);
    },
    onTouchStart: () => { if (hasLink) preloadDetailIntent(item.pieceImageUrl); },
    onMouseLeave: () => onDeactivate(item.id),
    onBlur: () => onDeactivate(item.id),
    onClick: (e) => e.stopPropagation(),
  };
  if (hasLink) props.href = item.link;

  return h(
    tagName,
    props,
    h('div', { className: 'scase-hotspot-halo', 'aria-hidden': 'true' }),
    h('span', { className: 'scase-pin-beacon', 'aria-hidden': 'true' }),
    h(
      AnimatePresence,
      null,
      isActive
        ? h(
            motion.div,
            {
              key: `tip-${item.id}`,
              className: 'scase-tooltip',
              role: 'tooltip',
              'aria-label': item.label,
              initial: { opacity: 0, y: 8, scale: 0.94 },
              animate: { opacity: 1, y: 0, scale: 1 },
              exit: { opacity: 0, y: 6, scale: 0.94 },
              transition: { duration: 0.2, ease: [0.22, 1, 0.36, 1] },
            },
            h('span', { className: 'scase-tooltip-eyebrow' }, item.eyebrow),
            h('strong', { className: 'scase-tooltip-title' }, item.label),
            item.dimensions ? h('span', { className: 'scase-tooltip-dim' }, item.dimensions) : null,
            hasLink
              ? h('span', { className: 'scase-tooltip-link' }, 'İncelemek için tıklayın →')
              : h('span', { className: 'scase-tooltip-dim', style: { marginTop: '4px' } }, 'Koleksiyon Bütünleyici Parça')
          )
        : null
    )
  );
}

function CollectionShowcaseStage({ scene, collection }) {
  const [hoveredId, setHoveredId] = useState(null);
  const hotspots = scene?.hotspots || [];
  const pieces = Array.isArray(collection?.pieces) ? collection.pieces : [];
  const colName = String(collection?.name || scene?.alt || '').trim();

  useEffect(() => {
    const raf = requestAnimationFrame(() => window.GKM_SYNC_STAGE_WIDTH?.());
    return () => cancelAnimationFrame(raf);
  }, [scene?.heroSrc, hotspots.length, pieces.length]);

  const isPriceLike = (s) => /(?:₺|\bTL\b|\bTRY\b|fiyat)/i.test(String(s || ''));

  // Alt seçici barda görünen parçaları yalnızca gerçek eşleşen hotspot ile ilişkilendir (görselde olmayan parçaya yanlış hotspot bağlama!)
  const dockEntries = pieces.length
    ? pieces.map((pc, idx) => {
        const matchedHotspot = hotspots.find(hp => hp.pieceSlug && hp.pieceSlug === pc.slug) || null;
        const dims = String(pc.dimensions || pc.olcu || '').trim();
        return {
          key: pc.slug || `pc-${idx}`,
          hotspotId: matchedHotspot?.id || null,
          label: formatCanonicalPieceTitle(pc, colName),
          dimensions: dims && dims !== '1' && !isPriceLike(dims) ? dims : '',
          link: pc.slug ? `/urun?id=${encodeURIComponent(pc.slug)}` : '#',
          imageUrl: pc.image_url || scene.heroSrc || '',
        };
      })
    : hotspots.map((hp) => ({
        key: hp.id,
        hotspotId: hp.id,
        label: hp.label,
        dimensions: hp.dimensions && !isPriceLike(hp.dimensions) ? hp.dimensions : '',
        link: hp.link,
        imageUrl: hp.pieceImageUrl || scene.heroSrc || '',
      }));

  return h(
    MotionConfig,
    { reducedMotion: 'never' },
    h(
      'div',
      { className: 'scase-stage-shell' },
      h(
        'div',
        { className: 'scase-stage-viewport' },
        h(
          'div',
          {
            className: 'scase-stage scase-stage-exact',
            onMouseLeave: () => setHoveredId(null),
            onClick: () => setHoveredId(null),
          },
          h('img', {
            src: scene.heroSrc,
            alt: scene.alt || colName,
            className: 'scase-master-photo',
            draggable: false,
            onLoad: () => {
              requestAnimationFrame(() => window.GKM_SYNC_STAGE_WIDTH?.());
            },
            onError: (e) => {
              if (!e.currentTarget.dataset.fbApplied) {
                e.currentTarget.dataset.fbApplied = '1';
                e.currentTarget.src = '/resim/showroom/hero_bergamo.jpg';
              }
            },
          }),
          hotspots.length
            ? h(
                'div',
                { className: 'scase-layer-hotspots', 'aria-label': 'Koleksiyon Ürünleri Etkileşimli Haritası' },
                hotspots.map((hp) =>
                  h(InteractiveHotspotZone, {
                    key: `hot-${hp.id}`,
                    item: hp,
                    isActive: hoveredId === hp.id,
                    isDimmed: Boolean(hoveredId && hoveredId !== hp.id),
                    onActivate: (id) => setHoveredId(id),
                    onDeactivate: (id) => setHoveredId((prev) => (prev === id ? null : prev)),
                  })
                )
              )
            : null
        )
      ),
      dockEntries.length
        ? h(
            'div',
            { className: 'scase-dock-bar', 'aria-label': 'Seri Modülleri Hızlı İnceleme' },
            h('span', { className: 'scase-dock-label' }, `Modüller (${dockEntries.length} Parça):`),
            h(
              'div',
              { className: 'scase-dock-pills' },
              dockEntries.map((de) =>
                h(
                  'a',
                  {
                    key: de.key,
                    href: de.link,
                    className: `scase-dock-pill${de.hotspotId && hoveredId === de.hotspotId ? ' is-active' : ''}`,
                    onMouseEnter: () => {
                      preloadDetailIntent(de.imageUrl);
                      if (de.hotspotId) setHoveredId(de.hotspotId);
                    },
                    onTouchStart: () => preloadDetailIntent(de.imageUrl),
                    onMouseLeave: () => setHoveredId(null),
                  },
                  h('strong', null, de.label),
                  de.dimensions ? h('span', null, de.dimensions) : null,
                  h('em', null, 'Detaya Git →')
                )
              )
            )
          )
        : null
    )
  );
}

function renderEntry(node, entry) {
  entry.root.render(
    h(CollectionShowcaseStage, {
      scene: entry.scene,
      collection: entry.collection,
    })
  );
}

export function mountAllCollectionScenes(collections = [], activeSlug = _activeSlug) {
  _collectionsList = Array.isArray(collections) ? collections : [];
  if (activeSlug !== undefined) _activeSlug = activeSlug;

  for (const [el, entry] of STAGE_ENTRIES.entries()) {
    if (!document.body.contains(el)) {
      entry.root.unmount();
      STAGE_ENTRIES.delete(el);
    }
  }

  const mountNodes = document.querySelectorAll('[data-collection-scene]');
  mountNodes.forEach((node) => {
    const slug = node.getAttribute('data-collection-scene') || '';
    const matchedCol = _collectionsList.find((c) => String(c.slug || '') === slug) || { slug };
    const scene = resolveCollectionSceneConfig(matchedCol);
    if (!scene) return;
    preloadDetailIntent(scene.heroSrc);

    let entry = STAGE_ENTRIES.get(node);
    if (!entry) {
      entry = { root: createRoot(node), scene, collection: matchedCol, slug };
      STAGE_ENTRIES.set(node, entry);
    } else {
      entry.scene = scene;
      entry.collection = matchedCol;
    }
    renderEntry(node, entry);
  });
}

export function activateSceneSlide(slug = '') {
  _activeSlug = slug;
}

export function exitSceneSlide() {}

if (typeof window !== 'undefined') {
  window.GKM_COLLECTION_STAGE = {
    mountAll: mountAllCollectionScenes,
    activateSlide: activateSceneSlide,
    exitSlide: exitSceneSlide,
    resolveScene: resolveCollectionSceneConfig,
  };

  if (Array.isArray(window.__GKM_COLLECTIONS_CACHE)) {
    mountAllCollectionScenes(window.__GKM_COLLECTIONS_CACHE, window.__GKM_ACTIVE_SCENE_SLUG || '');
  }
}
