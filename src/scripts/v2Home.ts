// @ts-nocheck
import { initEstimatorAndBrief } from './v2Brief';

let homeEpoch = 0;
let homeCleanups = [];

export function destroyV2Home() {
  homeEpoch++;
  while (homeCleanups.length) {
    const fn = homeCleanups.pop();
    try { fn(); } catch {}
  }
}

export function initV2Home() {
  destroyV2Home();
  if (!document.getElementById('heroStage')) return;

  const epoch = homeEpoch;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const origRAF = window.requestAnimationFrame.bind(window);
  const scopedRAF = (cb) => {
    if (epoch !== homeEpoch) return 0;
    return origRAF((ts) => {
      if (epoch !== homeEpoch) return;
      if (document.hidden) {
        setTimeout(() => scopedRAF(cb), 220);
        return;
      }
      cb(ts);
    });
  };

  // Scoped window event tracker so navigating off / cleanly detaches wheel/scroll/resize listeners!
  const trackedWindow = {
    addEventListener(type, fn, opts) {
      window.addEventListener(type, fn, opts);
      homeCleanups.push(() => window.removeEventListener(type, fn, opts));
    }
  };

  // 1. Pre-baked Ghost Marquee
  if (document.getElementById('gmFocus')) {
    (function initBakedMarquee() {
      const elFocus = document.getElementById('gmFocus');
      const elBokeh = document.getElementById('gmBokeh');
      const text = 'СОЗДАЕМ ДОВЕРИЕ В ЦИФРАХ';

      function bakeMarquee() {
        const fontSize = Math.min(120, Math.max(66, Math.round(window.innerWidth * 0.08)));
        const padX = Math.round(fontSize * 0.95);
        const h = Math.round(fontSize * 1.55);

        const tmp = document.createElement('canvas');
        const tctx = tmp.getContext('2d');
        tctx.font = `800 ${fontSize}px "Unbounded", sans-serif`;
        const tileW = Math.ceil(tctx.measureText(text).width + padX);

        function renderSprite(blurPx) {
          const c = document.createElement('canvas');
          c.width = tileW;
          c.height = h;
          const ctx = c.getContext('2d');
          ctx.font = `800 ${fontSize}px "Unbounded", sans-serif`;
          ctx.fillStyle = '#FFFFFF';
          ctx.textBaseline = 'middle';
          ctx.filter = `blur(${blurPx}px)`;
          ctx.fillText(text, padX * 0.5, h * 0.52);
          return c.toDataURL('image/png');
        }

        const focusUrl = `url(${renderSprite(2.2)})`;
        const bokehUrl = `url(${renderSprite(13)})`;
        const dur = (tileW / 56).toFixed(2) + 's';

        [elFocus, elBokeh].forEach((el, idx) => {
          el.style.width = `${window.innerWidth + tileW * 2}px`;
          el.style.backgroundImage = idx === 0 ? focusUrl : bokehUrl;
          el.style.backgroundSize = `${tileW}px ${h}px`;
          el.style.setProperty('--gm-w', `${tileW}px`);
          el.style.setProperty('--gm-dur', dur);
        });
      }

      document.fonts.ready.then(() => {
        bakeMarquee();
        window.addEventListener('resize', bakeMarquee);
      });
    })();

  }

  // 2. CTA Spotlight
    (function initCtaSpotlight() {
      document.querySelectorAll('[data-spotlight]').forEach((el) => {
        el.addEventListener('mousemove', (e) => {
          const r = el.getBoundingClientRect();
          el.style.setProperty('--mx', `${e.clientX - r.left}px`);
          el.style.setProperty('--my', `${e.clientY - r.top}px`);
        });
      });
    })();


  // 3. Organic Pixel Mosaic Reveal (plays on every full load/refresh; skipped on SPA back-nav)
  const mosaicCanvas = document.getElementById('mosaicReveal');
  if (mosaicCanvas) {
    if (window.__bpHomeIntroPlayed || reducedMotion) {
      mosaicCanvas.remove();
    } else {
      window.__bpHomeIntroPlayed = true;
      (function(requestAnimationFrame) {
        (function initMosaicReveal() {
          const canvas = mosaicCanvas;
          const ctx = canvas.getContext('2d');
          if (!ctx) {
            canvas.remove();
            return;
          }

          const w = window.innerWidth;
          const h = window.innerHeight;
          canvas.width = w;
          canvas.height = h;

          // Exact square mosaic grid (~19 columns on 1440px)
          const cols = Math.max(10, Math.round(w / 76));
          const tile = w / cols;
          const rows = Math.ceil(h / tile);

          const cx = cols * 0.5;
          const cy = rows * 0.48;
          const maxDist = Math.hypot(cx, cy);

          const tiles = [];
          for (let r = 0; r < rows; r++) {
            for (let c = 0; c < cols; c++) {
              const dist = Math.hypot(c + 0.5 - cx, r + 0.5 - cy) / maxDist;
              const cluster = Math.sin(Math.floor(c / 2) * 12.9898 + Math.floor(r / 2) * 78.233) * 43758.5453;
              const clusterRand = cluster - Math.floor(cluster);
              const rand = Math.random();

              const delay = 0.04 + dist * 0.22 + clusterRand * 0.26 + rand * 0.34;
              const dur = 0.14 + Math.random() * 0.12;
              const baseTone = 7 + Math.floor(Math.random() * 11);
              const shimmerTone = baseTone + 6 + Math.floor(Math.random() * 10);

              tiles.push({
                x: c * tile,
                y: r * tile,
                size: tile + 0.6,
                delay,
                dur,
                baseTone,
                shimmerTone,
              });
            }
          }

          const start = performance.now();
          function frame(now) {
            const t = (now - start) * 0.001;
            ctx.clearRect(0, 0, w, h);

            let alive = 0;
            for (let i = 0; i < tiles.length; i++) {
              const tileObj = tiles[i];
              const p = (t - tileObj.delay) / tileObj.dur;
              if (p >= 1) continue;
              alive++;

              let alpha = 1;
              let tone = tileObj.baseTone;
              if (p < 0) {
                const wake = Math.max(0, Math.min(1, (t - tileObj.delay * 0.35) / 0.16));
                tone = Math.round(6 + (tileObj.baseTone - 6) * wake);
              } else {
                const ease = 1 - Math.pow(p, 1.5);
                alpha = ease;
                tone = Math.round(tileObj.baseTone + (tileObj.shimmerTone - tileObj.baseTone) * Math.sin(p * Math.PI));
              }

              ctx.fillStyle = `rgba(${tone},${tone},${tone},${alpha.toFixed(3)})`;
              ctx.fillRect(tileObj.x, tileObj.y, tileObj.size, tileObj.size);
            }

            if (alive > 0) {
              requestAnimationFrame(frame);
            } else {
              canvas.remove();
            }
          }

          requestAnimationFrame(frame);
        })();
      })(scopedRAF);
    }
  }

  // 4. Luxury Weighted Smooth Scroll & Parallax Choreography
  (function(requestAnimationFrame) {
    const _origAdd = window.addEventListener.bind(window);
    const _added = [];
    window.addEventListener = function(type, listener, options) {
      _added.push([type, listener, options]);
      return _origAdd(type, listener, options);
    };
    try {
    (function initLuxuryScrollAndParallax() {
      const rulerBar = document.querySelector('.m-ruler-bar');
      const heroStage = document.getElementById('heroStage');
      const casesSection = document.getElementById('cases');
      const casesHeader = document.getElementById('casesHeader');
      const rfWords = Array.from(document.querySelectorAll('#casesHeader .rf-word'));
      const caseCards = Array.from(document.querySelectorAll('.case-card'));
      const parallaxWraps = Array.from(document.querySelectorAll('[data-parallax]'));
      const allCasesBtn = document.querySelector('.cases-all-btn');
      const allCasesWrap = document.querySelector('.cases-all-wrap');
      const servicesSection = document.getElementById('services');
      const estimateSection = document.getElementById('estimate');
      const estArcStage = document.getElementById('estArcStage');
      const estPanelEl = estimateSection ? estimateSection.querySelector('.est-panel') : null;
      const processSection = document.getElementById('process');
      const procSpineWrap = document.getElementById('procSpineWrap');
      const procSpineBeam = document.getElementById('procSpineBeam');
      const procSpineHead = document.getElementById('procSpineHead');
      const procRows = Array.from(document.querySelectorAll('[data-proc-row]'));
      let procSpineSmooth = 0;

      // Split process step titles into optical word spans for progressive light reveal
      document.querySelectorAll('[data-proc-words]').forEach((el) => {
        if (el.querySelector('.proc-word')) return;
        const words = (el.textContent || '').trim().split(/\s+/).filter(Boolean);
        el.innerHTML = words.map((w) => `<span class="proc-word">${w}</span>`).join('');
      });
      const servicesHeader = document.getElementById('servicesHeader');
      const srvListEl = servicesSection ? servicesSection.querySelector('.srv-list') : null;
      const srvRows = Array.from(document.querySelectorAll('[data-srv-row]'));
      const srvTitles = srvRows.map((r) => r.querySelector('.srv-title'));
      const srvDescs = srvRows.map((r) => r.querySelector('.srv-desc'));
      const reviewsSection = document.getElementById('reviews');
      const revTeleRows = Array.from(document.querySelectorAll('[data-rev-row]'));

      // Split review teleprompter quotes into optical word spans (attaching punctuation cleanly)
      document.querySelectorAll('[data-rev-words]').forEach((el) => {
        if (el.querySelector('.rev-sw')) return;
        const tokens = [];
        el.childNodes.forEach((n) => {
          const isEm = n.nodeType === 1 && n.tagName === 'EM';
          const raw = (n.textContent || '').trim();
          if (!raw) return;
          raw.split(/\s+/).filter(Boolean).forEach((w) => {
            if (/^[.,!?;:»)]+$/.test(w) && tokens.length) {
              tokens[tokens.length - 1].word += w;
            } else {
              tokens.push({ word: w, em: isEm });
            }
          });
        });
        el.innerHTML = tokens.map((t) => `<span class="rev-sw${t.em ? ' is-em' : ''}">${t.word}</span>`).join('');
      });

      function updateReviewsTeleprompter(vhNow, isMob) {
        if (!revTeleRows.length || reducedMotion) return;
        for (let i = 0; i < revTeleRows.length; i++) {
          const row = revTeleRows[i];
          const rect = row.getBoundingClientRect();
          const mid = rect.top + rect.height * 0.5;
          const startY = vhNow * (isMob ? 0.94 : 0.95);
          const spanY = vhNow * (isMob ? 0.54 : 0.58);
          const p = Math.max(0, Math.min(1, (startY - mid) / spanY));
          const words = row.querySelectorAll('.rev-sw');
          const litCount = Math.floor(p * (words.length + 1));
          for (let wi = 0; wi < words.length; wi++) {
            words[wi].classList.toggle('is-lit', wi < litCount);
          }
          const img = row.querySelector('[data-rev-img]');
          if (img) {
            if (isMob) {
              img.style.clipPath = 'none';
              img.style.transform = 'none';
            } else {
              const reveal = Math.max(0, Math.min(1, p * 1.4));
              const topClip = ((1 - reveal) * 26).toFixed(1);
              const sc = (1.14 - reveal * 0.14).toFixed(3);
              img.style.clipPath = `inset(${topClip}% 0 0 0)`;
              img.style.transform = `scale(${sc})`;
            }
          }
        }
      }
      const trustSection = document.getElementById('trust');
      const trustHeader = document.getElementById('trustHeader');
      const trustCloudEl = trustSection ? trustSection.querySelector('.trust-cloud') : null;
      const trustChips = trustCloudEl ? Array.from(trustCloudEl.querySelectorAll('.trust-chip')) : [];
      const aboutSection = document.getElementById('about');
      const aboutHeader = document.getElementById('aboutHeader');
      const aboutGrid = document.getElementById('aboutGrid');
      const aboutRibbonsEl = aboutSection ? aboutSection.querySelector('.about-ribbons') : null;
      const aboutLanes = aboutRibbonsEl ? Array.from(aboutRibbonsEl.querySelectorAll('.about-lane')) : [];
      const faqSection = document.getElementById('faq');
      const contactSection = document.getElementById('contact');
      const contactHeader = document.getElementById('contactHeader');
      const briefFormEl = document.getElementById('briefForm');
      const blogSection = document.getElementById('blog');
      const blogHeader = document.getElementById('blogHeader');
      const blogSubbar = document.getElementById('blogSubbar');
      const blogCards = Array.from(document.querySelectorAll('.blog-card'));
      const blogFooterCta = document.getElementById('blogFooterCta');
      const siteFooterEl = document.getElementById('siteFooter');
      const footerTopCols = siteFooterEl ? Array.from(siteFooterEl.querySelectorAll('.footer-top-col, .footer-up-btn')) : [];
      const footerNavItems = siteFooterEl ? Array.from(siteFooterEl.querySelectorAll('.footer-nav-item, .footer-wing-right')) : [];
      const footerWordStackEl = document.getElementById('footerWordStack');
      const footerLegalRow = siteFooterEl ? siteFooterEl.querySelector('.footer-legal-row') : null;
      const marqueeTracks = Array.from(document.querySelectorAll('.case-track')).map((el) => ({
        el,
        card: el.closest('.case-card'),
        baseSpeed: parseFloat(el.dataset.marqueeSpeed || '64'),
        halfW: 0,
        offset: 0,
        inView: false,
      }));

      // Accordion click handler for #services (re-measures scroll height smoothly)
      srvRows.forEach((row) => {
        const btn = row.querySelector('.srv-trigger');
        if (!btn) return;
        btn.addEventListener('click', () => {
          const wasOpen = row.classList.contains('is-open');
          srvRows.forEach((r) => {
            r.classList.remove('is-open');
            const b = r.querySelector('.srv-trigger');
            if (b) b.setAttribute('aria-expanded', 'false');
          });
          if (!wasOpen) {
            row.classList.add('is-open');
            btn.setAttribute('aria-expanded', 'true');
          }
          setTimeout(measureLayout, 460);
        });
      });

      // Pre-cached layout metrics (recomputed ONLY on resize / accordion toggle -> ZERO getBoundingClientRect() during scroll!)
      let cachedMaxScroll = 1;
      let headerBaseTop = 0;
      let allBtnBaseTop = 0;
      let srvHeaderBaseTop = 0;
      let srvListBaseTop = 0;
      let revStageBaseTop = 0;
      let trustHeaderBaseTop = 0;
      let trustCloudBaseTop = 0;
      let aboutHeaderBaseTop = 0;
      let aboutGridBaseTop = 0;
      let aboutRibbonsBaseTop = 0;
      let contactHeaderBaseTop = 0;
      let briefFormBaseTop = 0;
      let blogHeaderBaseTop = 0;
      let blogSubbarBaseTop = 0;
      let blogCardMetrics = [];
      let blogFooterCtaBaseTop = 0;
      let siteFooterBaseTop = 0;
      let cardMetrics = [];
      let srvMetrics = [];

      function measureLayout() {
        cachedMaxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        const casesBaseTop = casesSection ? casesSection.offsetTop : window.innerHeight;
        headerBaseTop = casesHeader ? casesBaseTop + casesHeader.offsetTop : casesBaseTop;
        allBtnBaseTop = allCasesWrap ? casesBaseTop + allCasesWrap.offsetTop : cachedMaxScroll;
        const srvBaseTop = servicesSection ? servicesSection.offsetTop : cachedMaxScroll;
        srvHeaderBaseTop = servicesHeader ? srvBaseTop + servicesHeader.offsetTop : srvBaseTop;
        srvListBaseTop = srvListEl ? srvBaseTop + srvListEl.offsetTop : srvBaseTop;
        revStageBaseTop = reviewsSection ? reviewsSection.offsetTop : cachedMaxScroll;
        const trustBaseTop = trustSection ? trustSection.offsetTop : cachedMaxScroll;
        trustHeaderBaseTop = trustHeader ? trustBaseTop + trustHeader.offsetTop : trustBaseTop;
        trustCloudBaseTop = trustCloudEl ? trustBaseTop + trustCloudEl.offsetTop : trustBaseTop;
        const aboutBaseTop = aboutSection ? aboutSection.offsetTop : cachedMaxScroll;
        aboutHeaderBaseTop = aboutHeader ? aboutBaseTop + aboutHeader.offsetTop : aboutBaseTop;
        aboutGridBaseTop = aboutGrid ? aboutBaseTop + aboutGrid.offsetTop : aboutBaseTop;
        aboutRibbonsBaseTop = aboutRibbonsEl ? aboutBaseTop + aboutRibbonsEl.offsetTop : aboutBaseTop;
        const contactBaseTop = contactSection ? contactSection.offsetTop : cachedMaxScroll;
        contactHeaderBaseTop = contactHeader ? contactBaseTop + contactHeader.offsetTop : contactBaseTop;
        briefFormBaseTop = briefFormEl ? contactBaseTop + briefFormEl.offsetTop : contactBaseTop;
        const blogBaseTop = blogSection ? contactBaseTop + blogSection.offsetTop : contactBaseTop;
        blogHeaderBaseTop = blogHeader ? blogBaseTop + blogHeader.offsetTop : blogBaseTop;
        blogSubbarBaseTop = blogSubbar ? blogBaseTop + blogSubbar.offsetTop : blogBaseTop;
        blogCardMetrics = blogCards.map((card) => ({
          el: card,
          top: blogBaseTop + card.offsetTop + (card.offsetParent && card.offsetParent !== blogSection ? card.offsetParent.offsetTop : 0),
        }));
        blogFooterCtaBaseTop = blogFooterCta ? blogBaseTop + blogFooterCta.offsetTop : blogBaseTop;
        siteFooterBaseTop = siteFooterEl ? contactBaseTop + siteFooterEl.offsetTop : cachedMaxScroll;
        cardMetrics = caseCards.map((card, i) => ({
          top: casesBaseTop + card.offsetTop,
          height: card.offsetHeight,
          tilt: parseFloat((parallaxWraps[i] && parallaxWraps[i].dataset.tilt) || '-3.4'),
        }));
        srvMetrics = srvRows.map((row) => ({
          top: srvBaseTop + row.offsetTop,
          height: row.offsetHeight,
          dir: parseFloat(row.dataset.srvDir || '1'),
        }));
        for (let i = 0; i < marqueeTracks.length; i++) {
          const m = marqueeTracks[i];
          m.halfW = Math.max(1, m.el.scrollWidth * 0.5);
        }
      }
      measureLayout();
      requestAnimationFrame(() => {
        measureLayout();
        applyFrame(currentY);
      });
      if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(() => {
          measureLayout();
          applyFrame(currentY);
        });
      }
      window.addEventListener('load', () => {
        measureLayout();
        applyFrame(currentY);
      });

      if ('IntersectionObserver' in window) {
        const io = new IntersectionObserver((entries) => {
          let woke = false;
          for (let i = 0; i < entries.length; i++) {
            const e = entries[i];
            const m = marqueeTracks.find((t) => t.card === e.target);
            if (m) {
              m.inView = e.isIntersecting;
              if (m.inView) woke = true;
            }
          }
          if (woke && typeof wakeScrollLoop === 'function') wakeScrollLoop();
        }, { rootMargin: '140px 0px' });
        marqueeTracks.forEach((m) => { if (m.card) io.observe(m.card); });
      } else {
        marqueeTracks.forEach((m) => { m.inView = true; });
      }

      const isCoarsePointer = window.matchMedia('(pointer: coarse)').matches;
      const enableSmoothWheel = !reducedMotion && !isCoarsePointer;

      let targetY = window.scrollY;
      let currentY = window.scrollY;
      let prevScrollY = currentY;
      let smoothVel = 0; // smoothed scroll velocity (px/sec) for rightward marquee boost
      let scrollActive = false;
      let lastTs = 0;

      function getMaxScroll() {
        return cachedMaxScroll;
      }

      function applyBlockBlurReveal(el, topY, vh, startMul, spanMul, maxBlur, maxShiftY, opts) {
        if (!el) return;
        if (reducedMotion) {
          el.style.opacity = '1';
          el.style.transform = '';
          el.style.filter = 'none';
          return;
        }
        const p = Math.min(1, Math.max(0, (vh * startMul - topY) / (vh * spanMul)));
        const ease = p * p * (3 - 2 * p);
        const o = opts || {};
        if (ease >= 0.992) {
          el.style.opacity = '1';
          el.style.transform = o.clearTransform ? '' : 'translate3d(0, 0, 0)';
          el.style.filter = 'none';
        } else {
          const inv = 1 - ease;
          const blur = inv * maxBlur;
          const ty = inv * maxShiftY;
          const tx = o.shiftX ? inv * o.shiftX : 0;
          const sc = o.scaleFrom ? o.scaleFrom + ease * (1 - o.scaleFrom) : 1;
          const rx = o.rotateX ? inv * o.rotateX : 0;
          const persp = rx ? 'perspective(1150px) ' : '';
          const rotPart = rx ? ` rotateX(${rx.toFixed(2)}deg)` : '';
          const scPart = sc !== 1 ? ` scale(${sc.toFixed(3)})` : '';
          el.style.opacity = (0.50 + ease * 0.50).toFixed(3);
          el.style.transform = `${persp}translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, 0)${rotPart}${scPart}`;
          el.style.filter = `blur(${blur.toFixed(1)}px)`;
        }
      }

      function applyFrame(sy) {
        const isMobile = window.innerWidth <= 820;
        if (isMobile) {
          window.__footerRevealTarget = 1;
          [casesSection, servicesSection, estimateSection, processSection, reviewsSection, trustSection, aboutSection, faqSection, contactSection].forEach((s) => {
            if (s && s.style.transform) s.style.transform = '';
          });
          if (faqSection && faqSection.style.top) faqSection.style.top = '';
          if (estArcStage) estArcStage.style.transform = '';
          if (estPanelEl) estPanelEl.style.transform = '';
          // Keep luminous spine + progressive word reveal alive on mobile too!
          if (procSpineWrap && procSpineBeam && procSpineHead) {
            const vhM = window.innerHeight;
            const r = procSpineWrap.getBoundingClientRect();
            const rawSpine = Math.max(0, Math.min(1, (vhM * 0.58 - r.top) / Math.max(1, r.height)));
            procSpineSmooth += (rawSpine - procSpineSmooth) * 0.16;
            procSpineBeam.style.transform = `scaleY(${procSpineSmooth.toFixed(4)})`;
            procSpineHead.style.transform = `translate(-50%, ${(procSpineSmooth * r.height).toFixed(1)}px)`;
            procRows.forEach((row) => {
              const rr = row.getBoundingClientRect();
              const rowMid = rr.top + rr.height * 0.45;
              const prog = Math.max(0, Math.min(1, (vhM * 0.90 - rowMid) / (vhM * 0.48)));
              row.classList.toggle('is-lit', rowMid < vhM * 0.62);
              const words = row.querySelectorAll('.proc-word');
              words.forEach((w, wi) => {
                const threshold = (wi + 0.35) / Math.max(1, words.length);
                w.classList.toggle('is-on', prog >= threshold * 0.80);
              });
            });
          }
          updateReviewsTeleprompter(window.innerHeight, true);
          return;
        }
        const vh = window.innerHeight;
        const progress = Math.min(1, Math.max(0, sy / cachedMaxScroll));

        if (rulerBar) {
          rulerBar.style.transform = `translate3d(0, ${Math.round(progress * (240 - 28))}px, 0)`;
        }

        // 1. Cases, Services & Reviews glide up together over the TRULY sticky Hero (-22vh parallax boost, zero gaps)
        let liftSection = 0;
        // Batch layout reads BEFORE any style writes to prevent forced reflow
        const preEstRect = (estimateSection && estArcStage && estPanelEl && !reducedMotion)
          ? estimateSection.getBoundingClientRect()
          : null;
        const preProcRect = (procSpineWrap && procSpineBeam && procSpineHead && !reducedMotion)
          ? procSpineWrap.getBoundingClientRect()
          : null;
        const preProcRowRects = preProcRect
          ? procRows.map((row) => row.getBoundingClientRect())
          : null;

        if (casesSection && !reducedMotion) {
          const boostP = Math.min(1, Math.max(0, sy / (vh * 0.95)));
          const boostEase = 1 - Math.pow(1 - boostP, 2.2);
          liftSection = -boostEase * (vh * 0.22);
          const liftTf = `translate3d(0, ${liftSection.toFixed(1)}px, 0)`;
          casesSection.style.transform = liftTf;
          if (servicesSection) servicesSection.style.transform = liftTf;
          if (estimateSection) estimateSection.style.transform = liftTf;
          if (processSection) processSection.style.transform = liftTf;
          if (reviewsSection) reviewsSection.style.transform = liftTf;
          if (trustSection) trustSection.style.transform = liftTf;
          if (aboutSection) aboutSection.style.transform = liftTf;
          // Use relative top offset on #faq so .faq-aside position:sticky tracks natively alongside FAQ items
          if (faqSection) {
            faqSection.style.transform = '';
            faqSection.style.top = `${liftSection.toFixed(1)}px`;
          }
          if (contactSection) contactSection.style.transform = liftTf;
        }

        // 1a. Subtle opposing vertical depth parallax inside #estimate
        if (preEstRect && estArcStage && estPanelEl) {
          const eMid = preEstRect.top + preEstRect.height * 0.5;
          const eNorm = Math.max(-1, Math.min(1, (eMid - vh * 0.5) / (vh * 0.85)));
          estArcStage.style.transform = `translate3d(0, ${(eNorm * 22).toFixed(1)}px, 0)`;
          estPanelEl.style.transform = `translate3d(0, ${(-eNorm * 16).toFixed(1)}px, 0)`;
        }

        // 1b. Luminous Spine & Counter-Parallax (#process)
        if (preProcRect && preProcRowRects && procSpineBeam && procSpineHead) {
          const rawSpine = Math.max(0, Math.min(1, (vh * 0.55 - preProcRect.top) / Math.max(1, preProcRect.height)));
          procSpineSmooth += (rawSpine - procSpineSmooth) * 0.14;
          procSpineBeam.style.transform = `scaleY(${procSpineSmooth.toFixed(4)})`;
          procSpineHead.style.transform = `translate(-50%, ${(procSpineSmooth * preProcRect.height).toFixed(1)}px)`;

          for (let i = 0; i < procRows.length; i++) {
            const row = procRows[i];
            const rr = preProcRowRects[i];
            const rowMid = rr.top + rr.height * 0.5;
            const prog = Math.max(0, Math.min(1, (vh * 0.88 - rowMid) / (vh * 0.52)));
            row.classList.toggle('is-lit', rowMid < vh * 0.58);

            const words = row.querySelectorAll('.proc-word');
            for (let wi = 0; wi < words.length; wi++) {
              const threshold = (wi + 0.35) / Math.max(1, words.length);
              words[wi].classList.toggle('is-on', prog >= threshold * 0.82);
            }

            const offset = (1 - prog) * 38;
            const op = Math.max(0.74, Math.min(1, 0.74 + prog * 0.26)).toFixed(3);
            const shifts = row.querySelectorAll('[data-proc-shift]');
            for (let si = 0; si < shifts.length; si++) {
              const el = shifts[si];
              const dir = Number(el.getAttribute('data-proc-shift')) || 1;
              el.style.transform = `translate3d(${(dir * offset).toFixed(1)}px, 0, 0)`;
              el.style.opacity = op;
            }
          }
        }

        // 2. Truly sticky Hero stays pinned in viewport while slowly receding & blurring behind Cases
        if (heroStage) {
          const p = Math.min(1, Math.max(0, sy / (vh * 1.25)));
          if (p <= 0.002) {
            heroStage.style.transform = 'scale(1) translate3d(0, 0, 0)';
            heroStage.style.opacity = '1';
            heroStage.style.filter = 'none';
            heroStage.style.visibility = 'visible';
            heroStage.style.pointerEvents = 'auto';
          } else if (p >= 0.995) {
            heroStage.style.opacity = '0';
            heroStage.style.filter = 'none';
            heroStage.style.visibility = 'hidden';
            heroStage.style.pointerEvents = 'none';
          } else {
            const ease = p * p * (3 - 2 * p);
            const scale = 1 - ease * 0.14;
            const driftY = -ease * 28;
            const blurPx = reducedMotion ? 0 : Math.pow(p, 0.8) * 26;
            const bloom = 1 + Math.sin(p * Math.PI) * 0.18 - ease * 0.25;
            const opacity = Math.max(0, 1 - Math.pow(p, 1.9));

            heroStage.style.visibility = 'visible';
            heroStage.style.pointerEvents = p > 0.12 ? 'none' : 'auto';
            heroStage.style.transform = `scale(${scale.toFixed(4)}) translate3d(0, ${driftY.toFixed(1)}px, 0)`;
            heroStage.style.opacity = opacity.toFixed(3);
            heroStage.style.filter = blurPx > 0.15
              ? `blur(${blurPx.toFixed(1)}px) brightness(${bloom.toFixed(2)})`
              : 'none';
          }
        }

        // 3. Whole-heading early rack-focus blur reveal on #casesHeader (clears right at mid-screen ~0.50vh)
        if (casesHeader) {
          const headerTop = headerBaseTop - sy + liftSection;
          applyBlockBlurReveal(casesHeader, headerTop, vh, 1.28, 0.78, 20, 34);
        }

        // 4. Zero-reflow Case cards & diagonal angled parallax (pure cached arithmetic, 0 getBoundingClientRect!)
        if (!reducedMotion) {
          for (let i = 0; i < cardMetrics.length; i++) {
            const m = cardMetrics[i];
            const top = m.top - sy + liftSection;
            const bottom = top + m.height;
            const wrap = parallaxWraps[i];
            if (wrap && bottom > -160 && top < vh + 160) {
              const norm = Math.max(-1.2, Math.min(1.2, ((top + m.height * 0.5) / vh - 0.5) * 2));
              const shiftY = norm * -54;
              const shiftX = norm * -38;
              const dynTilt = m.tilt + norm * 1.25;
              const dynScale = 1.06 + Math.abs(norm) * 0.035;
              wrap.style.transform = `translate3d(${shiftX.toFixed(1)}px, ${shiftY.toFixed(1)}px, 0) rotate(${dynTilt.toFixed(2)}deg) scale(${dynScale.toFixed(3)})`;
            }
          }

          // 5. "ВСЕ КЕЙСЫ" stadium-pill glides very slowly in from the RIGHT across >1 full viewport of scroll
          if (allCasesBtn) {
            const btnTop = allBtnBaseTop - sy + liftSection;
            const enterP = Math.min(1, Math.max(0, (vh * 1.18 - btnTop) / (vh * 1.15)));
            const ease = 1 - Math.pow(1 - enterP, 1.45);
            const maxShift = Math.min(580, window.innerWidth * 0.40);
            const tx = (1 - ease) * maxShift;
            allCasesBtn.style.transform = `translate3d(${tx.toFixed(1)}px, 0, 0)`;
            allCasesBtn.style.opacity = (0.18 + ease * 0.82).toFixed(3);
          }

          // 6. Section 03 "УСЛУГИ" — Awwwards Depth Scale-Unfold heading + cascaded 3D-tilt rows (blur clears at ~0.50vh)
          if (servicesHeader) {
            applyBlockBlurReveal(servicesHeader, srvHeaderBaseTop - sy + liftSection, vh, 1.28, 0.78, 18, 38, {
              scaleFrom: 0.92,
              rotateX: 8,
            });
          }

          for (let i = 0; i < srvMetrics.length; i++) {
            const sm = srvMetrics[i];
            const top = sm.top - sy + liftSection;
            const bottom = top + sm.height;
            const titleEl = srvTitles[i];
            const descEl = srvDescs[i];
            if (titleEl && bottom > -120 && top < vh + 120) {
              const norm = Math.max(-1, Math.min(1, ((top + sm.height * 0.5) / vh - 0.5) * 2));
              // Clean opposing left/right horizontal parallax with safe clearance from left scroll ruler
              const shiftX = Math.max(18, 56 + norm * 48 * sm.dir);
              const txStr = `translate3d(${shiftX.toFixed(1)}px, 0, 0)`;
              titleEl.style.transform = txStr;
              if (descEl) descEl.style.transform = txStr;
            }
          }

          // 7. Section 04 Reviews — Scroll-Scrubbed Cinema Teleprompter + Portrait Curtain
          updateReviewsTeleprompter(vh, false);

          // 8. Section 05 "НАМ ДОВЕРЯЮТ" — Awwwards Orbital Parallax Dispersion on 9 Living Capsules (clears at ~0.50vh)
          if (trustHeader) {
            applyBlockBlurReveal(trustHeader, trustHeaderBaseTop - sy + liftSection, vh, 1.28, 0.78, 18, 36, {
              scaleFrom: 0.93,
              rotateX: 7,
            });
          }
          if (trustChips.length) {
            const cTop = trustCloudBaseTop - sy + liftSection;
            const xSpread = [-1.0, -0.45, 0, 0.45, 1.0, -0.78, -0.26, 0.26, 0.78];
            for (let i = 0; i < trustChips.length; i++) {
              const chip = trustChips[i];
              const vx = xSpread[i] || 0;
              const distFromCenter = Math.abs(vx);
              const rowDelay = i >= 5 ? 0.04 : 0;
              applyBlockBlurReveal(chip, cTop, vh, 1.28 - rowDelay - distFromCenter * 0.025, 0.74, 14, 34 + distFromCenter * 28, {
                shiftX: vx * 42,
                scaleFrom: 0.88,
                rotateX: 8,
                clearTransform: true,
              });
            }
          }

          // 9. Section 06 "ОБО МНЕ" — Manifesto Depth Pull + Split-Velocity Counter-Parallax Ribbons (clears at ~0.50vh)
          if (aboutHeader) {
            applyBlockBlurReveal(aboutHeader, aboutHeaderBaseTop - sy + liftSection, vh, 1.28, 0.78, 18, 36, {
              scaleFrom: 0.93,
              rotateX: 7,
            });
          }
          if (aboutGrid) {
            applyBlockBlurReveal(aboutGrid, aboutGridBaseTop - sy + liftSection, vh, 1.28, 0.78, 18, 44, {
              scaleFrom: 0.95,
              rotateX: 6,
            });
          }
          if (aboutLanes.length) {
            const rTop = aboutRibbonsBaseTop - sy + liftSection;
            const norm = Math.max(-1, Math.min(1, (rTop / vh - 0.5) * 2));
            const enterP = Math.min(1, Math.max(0, (vh * 1.26 - rTop) / (vh * 0.64)));
            const ease = enterP * enterP * (3 - 2 * enterP);
            for (let i = 0; i < aboutLanes.length; i++) {
              const lane = aboutLanes[i];
              const dir = i === 0 ? -1 : 1;
              const parallaxX = norm * 62 * dir;
              const ty = (1 - ease) * (28 + i * 14);
              lane.style.opacity = (0.08 + ease * 0.92).toFixed(3);
              lane.style.transform = `translate3d(${parallaxX.toFixed(1)}px, ${ty.toFixed(1)}px, 0)`;
              lane.style.filter = ease >= 0.992 ? 'none' : `blur(${((1 - ease) * 14).toFixed(1)}px)`;
            }
          }

          // 10. Section 07 Contact Brief & Footer early rack-focus entrance
          if (contactHeader) {
            applyBlockBlurReveal(contactHeader, contactHeaderBaseTop - sy + liftSection, vh, 1.28, 0.78, 18, 36, {
              scaleFrom: 0.93,
              rotateX: 7,
            });
          }
          if (briefFormEl) {
            applyBlockBlurReveal(briefFormEl, briefFormBaseTop - sy + liftSection, vh, 1.28, 0.66, 14, 36, {
              scaleFrom: 0.97,
              clearTransform: true,
            });
          }

          // 10B. Editorial Blog Section before Footer (early rack-focus reveal clearing at ~0.50vh)
          if (blogHeader) {
            applyBlockBlurReveal(blogHeader, blogHeaderBaseTop - sy + liftSection, vh, 1.28, 0.78, 18, 36, {
              scaleFrom: 0.93,
              rotateX: 7,
            });
          }
          if (blogSubbar) {
            applyBlockBlurReveal(blogSubbar, blogSubbarBaseTop - sy + liftSection, vh, 1.24, 0.68, 12, 24, {
              scaleFrom: 0.98,
              clearTransform: true,
            });
          }
          const blogColMap = [0, 1, 2, 0, 1, 2, 3, 0, 1, 2, 3, 0, 1, 2, 0, 1, 2, 3, 0, 1];
          for (let i = 0; i < blogCardMetrics.length; i++) {
            const bm = blogCardMetrics[i];
            const cardY = bm.top - sy + liftSection;
            if (cardY < -vh * 1.1 || cardY > vh * 1.9) continue;
            const colDelay = (blogColMap[i] || 0) * 0.025;
            applyBlockBlurReveal(bm.el, cardY, vh, 1.24 - colDelay, 0.64, 12, 28, {
              scaleFrom: 0.97,
              clearTransform: true,
            });
          }
          if (blogFooterCta) {
            applyBlockBlurReveal(blogFooterCta, blogFooterCtaBaseTop - sy + liftSection, vh, 1.24, 0.64, 10, 22, {
              scaleFrom: 0.98,
              clearTransform: true,
            });
          }

          // 11. Section 07 Footer Awwwards Scroll Choreography (WebGL portrait materialization + staggered UTP & line draw)
          if (siteFooterEl) {
            const fTop = siteFooterBaseTop - sy + liftSection;
            // Progress 0 when footer enters bottom of viewport -> 1 when footer fills screen
            const rawF = (vh * 1.02 - fTop) / (vh * 0.96);
            const fp = Math.min(1, Math.max(0, rawF));
            const fEase = fp * fp * (3 - 2 * fp);
            window.__footerRevealTarget = fEase;

            // Top UTP columns & (↑...) pill staggered cinema mask-up
            for (let i = 0; i < footerTopCols.length; i++) {
              const el = footerTopCols[i];
              const p = Math.min(1, Math.max(0, (fp - (0.28 + i * 0.08)) / 0.44));
              const e = p * p * (3 - 2 * p);
              if (e >= 0.992) {
                el.style.opacity = '1';
                el.style.transform = 'translate3d(0, 0, 0)';
                el.style.filter = 'none';
              } else {
                el.style.opacity = (0.04 + e * 0.96).toFixed(3);
                el.style.transform = `translate3d(0, ${((1 - e) * 28).toFixed(1)}px, 0)`;
                el.style.filter = `blur(${((1 - e) * 10).toFixed(1)}px)`;
              }
            }

            // Editorial nav wings staggered 3D lift (clears inline transform when settled so CSS :hover glide works)
            for (let i = 0; i < footerNavItems.length; i++) {
              const el = footerNavItems[i];
              const p = Math.min(1, Math.max(0, (fp - (0.34 + i * 0.06)) / 0.42));
              const e = p * p * (3 - 2 * p);
              if (e >= 0.992) {
                el.style.opacity = '1';
                el.style.transform = '';
                el.style.filter = 'none';
              } else {
                el.style.opacity = (0.04 + e * 0.96).toFixed(3);
                el.style.transform = `perspective(900px) translate3d(0, ${((1 - e) * 30).toFixed(1)}px, 0) rotateX(${((1 - e) * 12).toFixed(1)}deg)`;
                el.style.filter = `blur(${((1 - e) * 8).toFixed(1)}px)`;
              }
            }

            // Monumental "bypetrov" wordmark rises from depth with gentle rack-focus
            if (footerWordStackEl) {
              const wp = Math.min(1, Math.max(0, (fp - 0.44) / 0.48));
              const we = wp * wp * (3 - 2 * wp);
              if (we >= 0.992) {
                footerWordStackEl.style.opacity = '1';
                footerWordStackEl.style.transform = 'translate3d(0, 0, 0) scale(1)';
                footerWordStackEl.style.filter = 'none';
              } else {
                const sc = 0.93 + we * 0.07;
                footerWordStackEl.style.opacity = (0.04 + we * 0.96).toFixed(3);
                footerWordStackEl.style.transform = `translate3d(0, ${((1 - we) * 42).toFixed(1)}px, 0) scale(${sc.toFixed(4)})`;
                footerWordStackEl.style.filter = `blur(${((1 - we) * 14).toFixed(1)}px)`;
              }
            }
            if (footerLegalRow) {
              const cp = Math.min(1, Math.max(0, (fp - 0.56) / 0.38));
              footerLegalRow.style.opacity = (cp * cp * (3 - 2 * cp)).toFixed(3);
            }
          }
        }
      }

      // Sleep-on-idle unified RAF loop: 0% CPU when not scrolling and no #cases marquee is visible
      let scrollLoopRaf = 0;
      function hasActiveMarquee() {
        if (reducedMotion) return false;
        for (let i = 0; i < marqueeTracks.length; i++) {
          if (marqueeTracks[i].inView && marqueeTracks[i].halfW > 1) return true;
        }
        return false;
      }
      function wakeScrollLoop() {
        if (!scrollLoopRaf) {
          lastTs = 0;
          scrollLoopRaf = requestAnimationFrame(tick);
        }
      }

      function tick(ts) {
        scrollLoopRaf = 0;
        const dt = lastTs ? Math.min(0.05, (ts - lastTs) * 0.001) : 0.016;
        lastTs = ts;

        if (scrollActive) {
          const lerp = 1 - Math.exp(-8.2 * dt);
          const diff = targetY - currentY;
          if (Math.abs(diff) > 0.6) {
            currentY += diff * lerp;
            if (enableSmoothWheel) window.scrollTo(0, currentY);
            applyFrame(currentY);
          } else {
            currentY = targetY;
            if (enableSmoothWheel) window.scrollTo(0, currentY);
            applyFrame(currentY);
            scrollActive = false;
          }
        }

        // Smoothed scroll velocity (px/s) accelerates ALL marquees smoothly to the LEFT (<-), never pauses on hover
        const instantVel = (currentY - prevScrollY) / Math.max(0.008, dt);
        prevScrollY = currentY;
        const velLerp = 1 - Math.exp(-9.5 * dt);
        smoothVel += (instantVel - smoothVel) * velLerp;
        if (Math.abs(smoothVel) < 0.5) smoothVel = 0;

        const marqueeOn = hasActiveMarquee();
        if (marqueeOn) {
          const boost = Math.min(1500, Math.abs(smoothVel) * 0.48);
          for (let i = 0; i < marqueeTracks.length; i++) {
            const m = marqueeTracks[i];
            if (!m.inView || m.halfW <= 1) continue;
            const speed = m.baseSpeed + boost;
            m.offset = (m.offset + speed * dt) % m.halfW;
            // Moving from 0 -> -halfW glides smoothly to the LEFT (<-)
            m.el.style.transform = `translate3d(${(-m.offset).toFixed(1)}px, 0, 0)`;
          }
        }

        if (scrollActive || marqueeOn || Math.abs(smoothVel) > 0.5) {
          scrollLoopRaf = requestAnimationFrame(tick);
        }
      }
      wakeScrollLoop();

      function startLoop() {
        scrollActive = true;
        wakeScrollLoop();
      }

      if (enableSmoothWheel) {
        window.addEventListener('wheel', (e) => {
          if (e.ctrlKey) return;
          e.preventDefault();
          const liveMax = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
          cachedMaxScroll = liveMax;
          let delta = e.deltaY;
          if (e.deltaMode === 1) delta *= 32;
          else if (e.deltaMode === 2) delta *= window.innerHeight;
          // At exact top/bottom edges, stop pushing into the wall (prevents magnetic stickiness)
          if ((currentY >= liveMax - 0.5 && delta > 0) || (currentY <= 0.5 && delta < 0)) {
            targetY = Math.min(liveMax, Math.max(0, currentY));
            scrollActive = false;
            return;
          }
          // Instant direction reversal: drop stale momentum opposite to user's new scroll direction
          if ((delta < 0 && targetY > currentY) || (delta > 0 && targetY < currentY)) {
            targetY = currentY;
          }
          targetY = Math.min(liveMax, Math.max(0, targetY + delta * 0.78));
          startLoop();
        }, { passive: false });

        document.querySelectorAll('a[href^="#"]').forEach((link) => {
          link.addEventListener('click', (e) => {
            const id = link.getAttribute('href').slice(1);
            const targetEl = id === 'top' ? null : document.getElementById(id);
            if (id !== 'top' && !targetEl) return;
            e.preventDefault();
            const dest = id === 'top'
              ? 0
              : Math.max(0, targetEl.offsetTop - ((id === 'cases' || id === 'services') ? window.innerHeight * 0.22 : 0));
            targetY = Math.min(cachedMaxScroll, dest);
            startLoop();
          });
        });
      }

      window.addEventListener('scroll', () => {
        if (scrollActive) return;
        const sy = window.scrollY;
        if (Math.abs(sy - currentY) > 1.5) {
          targetY = sy;
          currentY = sy;
          applyFrame(currentY);
        }
      }, { passive: true });

      window.addEventListener('resize', () => {
        measureLayout();
        targetY = Math.min(cachedMaxScroll, targetY);
        applyFrame(currentY);
      });

      applyFrame(currentY);
    })();

    } finally {
      window.addEventListener = _origAdd;
      homeCleanups.push(() => {
        _added.forEach(([type, listener, options]) => {
          try { window.removeEventListener(type, listener, options); } catch {}
        });
      });
    }
  })(scopedRAF);

  // 6. Trust Living Capsules
  if (document.getElementById('trustCloud')) {
    const _origSetInterval = window.setInterval.bind(window);
    const _intervals = [];
    const scopedInterval = (fn, ms) => {
      const id = _origSetInterval(() => {
        if (epoch !== homeEpoch) return;
        fn();
      }, ms);
      _intervals.push(id);
      return id;
    };
    homeCleanups.push(() => _intervals.forEach((id) => window.clearInterval(id)));
    (function(setInterval) {
    (function initTrustCapsules() {
      const chips = Array.from(document.querySelectorAll('#trustCloud .trust-chip'));
      if (!chips.length) return;
      let idx = 0;
      let hovered = false;

      function setActive(i) {
        chips.forEach((c, n) => c.classList.toggle('is-pulse', n === i));
      }

      chips.forEach((c, n) => {
        c.addEventListener('pointerenter', () => { hovered = true; idx = n; setActive(n); });
        c.addEventListener('pointerleave', () => { hovered = false; });
      });

      if (!reducedMotion) {
        setInterval(() => {
          if (!hovered && !document.hidden) {
            idx = (idx + 1) % chips.length;
            setActive(idx);
          }
        }, 1600);
      }
    })();

    })(scopedInterval);
  }

  // 7. About Dual Stack Ribbons
  if (document.getElementById('aboutTrackA')) {
    (function initAboutRibbons() {
      const trackA = document.getElementById('aboutTrackA');
      const trackB = document.getElementById('aboutTrackB');
      if (!trackA || !trackB) return;

      const ICONS = {
        figma: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M9 3h3v6H9a3 3 0 0 1 0-6zm3 0h3a3 3 0 0 1 0 6h-3V3zM9 9h3v6H9a3 3 0 0 1 0-6zm6 0a3 3 0 1 1 0 6 3 3 0 0 1 0-6zm-6 6h3v3a3 3 0 1 1-3-3z"/></svg>',
        framer: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M5 3h14v6h-7l7 6H5v-6h7L5 3zm0 12h7v6l-7-6z"/></svg>',
        webflow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M3 6l3.6 12L11 9.5 14.5 18 21 6"/></svg>',
        tilda: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="9"/><path d="M8 9.5c1-1.3 2.5-1.3 4 0s3 1.3 4 0M12 9.5V17"/></svg>',
        gsap: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 17c4-10 8-10 10-4s4 6 6-6"/></svg>',
        lenis: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 4v16M7 15l5 5 5-5"/></svg>',
        three: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M12 3l8.5 15H3.5L12 3zm0 6.5l4.2 7.5H7.8L12 9.5z"/></svg>',
        glsl: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><polygon points="12 3 20 7.5 20 16.5 12 21 4 16.5 4 7.5"/><path d="M12 12l8-4.5M12 12v9M12 12L4 7.5"/></svg>',
        ogl: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="8"/><ellipse cx="12" cy="12" rx="8" ry="3.2"/></svg>',
        pixi: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 3l2.2 6.8L21 12l-6.8 2.2L12 21l-2.2-6.8L3 12l6.8-2.2L12 3z"/></svg>',
        ts: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="18" height="18" rx="3"/><path d="M7.5 11h5M10 11v6"/></svg>',
        js: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="18" height="18" rx="3"/><path d="M10.5 10v5.5a1.8 1.8 0 0 1-3.4.7"/></svg>',
        py: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 3c-3 0-4 1.2-4 3v2h4v1H6.5C4.5 9 3 10.5 3 13s1.5 4 3.5 4H8v-2c0-1.7 1.3-3 3-3h4c1.5 0 2.5-1 2.5-2.5V6c0-1.8-1.5-3-5.5-3z"/></svg>',
        node: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><polygon points="12 2.5 20.5 7.5 20.5 16.5 12 21.5 3.5 16.5 3.5 7.5"/></svg>',
        code: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M8 8l-4 4 4 4M16 8l4 4-4 4M13.5 6l-3 12"/></svg>',
        php: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><ellipse cx="12" cy="12" rx="9.5" ry="6"/></svg>',
        cms: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="4" width="18" height="6" rx="2"/><rect x="3" y="14" width="18" height="6" rx="2"/></svg>',
        ai: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 2l2 6 6 2-6 2-2 6-2-6-6-2 6-2 2-6z"/></svg>',
        mkt: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 18l5-5 4 4 7-9M15 8h5v5"/></svg>',
      };

      const rowA = [
        ['Figma', 'figma'], ['Framer', 'framer'], ['Webflow', 'webflow'], ['Tilda', 'tilda'],
        ['GSAP', 'gsap'], ['Lenis', 'lenis'], ['Three.js', 'three'], ['GLSL', 'glsl'], ['OGL', 'ogl'], ['PixiJS', 'pixi'],
      ];
      const rowB = [
        ['TypeScript', 'ts'], ['JavaScript', 'js'], ['Python', 'py'], ['Node.js', 'node'],
        ['HTML / CSS', 'code'], ['PHP', 'php'], ['Headless CMS', 'cms'], ['AI Creator', 'ai'], ['Маркетинг и продажи', 'mkt'],
      ];

      const make = (arr) => arr.map(([l, k]) => `<span class="stack-pill">${ICONS[k]}${l}</span>`).join('');
      const htmlA = make(rowA);
      const htmlB = make(rowB);
      trackA.innerHTML = htmlA + htmlA;
      trackB.innerHTML = htmlB + htmlB;
    })();

  }

  // 8. Live Hover Motion Reels inside Case Cards (lazy-loaded on desktop hover, 0 bytes initial cost)
  if (!reducedMotion && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    document.querySelectorAll('.case-card[data-reel]').forEach((card) => {
      const src = card.getAttribute('data-reel');
      if (!src) return;
      let vid = null;
      const onEnter = () => {
        if (!vid) {
          vid = document.createElement('video');
          vid.className = 'case-video';
          vid.muted = true;
          vid.loop = true;
          vid.playsInline = true;
          vid.preload = 'auto';
          vid.src = src;
          vid.addEventListener('canplay', () => {
            card.classList.add('is-video-ready');
          }, { once: true });
          const wrap = card.querySelector('.case-bg-wrap');
          if (wrap) wrap.appendChild(vid);
        }
        vid.play().catch(() => {});
      };
      const onLeave = () => {
        if (vid) vid.pause();
      };
      card.addEventListener('pointerenter', onEnter);
      card.addEventListener('pointerleave', onLeave);
      homeCleanups.push(() => {
        card.removeEventListener('pointerenter', onEnter);
        card.removeEventListener('pointerleave', onLeave);
        if (vid) { vid.pause(); vid.src = ''; }
      });
    });
  }

  // 9. Quiet Obsidian FAQ Accordion
  document.querySelectorAll('[data-faq-trigger]').forEach((btn) => {
    const onFaq = () => {
      const item = btn.closest('.faq-item');
      if (!item) return;
      const isOpen = item.classList.contains('is-open');
      document.querySelectorAll('.faq-item.is-open').forEach((other) => {
        if (other !== item) {
          other.classList.remove('is-open');
          other.querySelector('[data-faq-trigger]')?.setAttribute('aria-expanded', 'false');
        }
      });
      item.classList.toggle('is-open', !isOpen);
      btn.setAttribute('aria-expanded', !isOpen ? 'true' : 'false');
    };
    btn.addEventListener('click', onFaq);
    homeCleanups.push(() => btn.removeEventListener('click', onFaq));
  });

  // 10. Project Estimator & Live Brief Form
  homeCleanups.push(initEstimatorAndBrief());
}
