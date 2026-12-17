import { animate, scroll } from 'motion';
import Lenis from 'lenis';

const prefersReducedMotion = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const isCoarsePointer = () =>
  window.matchMedia('(pointer: coarse)').matches;

let videoObserver: IntersectionObserver | null = null;
let revealObserver: IntersectionObserver | null = null;
let marqueeObserver: IntersectionObserver | null = null;
let visibilityBound = false;
let lenisInstance: Lenis | null = null;
let lenisRafId = 0;
let scrollVelocity = 0;
let marqueeRafId = 0;
let scrollCleanups: Array<() => void> = [];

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
  if (marqueeObserver) {
    marqueeObserver.disconnect();
    marqueeObserver = null;
  }
  if (marqueeRafId) {
    cancelAnimationFrame(marqueeRafId);
    marqueeRafId = 0;
  }

  const tracks = Array.from(document.querySelectorAll<HTMLElement>('[data-velocity-marquee]'));
  if (!tracks.length || reducedMotion) return;

  const setTrackRate = (track: HTMLElement, rate: number) => {
    if (typeof track.getAnimations !== 'function') return;
    track.getAnimations().forEach((anim) => {
      if (typeof anim.updatePlaybackRate === 'function') {
        anim.updatePlaybackRate(rate);
      } else {
        anim.playbackRate = rate;
      }
    });
  };

  tracks.forEach((track) => {
    if (track.dataset.vmBound === 'true') return;
    track.dataset.vmBound = 'true';
    const lane = track.closest<HTMLElement>('.vp-ed-mq-lane') || track;
    lane.addEventListener('pointerenter', () => setTrackRate(track, 0.28), { passive: true });
    lane.addEventListener('pointerleave', () => setTrackRate(track, 1), { passive: true });
  });

  const wrap = tracks[0].closest<HTMLElement>('.vp-ed-mq-wrap') || tracks[0];
  if ('IntersectionObserver' in window) {
    marqueeObserver = new IntersectionObserver(
      (entries) => {
        const visible = entries.some((entry) => entry.isIntersecting);
        tracks.forEach((track) => {
          track.style.animationPlayState = visible ? 'running' : 'paused';
        });
      },
      { rootMargin: '160px 0px' }
    );
    marqueeObserver.observe(wrap);
  }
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

  const targets = Array.from(document.querySelectorAll<HTMLElement>('main [data-reveal]'));
  if (!targets.length) return;

  if (reducedMotion || !('IntersectionObserver' in window)) {
    document.documentElement.classList.remove('vp-motion-ready');
    targets.forEach((el) => {
      el.classList.add('is-in');
      el.classList.remove('is-out-top');
    });
    return;
  }

  // Mark everything currently above or within 115% of viewport BEFORE enabling vp-motion-ready (prevents post-load flash/snap)
  const inViewFlags = targets.map((el) => el.getBoundingClientRect().top < window.innerHeight * 1.15);

  targets.forEach((el, i) => {
    const delay = el.dataset.revealDelay;
    if (delay) {
      el.style.setProperty('--rv-delay', `${delay}ms`);
    }
    if (inViewFlags[i]) {
      el.classList.add('is-in');
      el.classList.remove('is-out-top');
    } else {
      el.classList.remove('is-in', 'is-out-top');
    }
  });

  document.documentElement.classList.add('vp-motion-ready');

  revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target as HTMLElement;
        el.classList.add('is-in');
        el.classList.remove('is-out-top');
        revealObserver?.unobserve(el);
      });
    },
    {
      threshold: 0.05,
      rootMargin: '0px 0px -4% 0px',
    }
  );

  targets.forEach((el) => {
    if (!el.classList.contains('is-in')) {
      revealObserver?.observe(el);
    }
  });
}

function tryPlayVideo(video: HTMLVideoElement) {
  if (!video.getAttribute('src') && video.dataset.src) {
    video.src = video.dataset.src;
  }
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

export function initMotionEngine() {
  scrollCleanups.forEach((stop) => {
    try { stop(); } catch {}
  });
  scrollCleanups = [];

  try {
    if (window.localStorage.getItem('vp_lang') === 'en') {
      import('./i18n').then(({ initI18n }) => initI18n());
    }
  } catch {}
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
    scrollCleanups.push(scroll(animate(progressBar, { scaleX: [0, 1] }, { ease: 'linear' })));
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
      scrollCleanups.push(scroll(animate(orbit, { y: [0, -38], rotate: [0, 14] }, { ease: 'linear' }), scrollOpts));
    }
    if (comet) {
      scrollCleanups.push(scroll(animate(comet, { x: [0, 56], y: [0, -28], rotate: [0, 8] }, { ease: 'linear' }), scrollOpts));
    }
    if (star) {
      scrollCleanups.push(scroll(animate(star, { y: [0, -24], rotate: [0, 32] }, { ease: 'linear' }), scrollOpts));
    }
    if (calligraphy) {
      scrollCleanups.push(scroll(animate(calligraphy, { y: [0, 48] }, { ease: 'linear' }), scrollOpts));
    }
  }

  // 2b. Site-Wide Section Decor Scroll Parallax
  document.querySelectorAll<HTMLElement>('[data-motion-decor]').forEach((el) => {
    const target = el.parentElement;
    if (!target) return;
    const dx = Number(el.dataset.motionX || 0);
    const dy = Number(el.dataset.motionY || -24);
    const rot = Number(el.dataset.motionRot || 8);
    scrollCleanups.push(
      scroll(
        animate(el, { x: [0, dx], y: [0, dy], rotate: [0, rot] }, { ease: 'linear' }),
        { target, offset: ['start end', 'end start'] }
      )
    );
  });

  if (isCoarsePointer()) return;

  // 4. Interactive Spring Fan Folders with Pointer-Driven Tilt
  document.querySelectorAll<HTMLElement>('[data-folder-card]').forEach((card) => {
    if (card.dataset.folderBound === 'true') return;
    card.dataset.folderBound = 'true';

    const sheets = Array.from(card.querySelectorAll<HTMLElement>('[data-folder-sheet]'));
    const body = card.querySelector<HTMLElement>('[data-folder-body]');
    if (!sheets.length) return;

    const ratio = card.dataset.folderRatio || 'landscape';
    const isPortrait = ratio === 'portrait' || ratio === 'tall';

    const restStates = isPortrait
      ? [
          { rotate: -9, x: -24, y: 12 },
          { rotate: 0, x: 0, y: 2 },
          { rotate: 9, x: 24, y: 12 },
        ]
      : [
          { rotate: -5.5, x: -8, y: 14 },
          { rotate: 0, x: 0, y: 2 },
          { rotate: 5.5, x: 8, y: 14 },
        ];

    const openStates = isPortrait
      ? [
          { rotate: -14, x: -46, y: -32 },
          { rotate: 0, x: 0, y: -52 },
          { rotate: 14, x: 46, y: -32 },
        ]
      : [
          { rotate: -12, x: -24, y: -32 },
          { rotate: 0, x: 0, y: -50 },
          { rotate: 12, x: 24, y: -32 },
        ];

    // CSS already applies resting fan transforms at paint #1; sync Motion tracker lazily on first hover
    let enteredAt = 0;
    let springPrimed = false;

    card.addEventListener('pointerenter', () => {
      const isFirstHover = !springPrimed;
      springPrimed = true;
      enteredAt = performance.now();
      sheets.forEach((sheet, i) => {
        const rest = restStates[i] || restStates[1];
        const target = openStates[i] || openStates[1];
        animate(
          sheet,
          isFirstHover
            ? {
                x: [rest.x, target.x],
                y: [rest.y, target.y],
                rotate: [rest.rotate, target.rotate],
              }
            : { x: target.x, y: target.y, rotate: target.rotate },
          { type: 'spring', stiffness: 360, damping: 24, delay: i * 0.03 }
        );
      });
      if (body) {
        animate(
          body,
          isFirstHover ? { y: [0, 3], rotateX: [0, -9] } : { y: 3, rotateX: -9 },
          { type: 'spring', stiffness: 380, damping: 25 }
        );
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
        animate(body, { y: 0, rotateX: 0 }, { type: 'spring', stiffness: 380, damping: 25 });
      }
    });
  });
}
