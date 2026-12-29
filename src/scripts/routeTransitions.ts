/**
 * Unified Organic Pixel Mosaic Cross-Route Transitions for Astro ClientRouter.
 * Matches the homepage square pixel mosaic (~19 columns on 1440px, matte charcoal #070707..#1D1D1D)
 * across every route navigation on the site (zero 5-column curtain, zero text overlay).
 */

interface MosaicTile {
  x: number;
  y: number;
  size: number;
  coverDelay: number;
  revealDelay: number;
  dur: number;
  baseTone: number;
  shimmerTone: number;
}

let bound = false;
let canvasEl: HTMLCanvasElement | null = null;
let activeTiles: MosaicTile[] = [];
let activeW = 0;
let activeH = 0;
let rafId = 0;
let isMosaicActive = false;
let navEpoch = 0;
let safetyTimer = 0;

const prefersReduced = (): boolean =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function normalizePath(path: string): string {
  const clean = path.replace(/\/+$/, '');
  return clean || '/';
}

function ensureCanvas(): HTMLCanvasElement {
  if (canvasEl && document.documentElement.contains(canvasEl)) return canvasEl;
  document.getElementById('vp-route-mosaic')?.remove();

  const c = document.createElement('canvas');
  c.id = 'vp-route-mosaic';
  c.setAttribute('aria-hidden', 'true');
  c.style.cssText =
    'position:fixed;inset:0;width:100%;height:100%;z-index:99999;pointer-events:none;display:none;';
  document.documentElement.appendChild(c);
  canvasEl = c;
  return c;
}

function buildTiles(w: number, h: number): MosaicTile[] {
  const cols = Math.max(10, Math.round(w / 76));
  const tile = w / cols;
  const rows = Math.ceil(h / tile);
  const cx = cols * 0.5;
  const cy = rows * 0.48;
  const maxDist = Math.hypot(cx, cy) || 1;

  const tiles: MosaicTile[] = [];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const dist = Math.hypot(c + 0.5 - cx, r + 0.5 - cy) / maxDist;
      const cluster =
        Math.sin(Math.floor(c / 2) * 12.9898 + Math.floor(r / 2) * 78.233) * 43758.5453;
      const clusterRand = cluster - Math.floor(cluster);
      const rand = Math.random();

      const coverDelay = (1 - dist) * 0.06 + clusterRand * 0.08 + rand * 0.09;
      const revealDelay = 0.02 + dist * 0.14 + clusterRand * 0.15 + rand * 0.18;
      const dur = 0.10 + Math.random() * 0.08;
      const baseTone = 7 + Math.floor(Math.random() * 11);
      const shimmerTone = baseTone + 6 + Math.floor(Math.random() * 10);

      tiles.push({
        x: c * tile,
        y: r * tile,
        size: tile + 0.6,
        coverDelay,
        revealDelay,
        dur,
        baseTone,
        shimmerTone,
      });
    }
  }
  return tiles;
}

function hideMosaicImmediate(): void {
  if (safetyTimer) {
    window.clearTimeout(safetyTimer);
    safetyTimer = 0;
  }
  if (rafId) {
    cancelAnimationFrame(rafId);
    rafId = 0;
  }
  if (canvasEl) {
    const ctx = canvasEl.getContext('2d');
    ctx?.clearRect(0, 0, canvasEl.width, canvasEl.height);
    canvasEl.style.display = 'none';
  }
  isMosaicActive = false;
}

function playCover(epoch: number): Promise<void> {
  return new Promise((resolve) => {
    const c = ensureCanvas();
    const w = window.innerWidth;
    const h = window.innerHeight;
    activeW = w;
    activeH = h;
    c.width = w;
    c.height = h;
    c.style.display = 'block';

    const ctx = c.getContext('2d');
    if (!ctx) {
      resolve();
      return;
    }

    activeTiles = buildTiles(w, h);
    const start = performance.now();

    function frame(now: number): void {
      if (epoch !== navEpoch) {
        resolve();
        return;
      }
      const t = (now - start) * 0.001;
      ctx!.clearRect(0, 0, w, h);

      let pending = 0;
      for (let i = 0; i < activeTiles.length; i++) {
        const o = activeTiles[i];
        const p = (t - o.coverDelay) / o.dur;
        if (p <= 0) {
          pending++;
          continue;
        }
        const clamped = p >= 1 ? 1 : p;
        if (clamped < 1) pending++;
        const alpha = Math.pow(clamped, 0.75);
        const tone = Math.round(
          o.baseTone + (o.shimmerTone - o.baseTone) * Math.sin(clamped * Math.PI)
        );
        ctx!.fillStyle = `rgba(${tone},${tone},${tone},${alpha.toFixed(3)})`;
        ctx!.fillRect(o.x, o.y, o.size, o.size);
      }

      if (pending > 0 && t < 0.42) {
        rafId = requestAnimationFrame(frame);
      } else {
        // Ensure solid full cover frame before DOM swap
        for (let i = 0; i < activeTiles.length; i++) {
          const o = activeTiles[i];
          ctx!.fillStyle = `rgb(${o.baseTone},${o.baseTone},${o.baseTone})`;
          ctx!.fillRect(o.x, o.y, o.size, o.size);
        }
        resolve();
      }
    }

    rafId = requestAnimationFrame(frame);
  });
}

function playReveal(epoch: number): void {
  const c = canvasEl;
  if (!c) {
    isMosaicActive = false;
    return;
  }
  const ctx = c.getContext('2d');
  if (!ctx) {
    hideMosaicImmediate();
    return;
  }

  const w = activeW || window.innerWidth;
  const h = activeH || window.innerHeight;
  if (!activeTiles.length) activeTiles = buildTiles(w, h);

  const start = performance.now();
  function frame(now: number): void {
    if (epoch !== navEpoch) return;
    const t = (now - start) * 0.001;
    ctx!.clearRect(0, 0, w, h);

    let alive = 0;
    for (let i = 0; i < activeTiles.length; i++) {
      const o = activeTiles[i];
      const p = (t - o.revealDelay) / o.dur;
      if (p >= 1) continue;
      alive++;

      let alpha = 1;
      let tone = o.baseTone;
      if (p > 0) {
        alpha = 1 - Math.pow(p, 1.5);
        tone = Math.round(
          o.baseTone + (o.shimmerTone - o.baseTone) * Math.sin(p * Math.PI)
        );
      }
      ctx!.fillStyle = `rgba(${tone},${tone},${tone},${alpha.toFixed(3)})`;
      ctx!.fillRect(o.x, o.y, o.size, o.size);
    }

    if (alive > 0 && t < 0.78) {
      rafId = requestAnimationFrame(frame);
    } else if (epoch === navEpoch) {
      hideMosaicImmediate();
    }
  }

  rafId = requestAnimationFrame(frame);
}

export function initRouteTransitions(): void {
  if (bound || typeof document === 'undefined') return;
  bound = true;

  document.addEventListener('astro:before-preparation', (ev) => {
    const event = ev as Event & {
      from: URL;
      to: URL;
      signal: AbortSignal;
      loader: () => Promise<void>;
    };

    if (!event.to || prefersReduced()) {
      hideMosaicImmediate();
      return;
    }

    if (normalizePath(event.from.pathname) === normalizePath(event.to.pathname)) {
      return;
    }

    const epoch = ++navEpoch;
    isMosaicActive = true;
    if (safetyTimer) window.clearTimeout(safetyTimer);
    safetyTimer = window.setTimeout(() => {
      if (epoch === navEpoch) hideMosaicImmediate();
    }, 2200);

    const origLoader = event.loader;
    event.signal.addEventListener(
      'abort',
      () => {
        if (epoch === navEpoch) hideMosaicImmediate();
      },
      { once: true }
    );

    event.loader = async () => {
      try {
        await Promise.all([origLoader(), playCover(epoch)]);
      } catch (err) {
        if (epoch === navEpoch) hideMosaicImmediate();
        throw err;
      }
      if (event.signal.aborted && epoch === navEpoch) hideMosaicImmediate();
    };
  });

  document.addEventListener('astro:after-swap', () => {
    if (!isMosaicActive) return;
    const epoch = navEpoch;
    requestAnimationFrame(() => {
      if (epoch === navEpoch && isMosaicActive) playReveal(epoch);
    });
  });
}
