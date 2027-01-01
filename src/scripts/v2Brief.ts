// @ts-nocheck
import { playSuccess, playTick } from './soundEngine';

const ESTIMATE_CONFIG = {
  types: {
    web: {
      base: 65000,
      days: [7, 12],
      chip: 'Сайт или лендинг',
      labelRu: 'Сайт или лендинг',
      labelEn: 'Website or landing page',
      light: [-110, -55, 1.0],
      scopeRu: [
        { k: 'Арт-дирекшн', t: 'Индивидуальный прототип и дизайн в Figma' },
        { k: 'Скорость', t: 'Чистый код Astro без конструкторов (PageSpeed 95+)' },
        { k: 'Индексация', t: 'SEO, GEO-разметка, Метрика и заявки в Telegram' },
        { k: 'Свобода', t: 'Передача всех исходников и 30 дней гарантии' },
      ],
      scopeEn: [
        { k: 'Art Direction', t: 'Custom wireframe and Figma visual system' },
        { k: 'Performance', t: 'Clean Astro code without builders (95+ PageSpeed)' },
        { k: 'Discovery', t: 'SEO, GEO schema, analytics, and Telegram leads' },
        { k: 'Ownership', t: '100% source handoff plus 30 days of warranty' },
      ],
    },
    shop: {
      base: 120000,
      days: [14, 24],
      chip: 'Интернет-магазин',
      labelRu: 'Интернет-магазин',
      labelEn: 'E-commerce storefront',
      light: [80, -15, 1.24],
      scopeRu: [
        { k: 'Витрина', t: 'Каталог с мгновенными фильтрами и избранным' },
        { k: 'Оплата', t: 'ЮKassa, Т-Банк, СБП и фискальные чеки 54-ФЗ' },
        { k: 'Управление', t: 'Админ-панель и заказы в Telegram за секунду' },
        { k: 'Рост', t: 'YML-фид, SEO категорий и загрузка 95+' },
      ],
      scopeEn: [
        { k: 'Storefront', t: 'Catalog with instant filters, cart, and wishlist' },
        { k: 'Checkout', t: 'Online card & split payments with receipts' },
        { k: 'Operations', t: 'Admin dashboard and live Telegram order alerts' },
        { k: 'Scale', t: 'Category SEO structure and sub-second speed' },
      ],
    },
    bot: {
      base: 75000,
      days: [10, 18],
      chip: 'Telegram Mini App',
      labelRu: 'Telegram Mini App',
      labelEn: 'Telegram Mini App',
      light: [-30, 55, 1.12],
      scopeRu: [
        { k: 'Нативность', t: 'Интерфейс каталога или записи внутри Telegram' },
        { k: 'Чекаут', t: 'Приём оплаты и статусы без выхода из мессенджера' },
        { k: 'Удержание', t: 'Автонапоминания и возврат клиентов по базе' },
        { k: 'Связка', t: 'Прямая интеграция с CRM или Google Таблицами' },
      ],
      scopeEn: [
        { k: 'Native UI', t: 'Catalog or booking experience inside Telegram' },
        { k: 'Payments', t: 'In-app checkout and real-time order statuses' },
        { k: 'Retention', t: 'Automated reminders and client notifications' },
        { k: 'Pipeline', t: 'Direct CRM or webhook integration' },
      ],
    },
    brand: {
      base: 60000,
      days: [10, 14],
      chip: 'Брендинг',
      labelRu: 'Брендинг и стиль',
      labelEn: 'Brand identity',
      light: [120, -65, 0.96],
      scopeRu: [
        { k: 'Концепция', t: '2-3 сильные версии знака с защитой смысла' },
        { k: 'Система', t: 'Шрифтовая пара, палитра и визуальные паттерны' },
        { k: 'Исходники', t: 'Полный векторный архив SVG, PDF, EPS и PNG' },
        { k: 'Носители', t: 'Лаконичный гайдлайн и шаблоны под соцсети' },
      ],
      scopeEn: [
        { k: 'Concept', t: '2-3 distinct logo directions with rationale' },
        { k: 'System', t: 'Typography, color palette, and layout rules' },
        { k: 'Sources', t: 'Full vector pack (SVG, PDF, EPS, PNG)' },
        { k: 'Assets', t: 'Concise guideline and social templates' },
      ],
    },
    ai: {
      base: 80000,
      days: [7, 14],
      chip: 'ИИ и автоматизация',
      labelRu: 'ИИ и автоматизация',
      labelEn: 'AI & automation',
      light: [30, 75, 1.28],
      scopeRu: [
        { k: 'Знания', t: 'ИИ-ассистент, обученный на ваших прайсах и базе' },
        { k: 'Продажи', t: 'Квалификация лидов 24/7 и передача в CRM' },
        { k: 'Контроль', t: 'Защита от галлюцинаций и перевод на менеджера' },
        { k: 'Прозрачность', t: 'Логи диалогов, аналитика и инструкция запуска' },
      ],
      scopeEn: [
        { k: 'Knowledge', t: 'AI assistant trained on your real business data' },
        { k: 'Sales 24/7', t: 'Lead qualification routed into CRM/Telegram' },
        { k: 'Guardrails', t: 'Strict accuracy rules and human handoff' },
        { k: 'Visibility', t: 'Conversation logs, analytics, and handover docs' },
      ],
    },
  },
  tiers: {
    start: {
      mult: 1.0,
      dayMult: 0.9,
      labelRu: 'Старт',
      labelEn: 'Start',
      noteRu: 'Чистая база и быстрый выход в рекламу',
      noteEn: 'Clean foundation and fast launch',
    },
    flagship: {
      mult: 1.35,
      dayMult: 1.2,
      labelRu: 'Флагман',
      labelEn: 'Flagship',
      noteRu: 'Индивидуальный моушн и SEO/GEO',
      noteEn: 'Custom motion and SEO/GEO architecture',
    },
    ecosystem: {
      mult: 1.85,
      dayMult: 1.55,
      labelRu: 'Экосистема',
      labelEn: 'Ecosystem',
      noteRu: 'Оплаты, личный кабинет, CRM и ИИ-логика',
      noteEn: 'Payments, client portal, CRM & AI flows',
    },
  },
  paces: {
    normal: { mult: 1.0, dayMult: 1.0, timingChip: 'В течение месяца', labelRu: 'Спокойный темп', labelEn: 'Standard pace' },
    fast: { mult: 1.25, dayMult: 0.72, timingChip: 'Срочно', labelRu: 'Ускоренный запуск', labelEn: 'Fast-track' },
  },
};

function formatSpaced(n: number): string {
  return String(Math.round(n / 1000) * 1000).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
}

function setOdometer(el: HTMLElement | null, num: number): void {
  if (!el) return;
  const formatted = formatSpaced(num);
  el.setAttribute('aria-label', formatted);
  const chars = formatted.split('');
  if (el.dataset.len !== String(chars.length)) {
    el.dataset.len = String(chars.length);
    el.innerHTML = chars
      .map((ch) => {
        if (ch === ' ') return '<span class="est-odo-sep" aria-hidden="true"></span>';
        let digs = '';
        for (let d = 0; d <= 9; d++) digs += `<span>${d}</span>`;
        return `<span class="est-odo-col" aria-hidden="true"><span class="est-odo-strip">${digs}</span></span>`;
      })
      .join('');
  }
  let colIdx = 0;
  const strips = el.querySelectorAll<HTMLElement>('.est-odo-strip');
  chars.forEach((ch) => {
    if (ch === ' ') return;
    const d = parseInt(ch, 10);
    const strip = strips[colIdx++];
    if (strip) {
      strip.style.transitionDelay = `${colIdx * 26}ms`;
      strip.style.transform = `translate3d(0, ${-d * 1.04}em, 0)`;
    }
  });
}

export function initEstimatorAndBrief(): () => void {
  const cleanups: (() => void)[] = [];

  // 1. FRAMELESS ORBITAL RACK-FOCUS ESTIMATOR
  const estRoot = document.getElementById('estimate');
  if (estRoot) {
    const typeOrder = ['web', 'shop', 'bot', 'brand', 'ai'];
    const state = { type: 'shop', activeIdx: 1, tier: 'flagship', pace: 'normal' };

    const odoEl = document.getElementById('estOdo');
    const priceLineEl = estRoot.querySelector<HTMLElement>('.est-price-line');
    const termEl = document.getElementById('estTermValue');
    const tierNoteEl = document.getElementById('estTierNote');
    const scopeEl = document.getElementById('estScope');
    const ambientEl = document.getElementById('estAmbient');
    const transferBtn = document.getElementById('estTransferBtn');
    const arcTicksEl = document.getElementById('estArcTicks');
    const reticlePingEl = document.getElementById('estReticlePing');
    const arcItems = Array.from(estRoot.querySelectorAll<HTMLButtonElement>('.est-arc-item'));

    let ticksOffset = 0;
    let isRevealed = false;
    let flashTimer = 0;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function triggerReticlePing() {
      if (!reticlePingEl || prefersReduced) return;
      reticlePingEl.classList.remove('is-ping');
      void reticlePingEl.getBoundingClientRect();
      reticlePingEl.classList.add('is-ping');
    }

    function triggerPriceFlash() {
      if (!priceLineEl || prefersReduced) return;
      priceLineEl.classList.add('is-flash');
      if (flashTimer) window.clearTimeout(flashTimer);
      flashTimer = window.setTimeout(() => priceLineEl.classList.remove('is-flash'), 340);
    }

    function compute() {
      const t = ESTIMATE_CONFIG.types[state.type];
      const tr = ESTIMATE_CONFIG.tiers[state.tier];
      const pc = ESTIMATE_CONFIG.paces[state.pace];
      const price = Math.round((t.base * tr.mult * pc.mult) / 1000) * 1000;
      const dMin = Math.max(5, Math.round(t.days[0] * tr.dayMult * pc.dayMult));
      const dMax = Math.max(dMin + 3, Math.round(t.days[1] * tr.dayMult * pc.dayMult));
      return { t, tr, pc, price, dMin, dMax };
    }

    function positionArc() {
      const isCompact = window.innerWidth <= 1024;
      const n = arcItems.length;
      arcItems.forEach((btn, i) => {
        // Wrap modular offset into [-2, -1, 0, 1, 2] so active always orbits into apex center!
        let diff = i - state.activeIdx;
        if (diff > 2) diff -= n;
        if (diff < -2) diff += n;

        const abs = Math.abs(diff);
        const isActive = diff === 0;
        btn.classList.toggle('is-active', isActive);
        btn.setAttribute('aria-selected', isActive ? 'true' : 'false');

        if (isCompact) {
          btn.style.transform = isActive ? 'scale(1.04)' : 'scale(0.92)';
          btn.style.opacity = isActive ? '1' : '0.44';
          btn.style.filter = isActive ? 'none' : 'blur(0.7px)';
          return;
        }

        // Monumental semicircular arc coordinates (convex curve bowing toward focal reticle at x=196)
        const spread = isRevealed || prefersReduced ? 1 : 0.28;
        const angleRad = diff * 0.45 * spread;
        const radius = 242;
        const arcX = Math.cos(angleRad) * radius - radius + 196;
        const arcY = Math.sin(angleRad) * radius;
        const rot = diff * 4.2 * spread;
        const sc = isActive ? 1.05 : abs === 1 ? 0.88 : 0.78;
        const op = !isRevealed && !prefersReduced ? 0 : isActive ? 1 : abs === 1 ? 0.54 : 0.34;
        const bl = !isRevealed && !prefersReduced ? 8 : isActive ? 0 : abs === 1 ? 1.8 : 3.2;

        btn.style.transform = `translate3d(${arcX.toFixed(1)}px, calc(-50% + ${arcY.toFixed(1)}px), 0) rotate(${rot.toFixed(1)}deg) scale(${sc.toFixed(3)})`;
        btn.style.opacity = op.toFixed(2);
        btn.style.filter = bl > 0 ? `blur(${bl.toFixed(1)}px)` : 'none';
      });

      // Center active item inside horizontal ribbon on compact viewports
      if (isCompact) {
        const listEl = document.getElementById('estArcList');
        const activeBtn = arcItems[state.activeIdx];
        if (listEl && activeBtn) {
          const targetLeft = activeBtn.offsetLeft - (listEl.clientWidth - activeBtn.offsetWidth) * 0.5;
          listEl.scrollTo({ left: Math.max(0, targetLeft), behavior: 'smooth' });
        }
      }
    }

    function syncBeam(railId: string, beamId: string) {
      const rail = document.getElementById(railId);
      const beam = document.getElementById(beamId);
      const active = rail?.querySelector<HTMLElement>('.est-optic-btn.is-active');
      if (!rail || !beam || !active) return;
      beam.style.width = `${active.offsetWidth}px`;
      beam.style.transform = `translate3d(${active.offsetLeft}px, 0, 0)`;
    }

    let swapTimer = 0;
    function renderEstimate(animateScope = true) {
      const { t, tr, price, dMin, dMax } = compute();
      const isEn = document.documentElement.lang === 'en';

      positionArc();
      setOdometer(odoEl, price);

      if (termEl) {
        termEl.textContent = isEn ? `${dMin}-${dMax} days` : `${dMin}-${dMax} дней`;
      }
      if (tierNoteEl) {
        tierNoteEl.textContent = isEn ? tr.noteEn : tr.noteRu;
      }
      if (ambientEl && t.light) {
        const multScale = state.tier === 'ecosystem' ? 1.24 : state.tier === 'flagship' ? 1.06 : 0.88;
        ambientEl.style.transform = `translate(calc(-50% + ${t.light[0]}px), calc(-50% + ${t.light[1]}px)) scale(${(t.light[2] * multScale).toFixed(2)})`;
      }

      if (scopeEl) {
        const list = isEn ? t.scopeEn : t.scopeRu;
        const html = list
          .map(
            (row, idx) =>
              `<div class="est-scope-item" style="transition-delay:${idx * 35}ms"><span class="est-scope-kicker">${row.k}</span><span class="est-scope-text">${row.t}</span></div>`
          )
          .join('');
        if (animateScope) {
          scopeEl.classList.add('is-swapping');
          if (swapTimer) window.clearTimeout(swapTimer);
          swapTimer = window.setTimeout(() => {
            scopeEl.innerHTML = html;
            requestAnimationFrame(() => scopeEl.classList.remove('is-swapping'));
          }, 190);
        } else {
          scopeEl.innerHTML = html;
        }
      }

      requestAnimationFrame(() => {
        syncBeam('estTierRail', 'estTierBeam');
        syncBeam('estPaceRail', 'estPaceBeam');
      });
    }

    arcItems.forEach((btn, idx) => {
      const onPick = () => {
        if (idx === state.activeIdx) return;
        const n = arcItems.length;
        let diff = idx - state.activeIdx;
        if (diff > 2) diff -= n;
        if (diff < -2) diff += n;
        ticksOffset -= diff * 36;
        if (arcTicksEl) arcTicksEl.style.strokeDashoffset = `${ticksOffset}`;

        state.activeIdx = idx;
        state.type = btn.dataset.estType || typeOrder[idx];
        playTick();
        triggerReticlePing();
        triggerPriceFlash();
        renderEstimate(true);
      };
      btn.addEventListener('click', onPick);
      cleanups.push(() => btn.removeEventListener('click', onPick));
    });

    // Keyboard Up/Down orbital spin when focused on category tabs
    const arcStageEl = document.getElementById('estArcStage');
    if (arcStageEl) {
      const onKey = (e: KeyboardEvent) => {
        if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
        e.preventDefault();
        const dir = e.key === 'ArrowDown' ? 1 : -1;
        const nextIdx = (state.activeIdx + dir + arcItems.length) % arcItems.length;
        arcItems[nextIdx]?.click();
        arcItems[nextIdx]?.focus();
      };
      arcStageEl.addEventListener('keydown', onKey);
      cleanups.push(() => arcStageEl.removeEventListener('keydown', onKey));
    }

    estRoot.querySelectorAll<HTMLButtonElement>('[data-est-tier]').forEach((btn) => {
      const onTier = () => {
        estRoot.querySelectorAll('[data-est-tier]').forEach((b) => b.classList.remove('is-active'));
        btn.classList.add('is-active');
        state.tier = btn.dataset.estTier || 'flagship';
        playTick();
        triggerPriceFlash();
        renderEstimate(false);
      };
      btn.addEventListener('click', onTier);
      cleanups.push(() => btn.removeEventListener('click', onTier));
    });

    estRoot.querySelectorAll<HTMLButtonElement>('[data-est-pace]').forEach((btn) => {
      const onPace = () => {
        estRoot.querySelectorAll('[data-est-pace]').forEach((b) => b.classList.remove('is-active'));
        btn.classList.add('is-active');
        state.pace = btn.dataset.estPace || 'normal';
        playTick();
        triggerPriceFlash();
        renderEstimate(false);
      };
      btn.addEventListener('click', onPace);
      cleanups.push(() => btn.removeEventListener('click', onPace));
    });

    const onResize = () => {
      positionArc();
      syncBeam('estTierRail', 'estTierBeam');
      syncBeam('estPaceRail', 'estPaceBeam');
    };
    window.addEventListener('resize', onResize, { passive: true });
    cleanups.push(() => window.removeEventListener('resize', onResize));

    const onLang = () => renderEstimate(false);
    window.addEventListener('vp:lang-change', onLang);
    cleanups.push(() => window.removeEventListener('vp:lang-change', onLang));

    if (transferBtn) {
      const onTransfer = () => {
        const { t, tr, pc, price, dMin, dMax } = compute();
        playTick();

        const multiWrap = document.querySelector('[data-brief-multi]');
        if (multiWrap) {
          multiWrap.querySelectorAll<HTMLButtonElement>('.bp-chip').forEach((chip) => {
            chip.classList.toggle('is-active', chip.dataset.serviceChip === t.chip);
          });
        }

        const singleWrap = document.querySelector('[data-brief-single]');
        if (singleWrap) {
          singleWrap.querySelectorAll<HTMLButtonElement>('.bp-chip').forEach((chip) => {
            chip.classList.toggle('is-active', chip.dataset.timingChip === pc.timingChip);
          });
        }

        const isEn = document.documentElement.lang === 'en';
        const summary = isEn
          ? `${t.labelEn} · ${tr.labelEn} · ${pc.labelEn} (from ${formatSpaced(price)} ₽, ${dMin}-${dMax} days)`
          : `${t.labelRu} · ${tr.labelRu} · ${pc.labelRu} (от ${formatSpaced(price)} ₽, ${dMin}-${dMax} дн.)`;

        const hiddenInput = document.getElementById('briefEstimateHidden') as HTMLInputElement | null;
        const banner = document.getElementById('briefEstBanner');
        const bannerTxt = document.getElementById('briefEstBannerText');
        if (hiddenInput) hiddenInput.value = summary;
        if (bannerTxt) bannerTxt.textContent = summary;
        if (banner) banner.hidden = false;

        const contactEl = document.getElementById('contact');
        if (contactEl) {
          contactEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
          setTimeout(() => document.getElementById('briefName')?.focus({ preventScroll: true }), 550);
        }
      };
      transferBtn.addEventListener('click', onTransfer);
      cleanups.push(() => transferBtn.removeEventListener('click', onTransfer));
    }

    // Scroll-triggered Awwwards Optical Instrument entrance (arc draw + fan-out + 0 -> price odometer roll)
    if (prefersReduced || !('IntersectionObserver' in window)) {
      isRevealed = true;
      estRoot.classList.add('is-revealed');
      renderEstimate(false);
    } else {
      // Seed odometer at 000 000 before section enters viewport so digits roll dramatically on reveal
      setOdometer(odoEl, 0);
      positionArc();
      const triggerReveal = () => {
        if (isRevealed) return;
        isRevealed = true;
        estRoot.classList.add('is-revealed');
        requestAnimationFrame(() => {
          renderEstimate(false);
          triggerReticlePing();
        });
      };
      const io = new IntersectionObserver(
        (entries) => {
          if (entries.some((e) => e.isIntersecting)) {
            triggerReveal();
            io.disconnect();
          }
        },
        { threshold: 0.22 }
      );
      io.observe(estRoot);
      cleanups.push(() => io.disconnect());
    }

    cleanups.push(() => {
      if (swapTimer) window.clearTimeout(swapTimer);
      if (flashTimer) window.clearTimeout(flashTimer);
    });
  }

  // 2. LIVE BRIEF FORM (Yandex Cloud Function + 152-FZ + UTM)
  const form = document.getElementById('briefForm') as HTMLFormElement | null;
  if (form) {
    // Multi chips
    form.querySelectorAll('[data-brief-multi]').forEach((wrap) => {
      const onClick = (ev: Event) => {
        const b = (ev.target as HTMLElement)?.closest('.bp-chip');
        if (b) b.classList.toggle('is-active');
      };
      wrap.addEventListener('click', onClick);
      cleanups.push(() => wrap.removeEventListener('click', onClick));
    });

    // Single chips
    form.querySelectorAll('[data-brief-single]').forEach((wrap) => {
      const onClick = (ev: Event) => {
        const b = (ev.target as HTMLElement)?.closest('.bp-chip');
        if (!b) return;
        wrap.querySelectorAll('.bp-chip').forEach((c) => c.classList.remove('is-active'));
        b.classList.add('is-active');
      };
      wrap.addEventListener('click', onClick);
      cleanups.push(() => wrap.removeEventListener('click', onClick));
    });

    // Clear estimate banner
    const clearEstBtn = document.getElementById('briefEstBannerClear');
    if (clearEstBtn) {
      const onClearEst = () => {
        const hiddenInput = document.getElementById('briefEstimateHidden') as HTMLInputElement | null;
        const banner = document.getElementById('briefEstBanner');
        if (hiddenInput) hiddenInput.value = '';
        if (banner) banner.hidden = true;
      };
      clearEstBtn.addEventListener('click', onClearEst);
      cleanups.push(() => clearEstBtn.removeEventListener('click', onClearEst));
    }

    // Segmented contact switcher
    const seg = document.getElementById('briefSeg');
    const thumb = document.getElementById('briefSegThumb');
    const contactLabel = document.getElementById('briefContactLabel');
    let activeChannel = 'Telegram';
    if (seg && thumb) {
      const btns = Array.from(seg.querySelectorAll<HTMLButtonElement>('.seg-btn'));
      const moveThumb = (idx: number) => {
        const b = btns[idx];
        if (!b) return;
        thumb.style.width = b.offsetWidth + 'px';
        thumb.style.transform = `translate3d(${b.offsetLeft - 4}px, 0, 0)`;
      };
      requestAnimationFrame(() => moveThumb(0));
      const onResize = () => {
        const i = btns.findIndex((b) => b.classList.contains('is-active'));
        moveThumb(Math.max(0, i));
      };
      window.addEventListener('resize', onResize, { passive: true });
      cleanups.push(() => window.removeEventListener('resize', onResize));

      btns.forEach((b, idx) => {
        const onSeg = () => {
          btns.forEach((x) => x.classList.remove('is-active'));
          b.classList.add('is-active');
          activeChannel = b.textContent?.trim() || 'Telegram';
          moveThumb(idx);
          if (contactLabel && b.dataset.ph) contactLabel.textContent = b.dataset.ph;
        };
        b.addEventListener('click', onSeg);
        cleanups.push(() => b.removeEventListener('click', onSeg));
      });
    }

    // File dropzone
    const fInput = document.getElementById('briefFileInput') as HTMLInputElement | null;
    const fZone = document.getElementById('briefFileZone');
    const fTag = document.getElementById('briefFileTag');
    const fName = document.getElementById('briefFileName');
    const fClear = document.getElementById('briefFileClear');
    let attachedFileName = '';
    const showFile = (file?: File) => {
      if (!file || !fName || !fTag) return;
      attachedFileName = file.name;
      fName.textContent = file.name.length > 26 ? file.name.slice(0, 23) + '...' : file.name;
      fTag.classList.add('has-file');
    };
    if (fInput) {
      const onFileChange = () => showFile(fInput.files?.[0]);
      fInput.addEventListener('change', onFileChange);
      cleanups.push(() => fInput.removeEventListener('change', onFileChange));
    }
    if (fZone) {
      const onOver = (e: DragEvent) => { e.preventDefault(); fZone.classList.add('is-drag'); };
      const onLeave = () => fZone.classList.remove('is-drag');
      const onDrop = (e: DragEvent) => {
        e.preventDefault();
        fZone.classList.remove('is-drag');
        if (e.dataTransfer?.files?.[0]) showFile(e.dataTransfer.files[0]);
      };
      fZone.addEventListener('dragover', onOver);
      fZone.addEventListener('dragleave', onLeave);
      fZone.addEventListener('drop', onDrop);
      cleanups.push(() => {
        fZone.removeEventListener('dragover', onOver);
        fZone.removeEventListener('dragleave', onLeave);
        fZone.removeEventListener('drop', onDrop);
      });
    }
    if (fClear && fInput && fTag) {
      const onClear = () => {
        fInput.value = '';
        attachedFileName = '';
        fTag.classList.remove('has-file');
      };
      fClear.addEventListener('click', onClear);
      cleanups.push(() => fClear.removeEventListener('click', onClear));
    }

    // Submit -> Real Yandex Cloud Function
    const toast = document.getElementById('briefToast');
    const submitBtn = document.getElementById('briefSubmitBtn') as HTMLButtonElement | null;
    const submitLabel = document.getElementById('briefSubmitLabel');
    let isSending = false;

    const onSubmit = async (e: Event) => {
      e.preventDefault();
      if (isSending) return;
      const isEn = document.documentElement.lang === 'en';
      const honeypot = (form.querySelector<HTMLInputElement>('input[name="website_url"]')?.value || '').trim();
      if (honeypot) return;

      const name = (document.getElementById('briefName') as HTMLInputElement | null)?.value.trim() || '';
      const contact = (document.getElementById('briefContact') as HTMLInputElement | null)?.value.trim() || '';
      const consent = (document.getElementById('briefConsent') as HTMLInputElement | null)?.checked ?? false;

      if (!name || !contact) {
        if (toast) {
          toast.style.color = 'rgba(255, 165, 165, 0.92)';
          toast.textContent = isEn
            ? 'Please enter your name and contact to proceed.'
            : 'Укажите, пожалуйста, имя и контакт для связи.';
          toast.classList.add('is-show');
        }
        return;
      }
      if (!consent) {
        if (toast) {
          toast.style.color = 'rgba(255, 165, 165, 0.92)';
          toast.textContent = isEn
            ? 'Please confirm personal data processing consent.'
            : 'Подтвердите согласие на обработку персональных данных.';
          toast.classList.add('is-show');
        }
        return;
      }

      const selectedServices = Array.from(form.querySelectorAll('[data-brief-multi] .bp-chip.is-active'))
        .map((c) => c.getAttribute('data-service-chip') || c.textContent?.replace('✓', '').trim())
        .filter(Boolean);
      const timing =
        form.querySelector('[data-brief-single] .bp-chip.is-active')?.textContent?.trim() || 'В течение месяца';
      const estimate = (document.getElementById('briefEstimateHidden') as HTMLInputElement | null)?.value || '';

      let utm: Record<string, string> = {};
      try {
        const raw = window.sessionStorage.getItem('vp_utm');
        if (raw) utm = JSON.parse(raw);
      } catch {}

      const messageParts = [
        selectedServices.length ? `Услуги: ${selectedServices.join(', ')}` : '',
        `Сроки: ${timing}`,
        `Канал связи: ${activeChannel}`,
        estimate ? `Расчёт калькулятора: ${estimate}` : '',
        attachedFileName ? `Файл/ТЗ (отправит в чате): ${attachedFileName}` : '',
        `Страница: ${window.location.pathname}`,
      ].filter(Boolean);

      const payload = {
        name,
        contact: `${activeChannel}: ${contact}`,
        service: selectedServices.join(', ') || 'Консультация',
        timeline: timing,
        message: messageParts.join('\n'),
        page: window.location.href,
        utm,
      };

      isSending = true;
      if (submitBtn) submitBtn.disabled = true;
      if (submitLabel) submitLabel.textContent = isEn ? 'Sending...' : 'Отправляю...';

      const endpoint = form.dataset.endpoint;
      try {
        const controller = new AbortController();
        const timer = window.setTimeout(() => controller.abort(), 9000);
        const res = await fetch(endpoint || '', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
          signal: controller.signal,
        });
        window.clearTimeout(timer);

        if (!res.ok) throw new Error(`HTTP ${res.status}`);

        if (typeof window.ym === 'function' && !window['disableYaCounter114941525']) {
          window.ym(114941525, 'reachGoal', 'lead_form_submit', { service: payload.service });
        }

        playSuccess();
        if (toast) {
          toast.style.color = 'rgba(255, 255, 255, 0.92)';
          toast.textContent = isEn
            ? `Request sent, ${name}. I will reply shortly via ${activeChannel}.`
            : `Заявка отправлена, ${name}. Отвечу в ближайшее время в ${activeChannel}.`;
          toast.classList.add('is-show');
        }
        form.reset();
        const estBanner = document.getElementById('briefEstBanner');
        if (estBanner) estBanner.hidden = true;
        if (fTag) fTag.classList.remove('has-file');
        attachedFileName = '';
      } catch {
        if (toast) {
          toast.style.color = 'rgba(255, 200, 140, 0.95)';
          toast.innerHTML = isEn
            ? 'Connection issue. Please message me directly on <a href="https://t.me/vladpetroov" target="_blank" rel="noreferrer" style="color:#fff;text-decoration:underline;">Telegram @vladpetroov</a>.'
            : 'Не удалось доставить форму автоматически. Напишите напрямую в <a href="https://t.me/vladpetroov" target="_blank" rel="noreferrer" style="color:#fff;text-decoration:underline;">Telegram @vladpetroov</a>.';
          toast.classList.add('is-show');
        }
      } finally {
        isSending = false;
        if (submitBtn) submitBtn.disabled = false;
        if (submitLabel) submitLabel.textContent = isEn ? 'Send request' : 'Оставить заявку';
      }
    };

    form.addEventListener('submit', onSubmit);
    cleanups.push(() => form.removeEventListener('submit', onSubmit));
  }

  return () => {
    cleanups.forEach((fn) => { try { fn(); } catch {} });
  };
}
