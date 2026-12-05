import { animate, scroll } from 'motion';
import Lenis from 'lenis';
import { initI18n } from './i18n';

const prefersReducedMotion = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const isCoarsePointer = () =>
  window.matchMedia('(pointer: coarse)').matches;

let videoObserver: IntersectionObserver | null = null;
let revealObserver: IntersectionObserver | null = null;
let visibilityBound = false;
let lenisInstance: Lenis | null = null;
let lenisRafId = 0;
let scrollVelocity = 0;
let velocityLoopRunning = false;

function initLenisSmoothScroll(reducedMotion: boolean) {
  if (reducedMotion || isCoarsePointer()) {
    if (lenisInstance) {
      lenisInstance.destroy();
      lenisInstance = null;
    }
    if (lenisRafId) {
      cancelAnimationFrame(lenisRafId);
      lenisRafId = 0;
    }
    return;
  }

  if (!lenisInstance) {
    lenisInstance = new Lenis({
      duration: 1.15,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 0.95,
    });

    lenisInstance.on('scroll', (e: { velocity?: number }) => {
      const v = typeof e.velocity === 'number' ? e.velocity : 0;
      scrollVelocity = Math.max(-45, Math.min(45, v));
    });

    const raf = (time: number) => {
      lenisInstance?.raf(time);
      scrollVelocity *= 0.9;
      lenisRafId = requestAnimationFrame(raf);
    };
    lenisRafId = requestAnimationFrame(raf);
  } else {
    lenisInstance.resize();
  }

  // Smooth anchor scrolling via Lenis
  document.querySelectorAll<HTMLAnchorElement>('a[href^="#"], a[href^="/#"]').forEach((link) => {
    if (link.dataset.lenisBound === 'true') return;
    link.dataset.lenisBound = 'true';
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href') || '';
      const hash = href.startsWith('/#') ? href.slice(1) : href;
      if (!hash || hash === '#') return;
      if (href.startsWith('/#') && window.location.pathname !== '/' && window.location.pathname !== '/index.html') {
        return;
      }
      const target = document.querySelector<HTMLElement>(hash);
      if (target && lenisInstance) {
        e.preventDefault();
        lenisInstance.scrollTo(target, { offset: -72, duration: 1.25 });
      }
    });
  });
}

function initVelocityMarquees(reducedMotion: boolean) {
  const tracks = Array.from(document.querySelectorAll<HTMLElement>('[data-velocity-marquee]'));
  if (!tracks.length || reducedMotion) return;

  tracks.forEach((track) => {
    if (track.dataset.vmInit === 'true') return;
    track.dataset.vmInit = 'true';
    track.dataset.vmOffset = track.dataset.velocityDir === 'right' ? '-50' : '0';
  });

  if (velocityLoopRunning) return;
  velocityLoopRunning = true;

  let lastTs = performance.now();
  const tick = (now: number) => {
    const dt = Math.min(0.05, (now - lastTs) / 1000);
    lastTs = now;

    const activeTracks = document.querySelectorAll<HTMLElement>('[data-velocity-marquee]');
    activeTracks.forEach((track) => {
      const dir = track.dataset.velocityDir === 'right' ? 1 : -1;
      const baseSpeed = Number(track.dataset.velocitySpeed || '3.8'); // % per second
      const hovered = track.matches(':hover');
      const speedMult = hovered ? 0.25 : 1;
      const boost = Math.abs(scrollVelocity) * 0.24;
      let offset = Number(track.dataset.vmOffset || '0');
      offset += dir * (baseSpeed * speedMult + boost) * dt;
      if (offset <= -50) offset += 50;
      if (offset > 0) offset -= 50;
      track.dataset.vmOffset = String(offset);
      track.style.transform = `translate3d(${offset.toFixed(3)}%, 0, 0)`;
    });

    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

function initKineticShowcase(reducedMotion: boolean) {
  if (reducedMotion || isCoarsePointer()) return;
  const disp = document.querySelector<SVGFEDisplacementMapElement>('#vp-kinetic-disp');
  const cards = document.querySelectorAll<HTMLElement>('[data-kinetic-site]');
  if (!cards.length) return;

  cards.forEach((card) => {
    if (card.dataset.kineticBound === 'true') return;
    card.dataset.kineticBound = 'true';

    const media = card.querySelector<HTMLElement>('.vp-ed-frame');
    let pulseRaf = 0;

    card.addEventListener('pointerenter', () => {
      if (!disp || !media) return;
      media.style.filter = 'url(#vp-kinetic-filter)';
      const start = performance.now();
      const duration = 380;
      if (pulseRaf) cancelAnimationFrame(pulseRaf);
      const step = (now: number) => {
        const t = Math.min(1, (now - start) / duration);
        const wave = Math.sin(t * Math.PI) * 14;
        disp.setAttribute('scale', wave.toFixed(2));
        if (t < 1) {
          pulseRaf = requestAnimationFrame(step);
        } else {
          disp.setAttribute('scale', '0');
          media.style.filter = '';
          pulseRaf = 0;
        }
      };
      pulseRaf = requestAnimationFrame(step);
    });

    card.addEventListener('pointermove', (e) => {
      const rect = card.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      const rx = (-ny * 4.5).toFixed(2);
      const ry = (nx * 4.5).toFixed(2);
      card.style.transform = `perspective(1000px) rotateX(${rx}deg) rotateY(${ry}deg) translate3d(0, -4px, 0)`;
    });

    card.addEventListener('pointerleave', () => {
      card.style.transform = '';
    });
  });
}

function initTactileClickPulse(reducedMotion: boolean) {
  if (reducedMotion) return;
  document.querySelectorAll<HTMLElement>('.btn-klein, .vp-ed-link, .vp-cnt-copy').forEach((el) => {
    if (el.dataset.pulseBound === 'true') return;
    el.dataset.pulseBound = 'true';

    el.addEventListener('pointerdown', (e) => {
      const rect = el.getBoundingClientRect();
      const pulse = document.createElement('span');
      pulse.className = 'vp-ink-pulse';
      pulse.style.left = `${e.clientX - rect.left}px`;
      pulse.style.top = `${e.clientY - rect.top}px`;
      el.appendChild(pulse);
      window.setTimeout(() => pulse.remove(), 480);
    });
  });
}

function initScrollReveals(reducedMotion: boolean) {
  if (revealObserver) {
    revealObserver.disconnect();
    revealObserver = null;
  }

  const targets = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));
  if (!targets.length) return;

  if (reducedMotion || !('IntersectionObserver' in window)) {
    document.documentElement.classList.remove('vp-motion-ready');
    targets.forEach((el) => {
      el.classList.add('is-in');
      el.classList.remove('is-out-top');
    });
    return;
  }

  document.documentElement.classList.add('vp-motion-ready');

  targets.forEach((el) => {
    const delay = el.dataset.revealDelay;
    if (delay) {
      el.style.setProperty('--rv-delay', `${delay}ms`);
    }
    const rect = el.getBoundingClientRect();
    const inInitialView = rect.top < window.innerHeight * 0.94 && rect.bottom > window.innerHeight * 0.04;
    if (inInitialView) {
      el.classList.add('is-in');
      el.classList.remove('is-out-top');
    } else if (rect.bottom <= window.innerHeight * 0.04) {
      el.classList.remove('is-in');
      el.classList.add('is-out-top');
    } else {
      el.classList.remove('is-in', 'is-out-top');
    }
  });

  revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        const el = entry.target as HTMLElement;
        if (entry.isIntersecting) {
          el.classList.add('is-in');
          el.classList.remove('is-out-top');
        } else {
          el.classList.remove('is-in');
          if (entry.boundingClientRect.top < 0) {
            el.classList.add('is-out-top');
          } else {
            el.classList.remove('is-out-top');
          }
        }
      });
    },
    {
      threshold: 0.06,
      rootMargin: '-2% 0px -6% 0px',
    }
  );

  targets.forEach((el) => revealObserver?.observe(el));
}

function tryPlayVideo(video: HTMLVideoElement) {
  video.muted = true;
  video.defaultMuted = true;
  video.playsInline = true;
  video.loop = true;
  if (video.readyState === 0 && video.networkState !== HTMLMediaElement.NETWORK_LOADING) {
    video.load();
  }
  const p = video.play();
  if (p && typeof p.catch === 'function') {
    p.catch(() => {});
  }
}

function initPreviewVideos(reducedMotion: boolean) {
  if (videoObserver) {
    videoObserver.disconnect();
    videoObserver = null;
  }

  const videos = Array.from(document.querySelectorAll<HTMLVideoElement>('video[data-preview-video]'));
  if (!videos.length) return;

  if (reducedMotion) {
    videos.forEach((v) => v.pause());
    return;
  }

  videos.forEach((video) => {
    video.muted = true;
    video.defaultMuted = true;
    video.playsInline = true;
    video.loop = true;

    if (video.dataset.videoBound !== 'true') {
      video.dataset.videoBound = 'true';

      const ensurePlaying = () => {
        if (!document.hidden && video.dataset.inView !== 'false' && video.paused) {
          tryPlayVideo(video);
        }
      };

      video.addEventListener('loadeddata', ensurePlaying);
      video.addEventListener('canplay', ensurePlaying);
      video.addEventListener('stalled', ensurePlaying);
      video.addEventListener('ended', () => {
        video.currentTime = 0;
        tryPlayVideo(video);
      });
    }
  });

  if ('IntersectionObserver' in window) {
    videoObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const video = entry.target as HTMLVideoElement;
          if (entry.isIntersecting) {
            video.dataset.inView = 'true';
            tryPlayVideo(video);
          } else {
            video.dataset.inView = 'false';
            if (!video.paused) video.pause();
          }
        });
      },
      { threshold: 0.05 }
    );
    videos.forEach((v) => videoObserver?.observe(v));
  } else {
    videos.forEach((v) => tryPlayVideo(v));
  }

  if (!visibilityBound) {
    visibilityBound = true;
    document.addEventListener('visibilitychange', () => {
      if (document.hidden || prefersReducedMotion()) return;
      document.querySelectorAll<HTMLVideoElement>('video[data-preview-video]').forEach((v) => {
        if (v.dataset.inView !== 'false' && v.paused) {
          tryPlayVideo(v);
        }
      });
    });
  }
}

let cursorLoopStarted = false;
let cursorMx = -200;
let cursorMy = -200;
let cursorCx = -200;
let cursorCy = -200;

function initCustomCursor() {
  const cur = document.querySelector<HTMLElement>('[data-vp-cursor]');
  const curLbl = document.querySelector<HTMLElement>('[data-vp-cursor-lbl]');
  if (!cur) return;

  cur.classList.remove('is-visible');

  if (!cursorLoopStarted) {
    cursorLoopStarted = true;
    window.addEventListener('pointermove', (e) => {
      cursorMx = e.clientX;
      cursorMy = e.clientY;
    }, { passive: true });

    const tick = () => {
      const activeCur = document.querySelector<HTMLElement>('[data-vp-cursor]');
      if (activeCur) {
        cursorCx += (cursorMx - cursorCx) * 0.22;
        cursorCy += (cursorMy - cursorCy) * 0.22;
        activeCur.style.transform = `translate3d(${cursorCx}px, ${cursorCy}px, 0) translate(-50%, -50%) scale(${activeCur.classList.contains('is-visible') ? 1 : 0.72})`;
      }
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }

  document.querySelectorAll<HTMLElement>('[data-cursor]').forEach((el) => {
    if (el.dataset.cursorBound === 'true') return;
    el.dataset.cursorBound = 'true';

    el.addEventListener('pointerenter', () => {
      const activeCur = document.querySelector<HTMLElement>('[data-vp-cursor]');
      const activeLbl = document.querySelector<HTMLElement>('[data-vp-cursor-lbl]');
      if (activeLbl) activeLbl.textContent = el.dataset.cursor || 'ОТКРЫТЬ';
      activeCur?.classList.add('is-visible');
    });

    el.addEventListener('pointerleave', () => {
      document.querySelector<HTMLElement>('[data-vp-cursor]')?.classList.remove('is-visible');
    });
  });
}

export function initMotionEngine() {
  initI18n();
  const reducedMotion = prefersReducedMotion();
  initLenisSmoothScroll(reducedMotion);
  initPreviewVideos(reducedMotion);
  initScrollReveals(reducedMotion);
  initVelocityMarquees(reducedMotion);
  initKineticShowcase(reducedMotion);
  initTactileClickPulse(reducedMotion);

  if (reducedMotion) return;

  // 1. Top Scroll Progress Bar (GPU scaleX)
  const progressBar = document.querySelector<HTMLElement>('[data-scroll-progress]');
  if (progressBar) {
    scroll(animate(progressBar, { scaleX: [0, 1] }, { ease: 'linear' }));
  }

  // 2. Hero Scroll-Linked Parallax (120fps Web Animations API)
  const heroSection = document.querySelector<HTMLElement>('[data-motion-hero]');
  if (heroSection) {
    const orbit = heroSection.querySelector<HTMLElement>('[data-motion-orbit]');
    const comet = heroSection.querySelector<HTMLElement>('[data-motion-comet]');
    const star = heroSection.querySelector<HTMLElement>('[data-motion-star]');
    const calligraphy = heroSection.querySelector<HTMLElement>('[data-motion-calligraphy]');

    const scrollOpts = {
      target: heroSection,
      offset: ['start start', 'end start'] as ['start start', 'end start'],
    };

    if (orbit) {
      scroll(animate(orbit, { y: [0, -38], rotate: [0, 14] }, { ease: 'linear' }), scrollOpts);
    }
    if (comet) {
      scroll(animate(comet, { x: [0, 56], y: [0, -28], rotate: [0, 8] }, { ease: 'linear' }), scrollOpts);
    }
    if (star) {
      scroll(animate(star, { y: [0, -24], rotate: [0, 32] }, { ease: 'linear' }), scrollOpts);
    }
    if (calligraphy) {
      scroll(animate(calligraphy, { y: [0, 48] }, { ease: 'linear' }), scrollOpts);
    }
  }

  // 2b. Site-Wide Section Decor Scroll Parallax
  document.querySelectorAll<HTMLElement>('[data-motion-decor]').forEach((el) => {
    const target = el.parentElement;
    if (!target) return;
    const dx = Number(el.dataset.motionX || 0);
    const dy = Number(el.dataset.motionY || -24);
    const rot = Number(el.dataset.motionRot || 8);
    scroll(
      animate(el, { x: [0, dx], y: [0, dy], rotate: [0, rot] }, { ease: 'linear' }),
      { target, offset: ['start end', 'end start'] }
    );
  });

  if (isCoarsePointer()) return;

  // 2c. Custom Spring Cursor Badge on [data-cursor] elements
  initCustomCursor();

  // 3. Magnetic Spring Buttons
  document.querySelectorAll<HTMLElement>('[data-magnetic]').forEach((el) => {
    if (el.dataset.magneticBound === 'true') return;
    el.dataset.magneticBound = 'true';

    const strength = Number(el.dataset.magneticStrength || 8);

    el.addEventListener('pointermove', (e) => {
      const rect = el.getBoundingClientRect();
      const relX = (e.clientX - rect.left) / rect.width - 0.5;
      const relY = (e.clientY - rect.top) / rect.height - 0.5;
      animate(
        el,
        { x: relX * strength * 2, y: relY * strength * 2 },
        { type: 'spring', stiffness: 360, damping: 20, mass: 0.5 }
      );
    });

    el.addEventListener('pointerleave', () => {
      animate(
        el,
        { x: 0, y: 0 },
        { type: 'spring', stiffness: 320, damping: 18, mass: 0.6 }
      );
    });
  });

  // 4. Interactive Spring Fan Folders with Pointer-Driven Tilt
  document.querySelectorAll<HTMLElement>('[data-folder-card]').forEach((card) => {
    if (card.dataset.folderBound === 'true') return;
    card.dataset.folderBound = 'true';

    const sheets = Array.from(card.querySelectorAll<HTMLElement>('[data-folder-sheet]'));
    const body = card.querySelector<HTMLElement>('[data-folder-body]');
    if (!sheets.length) return;

    const restStates = [
      { rotate: -6, x: -4, y: 14 },
      { rotate: 0, x: 0, y: 2 },
      { rotate: 6, x: 4, y: 14 },
    ];

    const openStates = [
      { rotate: -15, x: -20, y: -36 },
      { rotate: 0, x: 0, y: -54 },
      { rotate: 15, x: 20, y: -36 },
    ];

    // Register initial rest transforms directly in Motion's state tracker (prevents first-hover jump)
    sheets.forEach((sheet, i) => {
      const r = restStates[i] || restStates[1];
      animate(sheet, { x: r.x, y: r.y, rotate: r.rotate }, { duration: 0 });
    });
    if (body) {
      animate(body, { y: 0 }, { duration: 0 });
    }

    let enteredAt = 0;

    card.addEventListener('pointerenter', () => {
      enteredAt = performance.now();
      sheets.forEach((sheet, i) => {
        const target = openStates[i] || openStates[1];
        animate(
          sheet,
          { x: target.x, y: target.y, rotate: target.rotate },
          { type: 'spring', stiffness: 380, damping: 24, delay: i * 0.03 }
        );
      });
      if (body) {
        animate(body, { y: -5 }, { type: 'spring', stiffness: 420, damping: 24 });
      }
    });

    card.addEventListener('pointermove', (e) => {
      // Let the initial open spring finish smoothly before pointer tilt kicks in
      if (performance.now() - enteredAt < 220) return;

      const rect = card.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;

      sheets.forEach((sheet, i) => {
        const base = openStates[i] || openStates[1];
        const factor = i === 1 ? 1.15 : 0.8;
        animate(
          sheet,
          {
            x: base.x + nx * 12 * factor,
            y: base.y + ny * 6 * factor,
            rotate: base.rotate + nx * 7 * factor,
          },
          { type: 'spring', stiffness: 260, damping: 24, mass: 0.45 }
        );
      });
    });

    card.addEventListener('pointerleave', () => {
      sheets.forEach((sheet, i) => {
        const rest = restStates[i] || restStates[1];
        animate(
          sheet,
          { x: rest.x, y: rest.y, rotate: rest.rotate },
          { type: 'spring', stiffness: 360, damping: 24, delay: (2 - i) * 0.02 }
        );
      });
      if (body) {
        animate(body, { y: 0 }, { type: 'spring', stiffness: 400, damping: 24 });
      }
    });
  });
}
