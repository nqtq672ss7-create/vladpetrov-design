// @ts-nocheck
/**
 * Shared v2 Obsidian Stage Engine (Ambient Light, GPU Film Grain, Corner Vignette,
 * Mobile Drawer, Footer WebGL Dissolve Portrait, Footer 60fps Particle Wordmark).
 * - Preserves 100% of approved v2 visual shaders and timing.
 * - Cleanly cancels RAF loops on astro:before-swap (zero leaks).
 * - Pauses heavy canvases when tab is hidden or footer is off-screen.
 * - Skips WebGL/Particle footer loops on <=640px or prefers-reduced-motion (static WebP + CSS wordmark).
 */

let stageEpoch = 0;
let activeCleanups = [];

function registerCleanup(fn) {
  activeCleanups.push(fn);
}

export function destroyV2Stage() {
  stageEpoch++;
  while (activeCleanups.length) {
    const fn = activeCleanups.pop();
    try { fn(); } catch {}
  }
}

export function initV2Stage() {
  destroyV2Stage();
  const epoch = stageEpoch;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isCompactMobile = window.innerWidth <= 640;

  // Scrolled header subtle dark veil
  const syncNavVeil = () => {
    document.body.classList.toggle('is-scrolled', window.scrollY > 36);
  };
  window.addEventListener('scroll', syncNavVeil, { passive: true });
  syncNavVeil();
  registerCleanup(() => {
    window.removeEventListener('scroll', syncNavVeil);
    document.body.classList.remove('is-scrolled');
  });

  // Back-to-top button
  const backBtn = document.getElementById('backToTop');
  if (backBtn) {
    const onBack = (e) => {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
    };
    backBtn.addEventListener('click', onBack);
    registerCleanup(() => backBtn.removeEventListener('click', onBack));
  }

  // Mobile drawer
  (function initMobileDrawer() {
    const btn = document.getElementById('mobileMenuBtn');
    const drawer = document.getElementById('mobileDrawer');
    if (!btn || !drawer) return;
    let isOpen = false;
    function setDrawer(open) {
      isOpen = open;
      btn.classList.toggle('is-open', open);
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      drawer.classList.toggle('is-open', open);
      drawer.setAttribute('aria-hidden', open ? 'false' : 'true');
      document.body.style.overflow = open ? 'hidden' : '';
    }
    const onToggle = () => setDrawer(!isOpen);
    const onKey = (e) => { if (e.key === 'Escape' && isOpen) setDrawer(false); };
    btn.addEventListener('click', onToggle);
    window.addEventListener('keydown', onKey);
    const links = Array.from(drawer.querySelectorAll('a'));
    const onLink = () => setDrawer(false);
    links.forEach((a) => a.addEventListener('click', onLink));
    registerCleanup(() => {
      setDrawer(false);
      btn.removeEventListener('click', onToggle);
      window.removeEventListener('keydown', onKey);
      links.forEach((a) => a.removeEventListener('click', onLink));
    });
  })();

  // 1. GPU Grain (runs once, lightweight tiled image)
  if (document.getElementById('grainLayer')) {
    (function initZeroLagGrain() {
      const layerA = document.getElementById('grainLayer');
      const layerB = document.getElementById('grainLayerB');
      const layerC = document.getElementById('grainLayerC');
      const PX = 512;

      function bakeGrain(sparse) {
        const c = document.createElement('canvas');
        c.width = PX;
        c.height = PX;
        const ctx = c.getContext('2d');
        const img = ctx.createImageData(PX, PX);
        const d = img.data;

        for (let i = 0; i < d.length; i += 4) {
          if (sparse) {
            // Only ~3.5% crisp fine grain specks so they visibly sweep sideways on the wind
            const r = Math.random();
            if (r > 0.965) {
              d[i] = 255; d[i + 1] = 255; d[i + 2] = 255;
              d[i + 3] = Math.round(((r - 0.965) / 0.035) * 34);
            }
          } else {
            const g = (Math.random() + Math.random() + Math.random()) / 3 - 0.5;
            if (g > 0) {
              d[i] = 255; d[i + 1] = 255; d[i + 2] = 255;
              d[i + 3] = Math.round(g * 2 * 22);
            } else {
              d[i] = 0; d[i + 1] = 0; d[i + 2] = 0;
              d[i + 3] = Math.round(-g * 2 * 30);
            }
          }
        }
        ctx.putImageData(img, 0, 0);
        return `url(${c.toDataURL('image/png')})`;
      }

      const denseUrl = bakeGrain(false);
      const windUrl = bakeGrain(true);
      layerA.style.backgroundImage = denseUrl;
      layerB.style.backgroundImage = windUrl;
      layerC.style.backgroundImage = windUrl;
    })();

  }

  // 2. Corner Vignette
  if (document.getElementById('cornerVignette')) {
    (function initCornerVignette() {
      const vc = document.getElementById('cornerVignette');
      const vctx = vc.getContext('2d');

      let lastVW = 0;
      function drawVignette(force) {
        const vw = window.innerWidth;
        if (!force && vw <= 820 && vw === lastVW) return;
        lastVW = vw;
        const vh = vw <= 820 ? Math.max(window.innerHeight, vc.offsetHeight || window.innerHeight) : window.innerHeight;
        const w = Math.max(320, Math.round(vw * 0.5));
        const h = Math.max(200, Math.round(vh * 0.5));
        vc.width = w;
        vc.height = h;
        vctx.clearRect(0, 0, w, h);

        // Borderless framing: zero dark side bars, only ultra-subtle corner depth
        const corners = [[0, 0], [w, 0], [0, h], [w, h]];
        const cr = Math.min(w, h) * 0.42;
        corners.forEach(([cx, cy]) => {
          const cg = vctx.createRadialGradient(cx, cy, 0, cx, cy, cr);
          cg.addColorStop(0,    'rgba(0, 0, 0, 0.24)');
          cg.addColorStop(0.55, 'rgba(0, 0, 0, 0.08)');
          cg.addColorStop(1,    'rgba(0, 0, 0, 0)');
          vctx.fillStyle = cg;
          vctx.fillRect(0, 0, w, h);
        });
      }

      drawVignette(true);
      window.addEventListener('resize', () => drawVignette(false));
    })();

  }

  // 3. Ambient Volumetric Overhead Light (pauses when tab hidden)
  if (document.getElementById('bgScene')) {
    const bgCanvas = document.getElementById('bgScene');
    // Wrap requestAnimationFrame locally to auto-stop on epoch change
    const origRAF = window.requestAnimationFrame.bind(window);
    const scopedRAF = (cb) => {
      if (epoch !== stageEpoch) return 0;
      return origRAF((ts) => {
        if (epoch !== stageEpoch) return;
        if (document.hidden) {
          setTimeout(() => scopedRAF(cb), 250);
          return;
        }
        cb(ts);
      });
    };
    (function(requestAnimationFrame) {
    (function initLightPhysics() {
      const canvas = document.getElementById('bgScene');
      const ctx = canvas.getContext('2d', { alpha: false });
      const SCALE = 0.35;
      let w = 0, h = 0;
      let mx = 0.5, my = 0.5;
      let smx = 0.5, smy = 0.5;

      let lastBgVW = 0;
      function resize(force) {
        const vw = window.innerWidth;
        // On mobile, ignore vertical address-bar resizes during scroll so volumetric light never jumps or resets
        if (!force && vw <= 820 && vw === lastBgVW) return;
        lastBgVW = vw;
        const vh = vw <= 820 ? Math.max(window.innerHeight, canvas.offsetHeight || window.innerHeight) : window.innerHeight;
        w = Math.max(320, Math.round(vw * SCALE));
        h = Math.max(200, Math.round(vh * SCALE));
        canvas.width = w;
        canvas.height = h;
      }
      resize(true);
      window.addEventListener('resize', () => resize(false));

      window.addEventListener('mousemove', (e) => {
        mx = e.clientX / Math.max(1, window.innerWidth);
        my = e.clientY / Math.max(1, window.innerHeight);
      }, { passive: true });

      // Pre-bake radial glow sprite ONCE (zero createRadialGradient per frame!)
      function makeGlowSprite(stops) {
        const s = 128;
        const c = document.createElement('canvas');
        c.width = s;
        c.height = s;
        const gctx = c.getContext('2d');
        const g = gctx.createRadialGradient(s * 0.5, s * 0.5, 0, s * 0.5, s * 0.5, s * 0.5);
        stops.forEach(([p, col]) => g.addColorStop(p, col));
        gctx.fillStyle = g;
        gctx.fillRect(0, 0, s, s);
        return c;
      }

      const topCoreTex = makeGlowSprite([
        [0.00, 'rgba(255, 255, 255, 0.42)'],
        [0.22, 'rgba(255, 255, 255, 0.20)'],
        [0.55, 'rgba(255, 255, 255, 0.055)'],
        [1.00, 'rgba(255, 255, 255, 0)'],
      ]);

      const floorGlowTex = makeGlowSprite([
        [0.00, 'rgba(255, 255, 255, 1.0)'],
        [0.35, 'rgba(255, 255, 255, 0.34)'],
        [0.75, 'rgba(255, 255, 255, 0.07)'],
        [1.00, 'rgba(255, 255, 255, 0)'],
      ]);

      // Pre-bake continuous volumetric cone sprite (128x256, ~4x faster bake, zero seams)
      const shaftTex = document.createElement('canvas');
      shaftTex.width = 128;
      shaftTex.height = 256;
      (function bakeShaftTexture() {
        const sctx = shaftTex.getContext('2d');
        const img = sctx.createImageData(128, 256);
        const d = img.data;
        for (let y = 0; y < 256; y++) {
          const v = y / 255;
          const halfW = 0.14 + 0.36 * Math.pow(v, 0.92);
          const invSq = 1 / (1 + 4.8 * v * v);
          const tail = Math.pow(1 - v, 1.45);
          const yEnergy = invSq * (0.3 + 0.7 * tail);

          for (let x = 0; x < 128; x++) {
            const u = (x / 127) - 0.5;
            const norm = u / halfW;
            let a = 0;
            if (Math.abs(norm) < 1) {
              const bell = Math.exp(-3.4 * norm * norm) * (1 - norm * norm);
              a = Math.min(1, bell * yEnergy);
            }
            const idx = (y * 128 + x) * 4;
            d[idx] = 255;
            d[idx + 1] = 255;
            d[idx + 2] = 255;
            d[idx + 3] = Math.round(a * 255);
          }
        }
        sctx.putImageData(img, 0, 0);
      })();

      // Pre-bake 3 fast 96x96 multi-octave FBM wispy smoke sprites (<10ms total startup!)
      function makeSmokeSprite(seed) {
        const size = 96;
        const c = document.createElement('canvas');
        c.width = size;
        c.height = size;
        const sctx = c.getContext('2d');
        const img = sctx.createImageData(size, size);
        const d = img.data;

        function hash(ix, iy) {
          const n = Math.sin(ix * 127.1 + iy * 311.7 + seed * 74.7) * 43758.5453123;
          return n - Math.floor(n);
        }
        function vnoise(x, y) {
          const ix = Math.floor(x);
          const iy = Math.floor(y);
          const fx = x - ix;
          const fy = y - iy;
          const ux = fx * fx * (3 - 2 * fx);
          const uy = fy * fy * (3 - 2 * fy);
          const a = hash(ix, iy);
          const b = hash(ix + 1, iy);
          const c1 = hash(ix, iy + 1);
          const d1 = hash(ix + 1, iy + 1);
          return (a + (b - a) * ux) + ((c1 - a) + (a - b - c1 + d1) * ux) * uy;
        }
        function fbm(x, y) {
          let val = 0, amp = 0.54, freq = 1;
          for (let o = 0; o < 3; o++) {
            val += amp * vnoise(x * freq, y * freq);
            freq *= 2.05;
            amp *= 0.5;
          }
          return val;
        }

        for (let y = 0; y < size; y++) {
          const ny = (y / (size - 1)) * 2 - 1;
          for (let x = 0; x < size; x++) {
            const nx = (x / (size - 1)) * 2 - 1;
            const r2 = nx * nx + ny * ny;
            if (r2 >= 1) continue;
            const qx = fbm(nx * 2.1 + 3.2, ny * 2.1 + 1.4);
            const qy = fbm(nx * 2.1 + 7.1, ny * 2.1 + 5.8);
            const n = fbm(nx * 2.3 + qx * 1.45, ny * 2.3 + qy * 1.45);
            const radial = Math.pow(1 - r2, 2.1);
            const wisp = Math.max(0, (n - 0.34) * 1.85);
            const a = Math.min(1, wisp * radial);
            const idx = (y * size + x) * 4;
            d[idx] = 245;
            d[idx + 1] = 247;
            d[idx + 2] = 250;
            d[idx + 3] = Math.round(a * 255);
          }
        }
        sctx.putImageData(img, 0, 0);
        return c;
      }

      const smokeSprites = [
        makeSmokeSprite(1.3),
        makeSmokeSprite(5.9),
        makeSmokeSprite(11.4),
      ];

      // 10 crisp diverging volumetric filaments (far wash + near silk caustics)
      const filaments = [
        { u: -0.40, botW: 135, intensity: 0.075, freq: 0.42, phase: 0.3, depth: 0.5 },
        { u: -0.18, botW: 165, intensity: 0.115, freq: 0.55, phase: 1.7, depth: 0.6 },
        { u:  0.00, botW: 205, intensity: 0.155, freq: 0.48, phase: 2.9, depth: 0.55 },
        { u:  0.20, botW: 160, intensity: 0.115, freq: 0.52, phase: 4.1, depth: 0.6 },
        { u:  0.40, botW: 130, intensity: 0.075, freq: 0.39, phase: 5.2, depth: 0.5 },

        { u: -0.26, botW: 66, intensity: 0.115, freq: 0.92, phase: 1.2, depth: 1.1 },
        { u: -0.11, botW: 56, intensity: 0.155, freq: 1.05, phase: 2.8, depth: 1.25 },
        { u:  0.01, botW: 74, intensity: 0.185, freq: 0.80, phase: 0.6, depth: 1.3 },
        { u:  0.11, botW: 60, intensity: 0.150, freq: 1.12, phase: 4.4, depth: 1.2 },
        { u:  0.25, botW: 64, intensity: 0.110, freq: 0.86, phase: 5.5, depth: 1.05 },
      ];

      // 14 downward-cascading illuminated smoke plumes
      const smokePlumes = Array.from({ length: 14 }, (_, i) => ({
        sprite: i % smokeSprites.length,
        x: 0.20 + Math.random() * 0.60,
        y: (i / 14) * 1.45 - 0.25,
        vy: 0.00060 + Math.random() * 0.00080,
        vx: (Math.random() - 0.5) * 0.00020,
        scale: 115 + Math.random() * 135,
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 0.0018,
        curlFreq: 0.8 + Math.random() * 1.1,
        curlAmp: 0.00028 + Math.random() * 0.00030,
        ph: Math.random() * Math.PI * 2,
        depth: 0.55 + Math.random() * 0.85,
        baseAlpha: 0.075 + Math.random() * 0.085,
      }));

      let t = 0;
      let lastTs = 0;
      const srvSectionEl = document.getElementById('services');
      let cachedSrvTop = srvSectionEl ? srvSectionEl.offsetTop : 99999;
      window.addEventListener('resize', () => {
        cachedSrvTop = srvSectionEl ? srvSectionEl.offsetTop : 99999;
      }, { passive: true });
      window.addEventListener('load', () => {
        cachedSrvTop = srvSectionEl ? srvSectionEl.offsetTop : 99999;
      });

      function tick(ts) {
        if (!reducedMotion) {
          requestAnimationFrame(tick);
        }
        const isMobLight = window.innerWidth <= 820;
        const inCasesOpaqueZone = !isMobLight && window.scrollY > window.innerHeight * 1.15 && window.scrollY < cachedSrvTop - window.innerHeight * 1.1;
        if (document.hidden || inCasesOpaqueZone || (lastTs && ts - lastTs < 50)) return; // 20fps cap + auto-pause in opaque Cases (desktop only, zero mobile jump!)
        const dt = lastTs ? Math.min(0.06, (ts - lastTs) * 0.001) : 0.033;
        lastTs = ts;
        const dtNorm = dt * 60;
        t += 0.0065 * dtNorm;

        const damp = 1 - Math.pow(0.965, dtNorm);
        smx += (mx - smx) * damp;
        smy += (my - smy) * damp;

        // 1. Deep true-black obsidian base for crisp chiaroscuro contrast
        ctx.globalCompositeOperation = 'source-over';
        ctx.globalAlpha = 1;
        ctx.fillStyle = '#000000';
        ctx.fillRect(0, 0, w, h);

        const steerX = (smx - 0.5) * 45;
        const apertureX = w * 0.5 + steerX * 0.45;
        const spreadTop = w * 0.34;
        const spreadBot = w * 0.78;

        // 2. Additive screen pass for light + illuminated smoke
        ctx.globalCompositeOperation = 'screen';

        // Overhead core glow (wide borderless spread so side edges breathe naturally)
        const corePulse = 0.94 + 0.06 * Math.sin(t * 0.9);
        const coreR = Math.max(w * 0.52, h * 0.62);
        ctx.globalAlpha = corePulse * 0.92;
        ctx.drawImage(topCoreTex, apertureX - coreR, -h * 0.06 - coreR * 0.85, coreR * 2, coreR * 2);

        // Volumetric diverging shafts
        let centerEnergy = 0;
        const y0 = -14;
        const y1 = h * 1.1;
        for (let i = 0; i < filaments.length; i++) {
          const f = filaments[i];
          const sway1 = Math.sin(t * f.freq + f.phase);
          const sway2 = Math.cos(t * f.freq * 0.63 + f.phase * 1.7);
          const breathe = 0.72 + 0.28 * (0.6 * sway1 + 0.4 * sway2);
          const parallax = steerX * f.depth;

          const x0 = apertureX + f.u * spreadTop + sway1 * 6 + parallax * 0.25;
          const x1 = w * 0.5 + f.u * spreadBot + sway2 * 19 - parallax * 0.85;
          const botHalf = f.botW * (0.88 + 0.18 * sway2) * 0.55;
          const alpha = f.intensity * breathe;

          if (Math.abs(f.u) < 0.15) centerEnergy += alpha;

          const dx = x1 - x0;
          const dy = y1 - y0;
          const len = Math.hypot(dx, dy);

          ctx.save();
          ctx.translate(x0, y0);
          ctx.rotate(-Math.atan2(dx, dy));
          ctx.globalAlpha = alpha;
          ctx.drawImage(shaftTex, -botHalf, 0, botHalf * 2, len);
          ctx.restore();
        }

        // Downward-cascading FBM smoke illuminated inside the light cone
        for (let i = 0; i < smokePlumes.length; i++) {
          const p = smokePlumes[i];
          p.y += p.vy * dtNorm;
          p.x += (p.vx + Math.sin(t * p.curlFreq + p.y * 5.2 + p.ph) * p.curlAmp) * dtNorm;
          p.rot += p.vrot * dtNorm;

          if (p.y > 1.28) {
            p.y = -0.26;
            p.x = 0.24 + Math.random() * 0.52;
            p.rot = Math.random() * Math.PI * 2;
          }

          const px = p.x * w - steerX * p.depth * 0.5;
          const py = p.y * h;
          const sz = p.scale * (0.78 + Math.max(0, p.y + 0.25) * 0.46);

          const beamCenter = w * 0.5 - steerX * (p.y - 0.25) * 0.65;
          const coneHalf = w * (0.16 + Math.max(0, p.y) * 0.24);
          const dist = Math.abs(px - beamCenter) / coneHalf;
          const inCone = Math.exp(-1.55 * dist * dist);

          const fadeIn = Math.min(1, Math.max(0, (p.y + 0.24) / 0.28));
          const fadeOut = Math.min(1, Math.max(0, (1.24 - p.y) / 0.42));
          const heightLit = 1 / (1 + 1.25 * Math.max(0, p.y) * Math.max(0, p.y));
          const alpha = p.baseAlpha * inCone * fadeIn * fadeOut * heightLit;

          if (alpha > 0.005) {
            ctx.save();
            ctx.translate(px, py);
            ctx.rotate(p.rot);
            ctx.globalAlpha = alpha;
            ctx.drawImage(smokeSprites[p.sprite], -sz * 0.5, -sz * 0.5, sz, sz);
            ctx.restore();
          }
        }

        // Stage floor perspective reflection (3 layered foreshortened ellipses, 0 gradient allocs)
        // Smoothly fades to 0 inside the footer so the bottom edge under "bypetrov" stays pure pitch-black
        const footerFade = typeof window.__footerRevealTarget === 'number' ? Math.max(0, 1 - window.__footerRevealTarget * 1.45) : 1;
        if (footerFade > 0.004) {
          const floorX = w * 0.5 - steerX * 0.65;
          const energy = Math.min(1, 0.42 + centerEnergy * 0.85) * footerFade;

          // 1) Wide soft mist bounce rising from the obsidian floor
          const wideRx = w * 0.34;
          const wideRy = h * 0.16;
          ctx.globalAlpha = 0.24 * energy;
          ctx.drawImage(floorGlowTex, floorX - wideRx, h - wideRy + 6, wideRx * 2, wideRy * 2);

          // 2) Crisp perspective-foreshortened floor pool directly beneath the beam (behind SCROLL DOWN)
          const poolRx = w * 0.20;
          const poolRy = h * 0.062;
          ctx.globalAlpha = 0.44 * energy;
          ctx.drawImage(floorGlowTex, floorX - poolRx, h - poolRy + 2, poolRx * 2, poolRy * 2);

          // 3) Tight specular floor reflection glint kissing the bottom edge
          const glintRx = w * 0.27;
          const glintRy = h * 0.020;
          ctx.globalAlpha = 0.34 * energy;
          ctx.drawImage(floorGlowTex, floorX - glintRx, h - glintRy, glintRx * 2, glintRy * 2);
        }
      }

      requestAnimationFrame(tick);
    })();

    })(scopedRAF);
  }

  // 4. Footer WebGL Portrait & 60fps Particle Wordmark (desktop only, paused off-screen)
  const footerEl = document.getElementById('siteFooter');
  if (footerEl && !isCompactMobile && !reducedMotion) {
    let footerInView = false;
    window.__footerInView = false;
    const io = new IntersectionObserver(
      (entries) => {
        footerInView = entries.some((e) => e.isIntersecting);
        window.__footerInView = footerInView;
        if (footerInView && typeof window.__footerRevealTarget === 'undefined') {
          window.__footerRevealTarget = 1;
        }
      },
      { rootMargin: '240px 0px' }
    );
    io.observe(footerEl);
    registerCleanup(() => io.disconnect());

    // On subpages without homepage scroll choreography, reveal footer smoothly when in view
    if (!document.getElementById('heroStage')) {
      window.__footerRevealTarget = 1;
      footerEl.classList.add('is-revealed');
    }

    const origRAF = window.requestAnimationFrame.bind(window);
    const footerRAF = (cb) => {
      if (epoch !== stageEpoch) return 0;
      return origRAF((ts) => {
        if (epoch !== stageEpoch) return;
        if (document.hidden || !footerInView) {
          setTimeout(() => footerRAF(cb), 180);
          return;
        }
        cb(ts);
      });
    };

    if (document.getElementById('footerParticleWordmark')) {
      (function(requestAnimationFrame) {
      (function initFooterParticleWordmark() {
        const host = document.getElementById('footerWordStack');
        const canvas = document.getElementById('footerParticleWordmark');
        if (!host || !canvas || reducedMotion) return;

        const gl = canvas.getContext('webgl', {
          alpha: true,
          premultipliedAlpha: true,
          antialias: false,
          depth: false,
          stencil: false,
          powerPreference: 'high-performance',
        });
        if (!gl) return;

        const vsSrc = `
          precision highp float;
          attribute vec2 a_home;
          attribute vec4 a_meta; // x: seed, y: normX (0..1 across logo), z: alpha, w: role (0=core dust, 1=wind-shed stream, 2=accent slash)
          uniform vec2 u_res;
          uniform float u_dpr;
          uniform float u_time;
          uniform float u_reveal;
          varying vec4 v_color;

          void main() {
            float seed = a_meta.x;
            float normX = a_meta.y;
            float baseAlpha = a_meta.z;
            float role = a_meta.w;

            vec2 pos = a_home;
            float a = baseAlpha;

            // 1. Scroll-driven assembly: particles rain down from above with organic curl sway & lock into logo
            float revInv = 1.0 - u_reveal;
            if (revInv > 0.002) {
              float delay = fract(seed * 13.7) * 0.45;
              float lp = clamp((u_reveal - delay * 0.5) / (1.0 - delay * 0.5), 0.0, 1.0);
              float ease = lp * lp * (3.0 - 2.0 * lp);
              float drop = 1.0 - ease;
              float swirlAng = seed * 6.2831 + u_time * 1.4;
              pos.y -= drop * (90.0 + fract(seed * 7.3) * 180.0);
              pos.x += drop * (cos(swirlAng) * (35.0 + fract(seed * 19.1) * 90.0));
              a *= 0.15 + 0.85 * ease;
            }

            // 2. Right-side continuous wind erosion (strong sweeping stardust trail blowing far right!)
            float rightBias = smoothstep(0.36, 0.96, normX);
            if (role > 0.5 && role < 1.5) {
              float speed = 0.24 + fract(seed * 9.3) * 0.38;
              float prog = fract(u_time * speed + seed * 7.13);
              float gustDist = pow(prog, 1.25) * (95.0 + rightBias * 310.0);
              float waveY = sin(prog * 6.8 + seed * 21.0 + u_time * 1.5) * (8.0 + prog * 24.0);
              float fallY = prog * prog * (14.0 + fract(seed * 5.7) * 26.0);
              pos.x += gustDist;
              pos.y += waveY + fallY;
              a *= pow(sin(prog * 3.14159), 0.72) * (0.45 + rightBias * 0.55);
            } else {
              float t = u_time * (1.1 + fract(seed * 4.3) * 0.7);
              float amp = 0.55 + rightBias * 4.6;
              pos.x += cos(t + seed * 6.2831) * amp + rightBias * (6.0 + sin(t * 0.8 + a_home.y * 0.04) * 5.5);
              pos.y += sin(t * 0.92 + seed * 6.2831) * (amp * 0.72);
            }

            // Shimmering stardust twinkle
            float twinkle = 0.72 + 0.28 * sin(u_time * (2.2 + fract(seed * 11.7) * 3.2) + seed * 62.8);
            a *= twinkle;

            vec3 col = role > 1.5 ? vec3(1.0, 1.0, 1.0) : vec3(0.92, 0.93, 0.96);
            v_color = vec4(col, clamp(a, 0.0, 1.0));

            vec2 clip = (pos / u_res) * 2.0 - 1.0;
            gl_Position = vec4(clip.x, -clip.y, 0.0, 1.0);
            float ptSz = (role > 0.5 && role < 1.5)
              ? (1.15 + fract(seed * 6.7) * 1.35)
              : (1.35 + fract(seed * 5.3) * 1.0);
            gl_PointSize = max(1.4, ptSz * u_dpr);
          }
        `;
        const fsSrc = `
          precision mediump float;
          varying vec4 v_color;
          void main() {
            float d = length(gl_PointCoord - vec2(0.5));
            float mask = smoothstep(0.5, 0.12, d);
            float a = v_color.a * mask;
            if (a < 0.01) discard;
            gl_FragColor = vec4(v_color.rgb * a, a);
          }
        `;
        const compile = (type, src) => {
          const sh = gl.createShader(type);
          gl.shaderSource(sh, src);
          gl.compileShader(sh);
          return sh;
        };
        const prog = gl.createProgram();
        gl.attachShader(prog, compile(gl.VERTEX_SHADER, vsSrc));
        gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, fsSrc));
        gl.linkProgram(prog);
        gl.useProgram(prog);

        const vbo = gl.createBuffer();
        const aHome = gl.getAttribLocation(prog, 'a_home');
        const aMeta = gl.getAttribLocation(prog, 'a_meta');
        const uRes = gl.getUniformLocation(prog, 'u_res');
        const uDpr = gl.getUniformLocation(prog, 'u_dpr');
        const uTime = gl.getUniformLocation(prog, 'u_time');
        const uReveal = gl.getUniformLocation(prog, 'u_reveal');

        gl.disable(gl.DEPTH_TEST);
        gl.enable(gl.BLEND);
        gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
        gl.clearColor(0, 0, 0, 0);

        let totalPoints = 0, width = 0, height = 0, dpr = Math.min(window.devicePixelRatio || 1, 1.5);
        let inView = false, rafId = 0, logoImg = null, revSmooth = 0;

        function buildBuffer() {
          const r = canvas.getBoundingClientRect();
          width = Math.max(320, Math.floor(r.width));
          height = Math.max(150, Math.floor(r.height));
          dpr = Math.min(window.devicePixelRatio || 1, 1.5);
          canvas.width = Math.floor(width * dpr);
          canvas.height = Math.floor(height * dpr);
          gl.viewport(0, 0, canvas.width, canvas.height);

          const off = document.createElement('canvas');
          off.width = width;
          off.height = height;
          const octx = off.getContext('2d', { willReadFrequently: true });
          if (!octx) return;

          // Oversized uppercase "BYPETROV" rendered directly in BP Sans for crisp monumental particle wordmark
          const fontSize = Math.min(height * 0.86, width * 0.148);
          octx.clearRect(0, 0, width, height);
          octx.fillStyle = '#FFFFFF';
          octx.font = `600 ${Math.round(fontSize)}px 'BP Sans', 'Helvetica Neue', sans-serif`;
          octx.textAlign = 'center';
          octx.textBaseline = 'middle';
          const textStr = 'BYPETROV';
          const drawW = Math.max(1, octx.measureText(textStr).width);
          const dx = (width - drawW) * 0.5;
          octx.fillText(textStr, width * 0.5, height * 0.52);

          const data = octx.getImageData(0, 0, width, height).data;
          const gap = 2;
          const pts = [];

          for (let y = 0; y < height; y += gap) {
            for (let x = 0; x < width; x += gap) {
              const idx = (y * width + x) * 4;
              if (data[idx + 3] < 85) continue;
              const normX = Math.max(0, Math.min(1, (x - dx) / drawW));

              const rightFade = Math.max(0, (normX - 0.44) / 0.56);
              const keepProb = Math.max(0.14, 0.84 - Math.pow(rightFade, 1.15) * 0.70);
              if (Math.random() < keepProb) {
                pts.push(
                  x + (Math.random() - 0.5) * (1.3 + rightFade * 3.2),
                  y + (Math.random() - 0.5) * (1.3 + rightFade * 2.4),
                  Math.random(),
                  normX,
                  Math.max(0.28, 0.88 - rightFade * 0.54),
                  0.0
                );
              }

              const shedProb = 0.02 + Math.pow(Math.max(0, (normX - 0.34) / 0.66), 1.25) * 0.54;
              if (Math.random() < shedProb) {
                pts.push(
                  x + (Math.random() - 0.5) * 3.0,
                  y + (Math.random() - 0.5) * 3.0,
                  Math.random(),
                  normX,
                  0.48 + Math.random() * 0.46,
                  1.0
                );
              }
            }
          }

          const arr = new Float32Array(pts);
          totalPoints = arr.length / 6;
          gl.bindBuffer(gl.ARRAY_BUFFER, vbo);
          gl.bufferData(gl.ARRAY_BUFFER, arr, gl.STATIC_DRAW);
          gl.enableVertexAttribArray(aHome);
          gl.vertexAttribPointer(aHome, 2, gl.FLOAT, false, 24, 0);
          gl.enableVertexAttribArray(aMeta);
          gl.vertexAttribPointer(aMeta, 4, gl.FLOAT, false, 24, 8);
        }

        let lastDraw = 0;
        function render(now) {
          if (!inView || document.hidden) { rafId = 0; return; }
          rafId = requestAnimationFrame(render);
          if (lastDraw && now - lastDraw < 15) return;
          lastDraw = now;
          const t = now * 0.001;
          const targetRev = typeof window.__footerRevealTarget === 'number' ? window.__footerRevealTarget : 1.0;
          revSmooth += (targetRev - revSmooth) * 0.1;

          gl.clear(gl.COLOR_BUFFER_BIT);
          gl.uniform2f(uRes, width, height);
          gl.uniform1f(uDpr, dpr);
          gl.uniform1f(uTime, t);
          gl.uniform1f(uReveal, revSmooth);
          if (totalPoints > 0) gl.drawArrays(gl.POINTS, 0, totalPoints);
        }

        window.addEventListener('resize', () => { if (loaded) buildBuffer(); }, { passive: true });

        let loaded = false;
        function boot() {
          if (loaded) return;
          loaded = true;
          const go = () => {
            buildBuffer();
            if (inView && !rafId) rafId = requestAnimationFrame(render);
          };
          if (document.fonts && document.fonts.ready) {
            document.fonts.ready.then(go);
          } else {
            go();
          }
        }

        const io = new IntersectionObserver((entries) => {
          inView = entries[0] && entries[0].isIntersecting;
          if (inView) {
            boot();
            if (loaded && !rafId) rafId = requestAnimationFrame(render);
          } else if (rafId) {
            cancelAnimationFrame(rafId);
            rafId = 0;
          }
        }, { rootMargin: '250px 0px' });
        io.observe(host);
      })();

      })(footerRAF);
    }

    if (document.getElementById('footerPortraitCanvas')) {
      (function(requestAnimationFrame) {
      (function initFooterWebGLPortrait() {
        const footer = document.getElementById('siteFooter');
        const canvas = document.getElementById('footerPortraitCanvas');
        if (!footer || !canvas) return;
        const gl = canvas.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: true, powerPreference: 'high-performance' });
        if (!gl) return;
        gl.clearColor(0, 0, 0, 0);

        const vsSrc = `
          attribute vec2 aPos;
          varying vec2 vUv;
          void main() {
            vUv = aPos * 0.5 + 0.5;
            gl_Position = vec4(aPos, 0.0, 1.0);
          }
        `;

        const fsSrc = `
          precision highp float;
          varying vec2 vUv;
          uniform sampler2D uTex;
          uniform vec2 uRes;
          uniform vec2 uTexRes;
          uniform vec2 uMouse;
          uniform float uHover;
          uniform float uTime;
          uniform float uReveal;

          float hash(vec2 p) {
            return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
          }
          float noise(vec2 p) {
            vec2 i = floor(p);
            vec2 f = fract(p);
            vec2 u = f * f * (3.0 - 2.0 * f);
            return mix(
              mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
              mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
              u.y
            );
          }

          vec4 sampleCutout(vec2 p) {
            if (p.x < 0.001 || p.x > 0.999 || p.y < 0.001 || p.y > 0.999) {
              return vec4(0.0);
            }
            return texture2D(uTex, p);
          }

          void main() {
            vec2 uv = vUv;
            // Heroic oversized contain-by-height mapping on extended +15vh canvas, optically centered on nose bridge
            float canvasAspect = uRes.x / max(uRes.y, 1.0);
            float texAspect = uTexRes.x / max(uTexRes.y, 1.0);
            float targetH = 0.96;
            float imgW = targetH * (texAspect / canvasAspect);
            vec2 covUv;
            covUv.x = (uv.x - 0.5) / imgW + 0.5 + 0.022;
            covUv.y = 1.0 - (uv.y / targetH);

            // Scroll-driven Awwwards entrance: subtle scale pull + vertical glide as portrait materializes
            float revealInv = 1.0 - uReveal;
            float enterScale = 0.93 + 0.07 * uReveal;
            vec2 pUv = (covUv - 0.5) / enterScale + 0.5;
            pUv.y -= revealInv * 0.055;

            // Constant Pinterest-style horizontal streak dissolve across right half of face, right eye & right glove
            // ZERO hover/cursor reaction on portrait (pure calm cinematic presence)
            float drift = sin(uTime * 0.55) * 0.022;
            float sideEdge = 0.495 + drift;
            float sideDissolve = smoothstep(sideEdge - 0.045, sideEdge + 0.145, uv.x);

            // Dramatic scroll-driven materialization: emerges from wide horizontal light-filaments into sharp focus
            float fiberStrength = clamp(sideDissolve * 0.96 + revealInv * 1.15, 0.0, 1.0);

            // Smooth organic horizontal motion-blur dissolve (zero scanlines / zero striped artifacts)
            float softWave = noise(vec2(uv.y * 16.0, uv.x * 1.4 + uTime * 0.28)) - 0.5;
            float broadWave = noise(vec2(uv.y * 6.0, uv.x * 0.9 - uTime * 0.18)) - 0.5;
            float flowJitter = softWave * 0.55 + broadWave * 0.45;
            float spread = fiberStrength * (0.056 + revealInv * 0.095);

            vec4 s0 = sampleCutout(pUv + vec2(-3.0 * spread + flowJitter * spread * 0.65, 0.0));
            vec4 s1 = sampleCutout(pUv + vec2(-2.0 * spread + flowJitter * spread * 0.45, 0.0));
            vec4 s2 = sampleCutout(pUv + vec2(-1.0 * spread + flowJitter * spread * 0.22, 0.0));
            vec4 s3 = sampleCutout(pUv + vec2(flowJitter * spread * 0.15, 0.0));
            vec4 s4 = sampleCutout(pUv + vec2( 1.0 * spread + flowJitter * spread * 0.22, 0.0));
            vec4 s5 = sampleCutout(pUv + vec2( 2.0 * spread + flowJitter * spread * 0.45, 0.0));
            vec4 s6 = sampleCutout(pUv + vec2( 3.0 * spread + flowJitter * spread * 0.65, 0.0));

            float lum = s0.r * 0.08 + s1.r * 0.12 + s2.r * 0.16 + s3.r * 0.28 + s4.r * 0.16 + s5.r * 0.12 + s6.r * 0.08;
            float alpha = s0.a * 0.08 + s1.a * 0.12 + s2.a * 0.16 + s3.a * 0.28 + s4.a * 0.16 + s5.a * 0.12 + s6.a * 0.08;

            // Crisp sharp core on the left half of face & left glove
            vec4 sharpSample = sampleCutout(pUv);
            float sharpLum = sharpSample.r;
            float mixK = smoothstep(0.05, 0.75, fiberStrength);
            lum = mix(sharpLum, lum, mixK);
            alpha = mix(sharpSample.a, alpha, mixK);

            // Studio-grade contrast curve (crisp left side, rich moody dissolve on the right)
            float baseLum = pow(clamp((lum - 0.006) * 1.03, 0.0, 1.0), 1.04);
            float moodyLum = pow(clamp((lum - 0.032) * 1.24, 0.0, 1.0), 1.16);
            lum = mix(baseLum, moodyLum, fiberStrength * 0.78);

            // Gentle atmospheric fade of the far right dissolved edge into the live site background
            alpha *= 1.0 - smoothstep(0.54, 0.84, uv.x) * 0.44;

            // Subtle cinematic light sheen gliding across sunglasses & leather gloves every ~7s
            float sheenPos = fract(uTime * 0.14) * 2.2 - 0.6;
            float diag = (uv.x * 0.85 + uv.y * 0.35);
            float sheenBand = exp(-pow((diag - sheenPos) * 7.5, 2.0));
            float highlights = smoothstep(0.38, 0.92, sharpLum);
            lum += sheenBand * highlights * 0.14;

            // Ultra-fine 35mm monochrome grain (clean studio clarity on sharp half, gentle texture in dissolve)
            float g = (hash(uv * uRes + fract(uTime * 14.0) * 80.0) - 0.5) * (0.011 + fiberStrength * 0.042);
            lum = clamp(lum + g, 0.0, 1.0);

            // Vertical cinema curtain reveal from center outward + soft bottom coat fade
            float curtain = smoothstep(0.55 * revealInv, 0.55 * revealInv + 0.32, 1.0 - abs(uv.y - 0.54));
            float bottomFade = smoothstep(0.0, 0.22, uv.y);
            float outAlpha = clamp(alpha * bottomFade * mix(curtain, 1.0, uReveal) * (0.08 + 0.92 * uReveal), 0.0, 1.0);

            gl_FragColor = vec4(vec3(lum) * outAlpha, outAlpha);
          }
        `;

        function compile(type, src) {
          const sh = gl.createShader(type);
          gl.shaderSource(sh, src);
          gl.compileShader(sh);
          return sh;
        }
        const prog = gl.createProgram();
        gl.attachShader(prog, compile(gl.VERTEX_SHADER, vsSrc));
        gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, fsSrc));
        gl.linkProgram(prog);
        gl.useProgram(prog);

        const buf = gl.createBuffer();
        gl.bindBuffer(gl.ARRAY_BUFFER, buf);
        gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
        const aPos = gl.getAttribLocation(prog, 'aPos');
        gl.enableVertexAttribArray(aPos);
        gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

        const uRes = gl.getUniformLocation(prog, 'uRes');
        const uTexRes = gl.getUniformLocation(prog, 'uTexRes');
        const uMouse = gl.getUniformLocation(prog, 'uMouse');
        const uHover = gl.getUniformLocation(prog, 'uHover');
        const uTime = gl.getUniformLocation(prog, 'uTime');
        const uReveal = gl.getUniformLocation(prog, 'uReveal');

        const tex = gl.createTexture();
        gl.bindTexture(gl.TEXTURE_2D, tex);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);

        let texReady = false;
        let texW = 1920, texH = 1080;
        const img = new Image();
        img.decoding = 'async';
        img.onload = () => {
          texW = img.naturalWidth || 1920;
          texH = img.naturalHeight || 1080;
          gl.bindTexture(gl.TEXTURE_2D, tex);
          gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
          texReady = true;
        };
        img.src = '/cases-hq/vlad-footer-photoroom.webp';

        const stageEl = canvas.parentElement || footer;
        function resize() {
          // Crisp Retina DPR cap (1.75) paired with 24fps cinema throttle for sharp quality & low heat
          const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
          canvas.width = Math.max(1, Math.floor(stageEl.clientWidth * dpr));
          canvas.height = Math.max(1, Math.floor(stageEl.clientHeight * dpr));
          gl.viewport(0, 0, canvas.width, canvas.height);
        }
        resize();
        window.addEventListener('resize', resize);

        let reveal = 0;
        let inView = false;
        let lastPortraitTs = 0;

        let rafId = 0;
        function render(ts) {
          if (!inView || document.hidden) { rafId = 0; return; }
          rafId = requestAnimationFrame(render);
          const targetRev = typeof window.__footerRevealTarget === 'number' ? window.__footerRevealTarget : 1.0;
          const animatingReveal = Math.abs(targetRev - reveal) > 0.008;
          // 24fps cinema cap at rest (~5x less GPU heat on 120Hz MacBook Pro), 45fps while scrolling in
          if (!animatingReveal && lastPortraitTs && ts - lastPortraitTs < 41) return;
          lastPortraitTs = ts;
          if (texReady) {
            gl.clear(gl.COLOR_BUFFER_BIT);
            reveal += (targetRev - reveal) * (animatingReveal ? 0.14 : 0.25);
            gl.uniform2f(uRes, canvas.width, canvas.height);
            gl.uniform2f(uTexRes, texW, texH);
            gl.uniform2f(uMouse, 0.5, 0.5);
            gl.uniform1f(uHover, 0.0);
            gl.uniform1f(uTime, reducedMotion ? 0.0 : ts * 0.001);
            gl.uniform1f(uReveal, reducedMotion ? 1.0 : reveal);
            gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
          }
        }

        const io = new IntersectionObserver((entries) => {
          inView = entries[0] && entries[0].isIntersecting;
          if (inView && !rafId) {
            resize();
            rafId = requestAnimationFrame(render);
          }
        }, { rootMargin: '120px 0px' });
        io.observe(footer);
      })();

      })(footerRAF);
    }
  }
}
