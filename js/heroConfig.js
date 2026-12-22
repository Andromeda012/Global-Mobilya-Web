/**
 * Global Mobilya — Koleksiyon Şehir / Koordinat / Atmosfer & Etkileşimli Sahne Kayıt Defteri
 * -------------------------------------------------------------------------------------------
 * `collectionsConfig`: Şehir adı, ülke, koordinatlar ve aurora renk tonlarını sağlar;
 * `SkyElevatorTransition` ve `koleksiyon.html` doğrudan buradan beslenir.
 */

export const collectionsConfig = {
  bergamo: {
    key: 'bergamo',
    city: 'BERGAMO',
    country: 'İTALYA',
    coords: '45.6983° K, 9.6773° D',
    aurora: {
      base: '#231309',
      c1: '#F59E0B',
      c2: '#EA580C',
      c3: '#FBBF24',
      c4: '#B45309',
      accent: '#F6C86E',
      swatches: ['#543C24', '#8E765E', '#CC9C3C', '#E4DAD0'],
    },
  },
  lahey: {
    key: 'lahey',
    city: 'LAHEY',
    country: 'HOLLANDA',
    coords: '52.0705° K, 4.3007° D',
    aurora: {
      base: '#0B241D',
      c1: '#10B981',
      c2: '#FACC15',
      c3: '#06B6D4',
      c4: '#84CC16',
      accent: '#9AE6B4',
      swatches: ['#6C6C54', '#84846C', '#CCB484', '#EFE9DF'],
    },
  },
  marsilya: {
    key: 'marsilya',
    city: 'MARSİLYA',
    country: 'FRANSA',
    coords: '43.2965° K, 5.3698° D',
    aurora: {
      base: '#081F37',
      c1: '#0EA5E9',
      c2: '#FACC15',
      c3: '#2563EB',
      c4: '#FBBF24',
      accent: '#FDE047',
      swatches: ['#1E88E5', '#FACC15', '#6C543C', '#F3EFEA'],
    },
  },
  palermo: {
    key: 'palermo',
    city: 'PALERMO',
    country: 'SİCİLYA / İTALYA',
    coords: '38.1157° K, 13.3615° D',
    aurora: {
      base: '#281014',
      c1: '#F97316',
      c2: '#FBBF24',
      c3: '#14B8A6',
      c4: '#F43F5E',
      accent: '#FDBA74',
      swatches: ['#6C543C', '#B49C84', '#CC843C', '#E9DFD7'],
    },
  },
  toronto: {
    key: 'toronto',
    city: 'TORONTO',
    country: 'KANADA',
    coords: '43.6532° K, 79.3832° B',
    aurora: {
      base: '#0A162B',
      c1: '#3B82F6',
      c2: '#06B6D4',
      c3: '#EAB308',
      c4: '#8B5CF6',
      accent: '#93C5FD',
      swatches: ['#543C3C', '#848484', '#B4B4B4', '#B48424'],
    },
  },
  troyes: {
    key: 'troyes',
    city: 'TROYES',
    country: 'FRANSA',
    coords: '48.2973° K, 4.0744° D',
    aurora: {
      base: '#270D19',
      c1: '#E11D48',
      c2: '#F59E0B',
      c3: '#D946EF',
      c4: '#EA580C',
      accent: '#FDA4AF',
      swatches: ['#3C2424', '#6C543C', '#9C5424', '#B48454'],
    },
  },
  bohem: {
    key: 'bohem',
    city: 'BOHEM ATÖLYE',
    country: 'EGE & AKDENİZ',
    coords: '38.4237° K, 27.1428° D',
    aurora: {
      base: '#231024',
      c1: '#EC4899',
      c2: '#14B8A6',
      c3: '#F59E0B',
      c4: '#A855F7',
      accent: '#F9A8D4',
      swatches: ['#242424', '#543C3C', '#6C5454', '#B49C9C'],
    },
  },
  fallback: {
    key: 'fallback',
    city: 'İSTANBUL ATÖLYE',
    country: 'TÜRKİYE',
    coords: '41.0082° K, 28.9784° D',
    aurora: {
      base: '#0D1B2E',
      c1: '#4FA2CE',
      c2: '#C9A45C',
      c3: '#254F78',
      c4: '#E2C47F',
      accent: '#E2C47F',
      swatches: ['#15253A', '#4FA2CE', '#C9A45C', '#FAF8F4'],
    },
  },
};

export const BERGAMO_SCENE_CONFIG = {
  id: 'bergamo-interactive-scene-v4',
  collectionSlugMatch: 'bergamo',
  stageAspectRatio: '1024 / 571',
  background: {
    src: '/hero/bg.jpg',
    alt: 'Bergamo Kahve Köşesi Tuğla ve Sıva Duvarlı Showroom Mekânı',
    initialScale: 1.05,
    targetScale: 1.0,
    entranceDurationSec: 1.5,
  },
  finalMaster: {
    src: '/hero/bergamo-final.jpg',
    alt: 'Bergamo Kahve Köşesi Tam Kompozit Stüdyo Sahnesi',
    revealDelaySec: 1.48,
    fadeDurationSec: 0.56,
  },
  modules: [
    {
      id: 'bergamo-orta-sol',
      pieceSlugHint: 'orta-kahve-kosesi',
      src: '/hero/bergamo-sol-drop.png',
      alt: 'Bergamo Orta Boy Tek Vitrinli Kahve Köşesi Modülü',
      leftPct: 16.80,
      bottomPct: 13.13,
      widthPct: 21.48,
      heightPct: 70.23,
      aspectRatio: '220 / 401',
      zIndex: 21,
      entranceY: -210,
      entranceDelaySec: 0.04,
      entranceDurationSec: 0.88,
      eyebrow: 'Tek Vitrinli Modül',
      label: 'Orta Boy Modül',
      dimensions: '120 / 200 / 45',
      link: '/urun?id=bergamo-kahve-kosesi-61kf-orta-kahve-kosesi-2',
    },
    {
      id: 'bergamo-kucuk-merkez',
      pieceSlugHint: 'kucuk-kahve-kosesi',
      src: '/hero/bergamo-orta-drop.png',
      alt: 'Bergamo Küçük Boy Kahve Köşesi Modülü',
      leftPct: 41.60,
      bottomPct: 13.13,
      widthPct: 17.77,
      heightPct: 70.23,
      aspectRatio: '182 / 401',
      zIndex: 22,
      entranceY: -210,
      entranceDelaySec: 0.04,
      entranceDurationSec: 0.88,
      eyebrow: 'Kompakt İstasyon',
      label: 'Küçük Boy Modül',
      dimensions: '80 / 200 / 45',
      link: '/urun?id=bergamo-kahve-kosesi-61kf-kucuk-kahve-kosesi-1',
    },
    {
      id: 'bergamo-buyuk-sag',
      pieceSlugHint: 'buyuk-kahve-kosesi',
      src: '/hero/bergamo-sag-drop.png',
      alt: 'Bergamo Büyük Boy Çift Vitrinli Kahve Köşesi Modülü',
      leftPct: 62.79,
      bottomPct: 13.13,
      widthPct: 30.66,
      heightPct: 70.23,
      aspectRatio: '314 / 401',
      zIndex: 23,
      entranceY: -210,
      entranceDelaySec: 0.04,
      entranceDurationSec: 0.88,
      eyebrow: 'Çift Vitrinli Amiral',
      label: 'Büyük Boy Modül',
      dimensions: '160 / 200 / 45',
      link: '/urun?id=bergamo-kahve-kosesi-61kf-buyuk-kahve-kosesi-3',
    },
  ],
  decors: [
    {
      id: 'bergamo-dekor-sol',
      src: '/hero/dekor-sol.png',
      alt: 'Ön Plan Bar Masası ve Metal Tabure Dekoru',
      side: 'left',
      leftPct: 0,
      bottomPct: 0,
      widthPct: 22.13,
      aspectRatio: '609 / 613',
      zIndex: 31,
      entranceX: -115,
      entranceDelaySec: 0.88,
      entranceDurationSec: 0.58,
    },
    {
      id: 'bergamo-dekor-sag',
      src: '/hero/dekor-sag.png',
      alt: 'Ön Plan Deri Berjer ve Kahve Sehpası Dekoru',
      side: 'right',
      rightPct: 0,
      bottomPct: 0,
      widthPct: 17.22,
      aspectRatio: '474 / 569',
      zIndex: 32,
      entranceX: 115,
      entranceDelaySec: 0.88,
      entranceDurationSec: 0.58,
    },
  ],
};

export const COLLECTION_SCENES = {
  bergamo: BERGAMO_SCENE_CONFIG,
};

const isLegacyKapak = (v) =>
  typeof v === 'string' && /membran|vakum\s*pres|\bmdf\b/i.test(v);

const isPriceLikeText = (v) =>
  typeof v === 'string' && /(?:₺|\bTL\b|\bTRY\b|fiyat)/i.test(v);

export function formatCanonicalPieceTitle(p, collectionName = '') {
  const rawName = String(p?.name || p?.title || '').replace(/\s+/g, ' ').trim();
  const cName = String(collectionName || '').replace(/\s+/g, ' ').trim();
  const slug = String(p?.slug || '').toLowerCase();
  const role = String(p?.role_in_collection || p?.piece_role || '').toLowerCase();

  if (rawName && rawName.toLowerCase() !== cName.toLowerCase()) {
    return rawName;
  }
  if (role === 'kucuk_kahve_kosesi' || slug.includes('kucuk-kahve-kosesi')) return 'Küçük Boy Modül';
  if (role === 'orta_kahve_kosesi' || slug.includes('orta-kahve-kosesi')) return 'Orta Boy Modül';
  if (role === 'buyuk_kahve_kosesi' || slug.includes('buyuk-kahve-kosesi')) return 'Büyük Boy Modül';
  const doorMatch = role.match(/^(\d+)_kapili_dolap$/) || slug.match(/(\d+)-kapili-dolap/);
  if (doorMatch) return `${doorMatch[1]} Kapılı Dolap Modülü`;
  if (role === 'komodin' || slug.includes('komodin')) return 'Komodin';
  if (role === 'sifonyer' || slug.includes('sifonyer')) return 'Şifonyer';
  if (role === 'karyola' || slug.includes('karyola')) return 'Karyola / Baza';
  if (role === 'yatak_basligi' || slug.includes('baslik')) return 'Yatak Başlığı';
  if (role === 'makyaj_masasi' || slug.includes('makyaj')) return 'Makyaj Masası';
  return rawName || cName || 'Koleksiyon Parçası';
}

function cleanGeminiUnitFallbackLabel(rawLabel, colName, idx) {
  const s = String(rawLabel || '').trim();
  if (!s || /^(sol|orta|sa[ğg])\s*[üu]nite$/i.test(s)) {
    return `${colName || 'Koleksiyon'} Modül ${idx + 1}`;
  }
  return s
    .replace(/\bgardrop\b/gi, 'Gardırop')
    .replace(/(^|\s)([a-zçğıöşü])/g, (m, p1, p2) => p1 + p2.toLocaleUpperCase('tr-TR'));
}

function normalizeSceneAsset(src) {
  if (!src || typeof src !== 'string') return '';
  const trimmed = src.trim();
  if (!trimmed) return '';
  if (trimmed.startsWith('/hero/') || trimmed.startsWith('http://') || trimmed.startsWith('https://') || trimmed.startsWith('data:')) {
    return trimmed;
  }
  if (typeof window !== 'undefined' && window.GKM_SUPABASE?.normalizeMediaUrl) {
    return window.GKM_SUPABASE.normalizeMediaUrl(trimmed, trimmed);
  }
  return trimmed;
}

export function getCollectionWorldEntry(collectionOrSlug) {
  const obj = collectionOrSlug && typeof collectionOrSlug === 'object' ? collectionOrSlug : null;
  const s = obj
    ? String(obj.slug || obj.name || obj.title || '').toLowerCase()
    : String(collectionOrSlug || '').toLowerCase();
  const key = Object.keys(collectionsConfig).find((k) => k !== 'fallback' && s.includes(k));
  const baseEntry = collectionsConfig[key || 'fallback'];

  if (!obj) return baseEntry;

  const customSwatches = Array.isArray(obj.color_palette) && obj.color_palette.length && String(obj.color_palette[0]).startsWith('#')
    ? obj.color_palette
    : baseEntry.aurora.swatches;

  return {
    ...baseEntry,
    city: obj.city ? String(obj.city).trim() : baseEntry.city,
    country: obj.country ? String(obj.country).trim() : baseEntry.country,
    coords: obj.coords ? String(obj.coords).trim() : baseEntry.coords,
    aurora: {
      ...baseEntry.aurora,
      ...(obj.aurora && typeof obj.aurora === 'object' ? obj.aurora : {}),
      swatches: customSwatches,
    },
  };
}

function enrichModulesFromPieces(modules, collection) {
  const pieces = Array.isArray(collection?.pieces) ? collection.pieces : [];
  return (modules || []).map((mod) => {
    const baseMod = { ...mod, src: normalizeSceneAsset(mod.src) };
    if (!pieces.length) return baseMod;
    const hint = String(mod.pieceSlugHint || '').toLowerCase();
    const matched = hint
      ? pieces.find((p) => String(p.slug || '').toLowerCase().includes(hint))
      : null;

    if (!matched) return baseMod;

    const cleanName = String(matched.name || matched.title || '').trim();
    const validName =
      cleanName &&
      !isLegacyKapak(cleanName) &&
      cleanName.toLowerCase() !== String(collection.name || '').toLowerCase()
        ? cleanName
        : baseMod.label;
    const dims = String(matched.dimensions || matched.olcu || '').trim();

    return {
      ...baseMod,
      label: validName,
      dimensions: dims && !isLegacyKapak(dims) && !isPriceLikeText(dims) ? dims : baseMod.dimensions,
      link: matched.slug ? `/urun?id=${encodeURIComponent(matched.slug)}` : baseMod.link,
      pieceSlug: matched.slug || '',
      pieceImageUrl: matched.image_url || collection.hero_image_url || '',
    };
  });
}

export function resolveCollectionSceneConfig(collection) {
  if (!collection) return null;

  const pieces = Array.isArray(collection.pieces) ? collection.pieces : [];
  const colSlug = String(collection.slug || '').toLowerCase();
  const colName = String(collection.name || collection.title || '').trim();
  const heroSrc = normalizeSceneAsset(
    collection.hero_image_url || collection.hero_image || pieces[0]?.image_url || '/resim/showroom/hero_bergamo.jpg'
  );

  // Önce doğrulanmış/gerçek Gemini ai_focal_plan.units; sentetik fallback_heuristic kutuları asla sahneye basma
  const focalPlan = collection.ai_focal_plan && typeof collection.ai_focal_plan === 'object' ? collection.ai_focal_plan : null;
  const isUnverifiedFallbackPlan = focalPlan?.source === 'fallback_heuristic' && !focalPlan?.manual_verified;
  const rawFocalUnits = !isUnverifiedFallbackPlan && Array.isArray(focalPlan?.units) && focalPlan.units.length
    ? focalPlan.units.filter((u) => u && u.present_in_hero !== false && u.is_fallback !== true)
    : null;

  const normalizeTr = (txt) => String(txt || '')
    .toLocaleLowerCase('tr-TR')
    .replace(/ı/g, 'i').replace(/ğ/g, 'g').replace(/ü/g, 'u')
    .replace(/ş/g, 's').replace(/ö/g, 'o').replace(/ç/g, 'c')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();

  const GENERIC_TOKENS = new Set([
    'kahve', 'kosesi', 'kose', 'dolap', 'dolabi', 'modul', 'modulu',
    'unite', 'unitesi', 'seri', 'serisi', 'koleksiyon', 'koleksiyonu',
    'mobilya', 'yatak', 'odasi', 'boy', 'parca', 'sol', 'sag', 'orta', 'ana', 'set'
  ]);
  const extractSpecificTokens = (txt) =>
    normalizeTr(txt).split(/\s+/).filter((t) => t.length >= 3 && !GENERIC_TOKENS.has(t));

  const normalizePieceForMatch = (p) => normalizeTr(`${p?.slug || ''} ${p?.name || p?.title || ''} ${p?.role_in_collection || ''}`);

  const pickPieceForUnit = (unit, idx, totalUnits, usedSlugs) => {
    if (!pieces.length) return null;

    // 0. Modül 7'den gelen açık alt ürün slug / index eşlemesi (varsa %100 kesin)
    if (unit?.piece_slug) {
      const exactBySlug = pieces.find(p => String(p.slug || '') === String(unit.piece_slug));
      if (exactBySlug) return exactBySlug;
    }
    if (unit?.piece_index !== null && unit?.piece_index !== undefined && unit?.piece_index !== '' && Number.isInteger(Number(unit.piece_index))) {
      const byIdx = pieces[Number(unit.piece_index)];
      if (byIdx && (!usedSlugs.has(byIdx.slug) || focalPlan?.manual_verified)) return byIdx;
    }
    if (unit?.piece_role) {
      const byRole = pieces.find(p => String(p.role_in_collection || p.piece_role || '') === String(unit.piece_role) && !usedSlugs.has(p.slug))
        || pieces.find(p => String(p.role_in_collection || p.piece_role || '') === String(unit.piece_role));
      if (byRole) return byRole;
    }

    const rawCustomText = (typeof unit?.custom_label === 'string' && !/^(true|false)$/i.test(unit.custom_label.trim()))
      ? unit.custom_label.trim()
      : '';
    const lbl = String(rawCustomText || unit?.label || '').toLowerCase();

    // 1. Özel bilinen çoklu kahve köşesi sırası (Bergamo)
    if (colSlug.includes('bergamo') && totalUnits >= 3) {
      const bergamoHints = ['orta-kahve-kosesi', 'kucuk-kahve-kosesi', 'buyuk-kahve-kosesi'];
      const hint = bergamoHints[idx];
      const byHint = hint && pieces.find(p => String(p.slug || '').toLowerCase().includes(hint));
      if (byHint) return byHint;
    }

    // 2. Kapak adedi eşleşmesi (6 kapaklı / 5 kapaklı / 4 kapaklı / 3 kapaklı / 2 kapaklı)
    const doorDigitMap = [
      { re: /(?:6|alt[ıi])\s*kap/i, key: '6 kapili' },
      { re: /(?:5|be[şs])\s*kap/i, key: '5 kapili' },
      { re: /(?:4|d[öo]rt)\s*kap/i, key: '4 kapili' },
      { re: /(?:3|[üu][çc])\s*kap/i, key: '3 kapili' },
      { re: /(?:2|iki)\s*kap/i, key: '2 kapili' }
    ];
    for (const rule of doorDigitMap) {
      if (rule.re.test(lbl)) {
        const hit = pieces.find(p => normalizePieceForMatch(p).includes(rule.key) && !usedSlugs.has(p.slug))
          || pieces.find(p => normalizePieceForMatch(p).includes(rule.key));
        return hit || null;
      }
    }

    // 3. Yatak odası & kahve köşesi parça rolü eşleşmesi (hepsi strict: olmayan alt ürüne ASLA çapraz bağlama!)
    const roleHints = [
      { re: /komodin/i, keys: ['komodin'], strict: true },
      { re: /[şs]ifonyer|makyaj/i, keys: ['sifonyer', 'makyaj'], strict: true },
      { re: /karyola|yatak|ba[şs]l[ıi]k/i, keys: ['karyola', 'baslik', 'yatak'], strict: true },
      { re: /gard[ıi]?rop|gardrop|dolap/i, keys: ['6 kapili dolap', '5 kapili dolap', '4 kapili dolap', '3 kapili dolap', 'moduler dolap', 'dolap'], strict: true },
      { re: /k[üu][çc][üu]k|tek\s*vitrin|kompakt/i, keys: ['kucuk kahve', 'kucuk'], strict: true },
      { re: /orta\s*boy|orta\s*kahve|tezgah|yan\s*b[üu]fe|b[üu]fe/i, keys: ['orta kahve', 'orta'], strict: true },
      { re: /b[üu]y[üu]k|[çc]ift\s*vitrin/i, keys: ['buyuk kahve', 'buyuk'], strict: true }
    ];
    for (const rule of roleHints) {
      if (rule.re.test(lbl)) {
        for (const k of rule.keys) {
          const hit = pieces.find(p => normalizePieceForMatch(p).includes(k) && !usedSlugs.has(p.slug))
            || pieces.find(p => normalizePieceForMatch(p).includes(k));
          if (hit) return hit;
        }
        if (rule.strict) return null;
      }
    }

    // 4. Özgün token örtüşmesi (jenerik kelimeler hariç)
    const unitTokens = extractSpecificTokens(lbl);
    if (unitTokens.length) {
      let best = null;
      let bestScore = 0;
      for (const p of pieces) {
        if (usedSlugs.has(p.slug)) continue;
        const pTokens = new Set(extractSpecificTokens(`${p.name || p.title || ''} ${p.slug || ''}`));
        const score = unitTokens.filter((t) => pTokens.has(t)).length;
        if (score > bestScore) {
          bestScore = score;
          best = p;
        }
      }
      if (best && bestScore > 0) return best;
    }

    // 5. Yalnızca genel konumsal isim ("Sol Ünite" vb.) ve birebir adet uyumu varsa sıradaki boş parçaya bağla
    if (totalUnits === pieces.length && /^(sol|orta|sa[ğg]|1\.|2\.|3\.)?\s*([üu]nite|mod[üu]l|b[öo]l[üu]m)$/i.test(lbl.trim())) {
      return pieces.find(p => !usedSlugs.has(p.slug)) || null;
    }
    return null;
  };

  let hotspots = [];
  if (rawFocalUnits && rawFocalUnits.length) {
    const sortedUnits = [...rawFocalUnits]
      .sort((a, b) => Number(a.x1 || 0) - Number(b.x1 || 0));
    const usedSlugs = new Set();
    hotspots = sortedUnits.map((u, idx) => {
      const matched = pickPieceForUnit(u, idx, sortedUnits.length, usedSlugs);
      if (matched?.slug) usedSlugs.add(matched.slug);

      const x1 = Math.max(0.01, Math.min(0.95, Number(u.x1 ?? 0.15)));
      const x2 = Math.max(x1 + 0.05, Math.min(0.99, Number(u.x2 ?? 0.85)));
      const y1 = Math.max(0.02, Math.min(0.90, Number(u.y1 ?? 0.16)));
      const y2 = Math.max(y1 + 0.08, Math.min(0.98, Number(u.y2 ?? 0.90)));

      const explicitCustomText = (typeof u.custom_label === 'string' && !/^(true|false)$/i.test(u.custom_label.trim()))
        ? u.custom_label.trim()
        : '';
      const isCustomFlag = u.custom_label === true || (typeof u.custom_label === 'string' && u.custom_label.trim().toLowerCase() === 'true');
      const verifiedUnitLabel = (isCustomFlag && u.label)
        ? cleanGeminiUnitFallbackLabel(u.label, colName, idx)
        : '';
      const canonicalPieceLabel = matched ? formatCanonicalPieceTitle(matched, colName) : '';
      const displayLabel = explicitCustomText
        ? explicitCustomText
        : (verifiedUnitLabel && !isLegacyKapak(verifiedUnitLabel))
          ? verifiedUnitLabel
          : (canonicalPieceLabel && !isLegacyKapak(canonicalPieceLabel))
            ? canonicalPieceLabel
            : cleanGeminiUnitFallbackLabel(u.label, colName, idx);
      const dims = String(matched?.dimensions || matched?.olcu || '').trim();
      const validDim = dims && dims !== '1' && !isLegacyKapak(dims) && !isPriceLikeText(dims) ? dims : '';

      return {
        id: `${colSlug}-unit-${idx}`,
        leftPct: Number((x1 * 100).toFixed(2)),
        topPct: Number((y1 * 100).toFixed(2)),
        widthPct: Number(((x2 - x1) * 100).toFixed(2)),
        heightPct: Number(((y2 - y1) * 100).toFixed(2)),
        eyebrow: colName || collection.category || 'Koleksiyon Modülü',
        label: displayLabel,
        dimensions: validDim,
        link: matched?.slug ? `/urun?id=${encodeURIComponent(matched.slug)}` : '',
        pieceSlug: matched?.slug || '',
        pieceImageUrl: normalizeSceneAsset(matched?.image_url || heroSrc),
      };
    });
  } else {
    const legacy = collection.scene_config && Array.isArray(collection.scene_config.modules)
      ? collection.scene_config.modules
      : (colSlug.includes('bergamo') ? BERGAMO_SCENE_CONFIG.modules : []);
    if (legacy.length) {
      hotspots = enrichModulesFromPieces(legacy, collection).map((m, idx) => ({
        id: m.id || `${colSlug}-hot-${idx}`,
        leftPct: Number(m.leftPct ?? 15),
        topPct: Number((100 - Number(m.bottomPct ?? 13) - Number(m.heightPct ?? 68)).toFixed(2)),
        widthPct: Number(m.widthPct ?? 22),
        heightPct: Number(m.heightPct ?? 68),
        eyebrow: m.eyebrow || 'Koleksiyon Modülü',
        label: m.label || `${colName} Modül ${idx + 1}`,
        dimensions: m.dimensions || '',
        link: m.link || '#',
        pieceSlug: m.pieceSlug || '',
        pieceImageUrl: m.pieceImageUrl || heroSrc,
      }));
    }
    // Not: Gerçek / doğrulanmış hotspot haritası yoksa uydurma eşit kutu üretmiyoruz;
    // alttaki Modüller çubuğu (dock bar) tüm alt ürünleri hatasız biçimde erişilebilir tutar.
  }

  return {
    id: `${colSlug}-gemini-hotspots`,
    heroSrc,
    alt: colName,
    hotspots,
  };
}

if (typeof window !== 'undefined') {
  window.GKM_HERO_CONFIG = {
    collectionsConfig,
    BERGAMO_SCENE_CONFIG,
    COLLECTION_SCENES,
    formatCanonicalPieceTitle,
    getCollectionWorldEntry,
    resolveCollectionSceneConfig,
  };
}
