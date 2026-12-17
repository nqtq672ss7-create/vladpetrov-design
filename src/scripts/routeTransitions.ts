/**
 * Klein Column Stairs cross-route transition for Astro ClientRouter.
 * Lazily mounts the 5-column curtain onto <html> only during cross-route
 * navigation so initial page load keeps zero extra DOM nodes and 0ms LCP cost.
 */

const EASE_EXPO = 'cubic-bezier(0.83, 0, 0.17, 1)';
const EASE_OUT = 'cubic-bezier(0.22, 1, 0.36, 1)';

let bound = false;
let curtainEl: HTMLElement | null = null;
let colEls: HTMLElement[] = [];
let wordEl: HTMLElement | null = null;
let isCurtainActive = false;
let navEpoch = 0;
let safetyTimer = 0;

const prefersReduced = (): boolean =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function normalizePath(path: string): string {
  const clean = path.replace(/\/+$/, '');
  return clean || '/';
}

function resolveRouteLabel(pathname: string): string {
  const isEn = document.documentElement.lang === 'en';
  const clean = normalizePath(pathname);

  if (clean === '/') return 'BYPETROV';
  if (clean === '/blog') return isEn ? 'BLOG' : 'БЛОГ';
  if (clean.startsWith('/blog/')) return isEn ? 'ARTICLE' : 'СТАТЬЯ';
  if (clean === '/case/focus') return isEn ? 'FOCUS' : 'ФОКУС';
  if (clean === '/case/duplex') return 'DЮПЛЕКС';
  if (clean === '/case/kinishop') return 'KINI';
  if (clean === '/case/cocos') return 'COCOS BEAUTY';
  if (clean.startsWith('/case/')) return isEn ? 'CASE' : 'КЕЙС';
  if (clean === '/portfolio/web') return isEn ? 'WEBSITES' : 'САЙТЫ';
  if (clean === '/portfolio/logo') return isEn ? 'LOGOTYPES' : 'ЛОГОТИПЫ';
  if (clean === '/portfolio/info') return isEn ? 'INFOGRAPHICS' : 'ИНФОГРАФИКА';
  if (clean === '/portfolio/ads') return isEn ? 'CREATIVES' : 'КРЕАТИВЫ';
  if (clean.startsWith('/portfolio/')) return isEn ? 'CASES' : 'КЕЙСЫ';
  if (clean.startsWith('/services/')) return isEn ? 'SERVICES' : 'УСЛУГИ';
  if (clean === '/about') return isEn ? 'ABOUT' : 'ОБО МНЕ';
  return 'BYPETROV';
}

function ensureCurtain(): void {
  if (curtainEl && document.documentElement.contains(curtainEl)) return;

  const existing = document.getElementById('vp-route-curtain');
  if (existing) existing.remove();

  const root = document.createElement('div');
  root.id = 'vp-route-curtain';
  root.className = 'vp-route-curtain';
  root.setAttribute('aria-hidden', 'true');

  const colsWrap = document.createElement('div');
  colsWrap.className = 'vp-route-cols';

  colEls = [];
  for (let i = 0; i < 5; i++) {
    const col = document.createElement('div');
    col.className = i === 2 ? 'vp-route-col vp-route-col--accent' : 'vp-route-col';
    colsWrap.appendChild(col);
    colEls.push(col);
  }

  const wordBox = document.createElement('div');
  wordBox.className = 'vp-route-word';
  const wordMask = document.createElement('div');
  wordMask.className = 'vp-route-word-mask';
  const wordInner = document.createElement('div');
  wordInner.className = 'vp-route-word-inner';
  wordMask.appendChild(wordInner);
  wordBox.appendChild(wordMask);
  wordEl = wordInner;

  root.appendChild(colsWrap);
  root.appendChild(wordBox);
  document.documentElement.appendChild(root);
  curtainEl = root;
}

function cancelCurtainAnimations(): void {
  colEls.forEach((c) => c.getAnimations().forEach((a) => a.cancel()));
  wordEl?.getAnimations().forEach((a) => a.cancel());
}

function hideCurtainImmediate(): void {
  if (safetyTimer) {
    window.clearTimeout(safetyTimer);
    safetyTimer = 0;
  }
  cancelCurtainAnimations();
  if (curtainEl) {
    curtainEl.classList.remove('is-active');
  }
  colEls.forEach((c) => {
    c.style.transform = 'translate3d(0, 102%, 0)';
  });
  if (wordEl) {
    wordEl.style.transform = 'translate3d(0, 110%, 0)';
    wordEl.style.opacity = '1';
  }
  isCurtainActive = false;
}

async function playCover(pathname: string, epoch: number): Promise<void> {
  ensureCurtain();
  if (!curtainEl || !wordEl) return;

  cancelCurtainAnimations();
  wordEl.textContent = resolveRouteLabel(pathname);
  wordEl.style.transform = 'translate3d(0, 110%, 0)';
  wordEl.style.opacity = '1';
  colEls.forEach((c) => {
    c.style.transform = 'translate3d(0, 102%, 0)';
  });
  curtainEl.classList.add('is-active');

  const currentMain = document.querySelector<HTMLElement>('main');
  if (currentMain && typeof currentMain.animate === 'function') {
    currentMain.animate(
      [
        { transform: 'translate3d(0, 0, 0) scale(1)' },
        { transform: 'translate3d(0, -16px, 0) scale(0.985)' },
      ],
      { duration: 260, easing: EASE_OUT }
    );
  }

  const colsDone = Promise.all(
    colEls.map(
      (col, idx) =>
        col.animate(
          [
            { transform: 'translate3d(0, 102%, 0)' },
            { transform: 'translate3d(0, 0%, 0)' },
          ],
          { duration: 260, delay: idx * 22, easing: EASE_EXPO, fill: 'forwards' }
        ).finished
    )
  );

  const wordDone = wordEl.animate(
    [
      { transform: 'translate3d(0, 112%, 0)' },
      { transform: 'translate3d(0, 0%, 0)' },
    ],
    { duration: 210, delay: 140, easing: EASE_OUT, fill: 'forwards' }
  ).finished;

  await Promise.all([colsDone, wordDone]);
  if (epoch !== navEpoch) return;
}

async function playReveal(epoch: number): Promise<void> {
  if (!curtainEl || !wordEl) {
    isCurtainActive = false;
    return;
  }

  const nextMain = document.querySelector<HTMLElement>('main');
  if (nextMain && typeof nextMain.animate === 'function') {
    nextMain.animate(
      [
        { transform: 'translate3d(0, 20px, 0)' },
        { transform: 'translate3d(0, 0, 0)' },
      ],
      { duration: 340, delay: 50, easing: EASE_OUT }
    );
  }

  try {
    const wordOut = wordEl.animate(
      [
        { transform: 'translate3d(0, 0%, 0)' },
        { transform: 'translate3d(0, -112%, 0)' },
      ],
      { duration: 160, delay: 20, easing: EASE_EXPO, fill: 'forwards' }
    ).finished;

    const colsOut = Promise.all(
      colEls.map(
        (col, idx) =>
          col.animate(
            [
              { transform: 'translate3d(0, 0%, 0)' },
              { transform: 'translate3d(0, -104%, 0)' },
            ],
            { duration: 280, delay: 110 + (4 - idx) * 20, easing: EASE_EXPO, fill: 'forwards' }
          ).finished
      )
    );

    await Promise.all([wordOut, colsOut]);
  } finally {
    if (epoch === navEpoch) {
      hideCurtainImmediate();
    }
  }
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
      hideCurtainImmediate();
      return;
    }

    if (normalizePath(event.from.pathname) === normalizePath(event.to.pathname)) {
      return;
    }

    const epoch = ++navEpoch;
    isCurtainActive = true;
    if (safetyTimer) window.clearTimeout(safetyTimer);
    safetyTimer = window.setTimeout(() => {
      if (epoch === navEpoch) hideCurtainImmediate();
    }, 2500);

    const origLoader = event.loader;

    event.signal.addEventListener(
      'abort',
      () => {
        if (epoch === navEpoch) hideCurtainImmediate();
      },
      { once: true }
    );

    event.loader = async () => {
      try {
        await Promise.all([origLoader(), playCover(event.to.pathname, epoch)]);
      } catch (err) {
        if (epoch === navEpoch) hideCurtainImmediate();
        throw err;
      }
      if (event.signal.aborted && epoch === navEpoch) {
        hideCurtainImmediate();
      }
    };
  });

  document.addEventListener('astro:before-swap', (ev) => {
    if (!isCurtainActive) return;
    const event = ev as Event & { viewTransition?: { skipTransition?: () => void } };
    try {
      event.viewTransition?.skipTransition?.();
    } catch {}
  });

  document.addEventListener('astro:after-swap', () => {
    if (!isCurtainActive) return;
    const epoch = navEpoch;
    requestAnimationFrame(() => {
      if (epoch === navEpoch && isCurtainActive) {
        playReveal(epoch);
      }
    });
  });
}
