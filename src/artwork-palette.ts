import { ArtworkPalette } from "./types";

function rgbToHsl(r: number, g: number, b: number): [number, number, number] {
  r /= 255;
  g /= 255;
  b /= 255;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  let h = 0;
  let s = 0;
  const l = (max + min) / 2;
  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case r:
        h = (g - b) / d + (g < b ? 6 : 0);
        break;
      case g:
        h = (b - r) / d + 2;
        break;
      default:
        h = (r - g) / d + 4;
        break;
    }
    h /= 6;
  }
  return [Math.round(h * 360), Math.round(s * 100), Math.round(l * 100)];
}

const paletteCache = new Map<string, ArtworkPalette | null>();
const MAX_CACHE = 40;

function cacheSet(key: string, val: ArtworkPalette | null): void {
  if (paletteCache.size >= MAX_CACHE) {
    const first = paletteCache.keys().next().value;
    if (first !== undefined) paletteCache.delete(first);
  }
  paletteCache.set(key, val);
}

function isSameOriginOrDataUrl(url: string): boolean {
  if (url.startsWith("/") || url.startsWith("data:") || url.startsWith("blob:")) {
    return true;
  }
  if (typeof window !== "undefined" && window.location?.origin) {
    try {
      return new URL(url, window.location.origin).origin === window.location.origin;
    } catch {
      return false;
    }
  }
  return false;
}

function buildPaletteFromImage(
  img: HTMLImageElement,
  url: string,
  darkMode: boolean
): ArtworkPalette | null {
  const canvas = document.createElement("canvas");
  canvas.width = 24;
  canvas.height = 24;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;
  ctx.drawImage(img, 0, 0, 24, 24);
  const data = ctx.getImageData(0, 0, 24, 24).data;

  const chromaticBuckets = new Map<number, { score: number; hSum: number; sSum: number; count: number }>();
  const allBuckets = new Map<number, { score: number; hSum: number; sSum: number; count: number }>();

  for (let i = 0; i < data.length; i += 4) {
    const a = data[i + 3];
    if (a < 180) continue;
    const [h, s, l] = rgbToHsl(data[i], data[i + 1], data[i + 2]);
    if (l < 12 || l > 92) continue;

    const key = Math.floor(h / 15) * 15;
    const satNorm = s / 100;
    const weight = satNorm * satNorm + 0.15;

    const curAll = allBuckets.get(key) || { score: 0, hSum: 0, sSum: 0, count: 0 };
    curAll.score += weight;
    curAll.hSum += h;
    curAll.sSum += s;
    curAll.count += 1;
    allBuckets.set(key, curAll);

    if (s >= 18 && l >= 15 && l <= 85) {
      const curChrom = chromaticBuckets.get(key) || { score: 0, hSum: 0, sSum: 0, count: 0 };
      curChrom.score += weight;
      curChrom.hSum += h;
      curChrom.sSum += s;
      curChrom.count += 1;
      chromaticBuckets.set(key, curChrom);
    }
  }

  const buckets = chromaticBuckets.size > 0 ? chromaticBuckets : allBuckets;
  if (buckets.size === 0) return null;

  let best: { score: number; hSum: number; sSum: number; count: number } | null = null;
  buckets.forEach((b) => {
    if (!best || b.score > best.score) best = b;
  });
  if (!best) return null;

  const avgH = Math.round(
    (best as { hSum: number; count: number }).hSum / (best as { hSum: number; count: number }).count
  );
  const avgS = Math.round(
    (best as { sSum: number; count: number }).sSum / (best as { sSum: number; count: number }).count
  );

  if (darkMode) {
    const bgS = Math.max(22, Math.min(46, avgS));
    const accS = Math.max(52, Math.min(82, avgS));
    return {
      url,
      dark: true,
      bg: `hsl(${avgH}, ${bgS}%, 13%)`,
      surface: `hsl(${avgH}, ${Math.max(16, bgS - 4)}%, 17%)`,
      surfaceHigh: `hsl(${avgH}, ${Math.max(16, bgS - 2)}%, 22%)`,
      surfaceHighest: `hsl(${avgH}, ${bgS}%, 28%)`,
      accent: `hsl(${avgH}, ${accS}%, 74%)`,
      onBg: `hsl(${avgH}, 20%, 92%)`,
      onMuted: `hsl(${avgH}, 14%, 72%)`,
      trackBg: `hsl(${avgH}, ${Math.max(18, Math.min(38, avgS))}%, 26%)`,
      outline: `hsla(${avgH}, ${bgS}%, 72%, 0.22)`,
      primaryContainer: `hsla(${avgH}, ${accS}%, 58%, 0.28)`,
      onPrimaryContainer: `hsl(${avgH}, ${Math.min(88, accS + 10)}%, 90%)`,
    };
  }

  const bgS = Math.max(24, Math.min(48, avgS));
  const accS = Math.max(55, Math.min(80, avgS));
  return {
    url,
    dark: false,
    bg: `hsl(${avgH}, ${bgS}%, 92%)`,
    surface: `hsl(${avgH}, ${Math.max(18, bgS - 4)}%, 88%)`,
    surfaceHigh: `hsl(${avgH}, ${bgS}%, 84%)`,
    surfaceHighest: `hsl(${avgH}, ${bgS}%, 79%)`,
    accent: `hsl(${avgH}, ${accS}%, 38%)`,
    onBg: `hsl(${avgH}, 25%, 14%)`,
    onMuted: `hsl(${avgH}, 18%, 34%)`,
    trackBg: `hsl(${avgH}, ${bgS}%, 80%)`,
    outline: `hsla(${avgH}, ${bgS}%, 28%, 0.2)`,
    primaryContainer: `hsla(${avgH}, ${accS}%, 44%, 0.22)`,
    onPrimaryContainer: `hsl(${avgH}, ${accS}%, 20%)`,
  };
}

export function extractArtworkPalette(
  url: string,
  darkMode: boolean,
  cb: (palette: ArtworkPalette | null) => void
): void {
  if (!url) {
    cb(null);
    return;
  }
  const cacheKey = `${darkMode ? "d" : "l"}:${url}`;
  if (paletteCache.has(cacheKey)) {
    cb(paletteCache.get(cacheKey) ?? null);
    return;
  }
  const img = new Image();
  if (!isSameOriginOrDataUrl(url)) {
    img.crossOrigin = "anonymous";
  }
  img.onload = () => {
    try {
      const palette = buildPaletteFromImage(img, url, darkMode);
      cacheSet(cacheKey, palette);
      cb(palette);
    } catch {
      cacheSet(cacheKey, null);
      cb(null);
    }
  };
  img.onerror = () => {
    cb(null);
  };
  img.src = url;
}

export function paletteToInlineStyle(palette: ArtworkPalette | null): string {
  if (!palette) return "";
  return [
    `--mp-bg: ${palette.bg}`,
    `--mp-surface: ${palette.surface}`,
    `--mp-surface-high: ${palette.surfaceHigh}`,
    `--mp-surface-highest: ${palette.surfaceHighest}`,
    `--mp-accent: ${palette.accent}`,
    `--mp-on-bg: ${palette.onBg}`,
    `--mp-on-muted: ${palette.onMuted}`,
    `--mp-track-bg: ${palette.trackBg}`,
    `--mp-outline: ${palette.outline}`,
    `--mp-primary-container: ${palette.primaryContainer}`,
    `--mp-on-primary-container: ${palette.onPrimaryContainer}`,
  ].join("; ");
}
