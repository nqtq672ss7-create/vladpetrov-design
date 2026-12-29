/**
 * Ultra-subtle opt-in Web Audio tactile sound engine (0 external files, OFF by default).
 * Synthesizes soft mechanical camera-dial clicks on interaction when user enables Sound.
 */

const SOUND_KEY = 'bp_sound';
let ctx: AudioContext | null = null;
let enabled = false;
let bound = false;

function getCtx(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!ctx) {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (AudioCtx) ctx = new AudioCtx();
  }
  if (ctx && ctx.state === 'suspended') {
    ctx.resume().catch(() => {});
  }
  return ctx;
}

export function isSoundEnabled(): boolean {
  return enabled;
}

export function setSoundEnabled(next: boolean): void {
  enabled = next;
  try {
    window.localStorage.setItem(SOUND_KEY, next ? 'on' : 'off');
  } catch {}
  syncSoundButtons();
  if (next) playTick();
}

export function playTick(): void {
  if (!enabled) return;
  const c = getCtx();
  if (!c) return;
  const now = c.currentTime;
  const osc = c.createOscillator();
  const gain = c.createGain();
  osc.type = 'triangle';
  osc.frequency.setValueAtTime(1180, now);
  osc.frequency.exponentialRampToValueAtTime(240, now + 0.018);
  gain.gain.setValueAtTime(0.032, now);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.02);
  osc.connect(gain);
  gain.connect(c.destination);
  osc.start(now);
  osc.stop(now + 0.022);
}

export function playSuccess(): void {
  if (!enabled) return;
  const c = getCtx();
  if (!c) return;
  const now = c.currentTime;
  [660, 990].forEach((freq, i) => {
    const osc = c.createOscillator();
    const gain = c.createGain();
    osc.type = 'sine';
    const t = now + i * 0.055;
    osc.frequency.setValueAtTime(freq, t);
    gain.gain.setValueAtTime(0.022, t);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.14);
    osc.connect(gain);
    gain.connect(c.destination);
    osc.start(t);
    osc.stop(t + 0.15);
  });
}

export function syncSoundButtons(): void {
  const isEn = document.documentElement.lang === 'en';
  document.querySelectorAll<HTMLButtonElement>('[data-sound-toggle]').forEach((btn) => {
    btn.setAttribute('aria-pressed', enabled ? 'true' : 'false');
    const lbl = btn.querySelector<HTMLElement>('[data-sound-label]');
    if (lbl) {
      lbl.textContent = isEn
        ? enabled ? 'Sound: On' : 'Sound: Off'
        : enabled ? 'Звук: Вкл' : 'Звук: Выкл';
    }
  });
}

export function initSoundEngine(): void {
  try {
    enabled = window.localStorage.getItem(SOUND_KEY) === 'on';
  } catch {
    enabled = false;
  }
  syncSoundButtons();

  if (bound) return;
  bound = true;

  document.addEventListener('click', (ev) => {
    const target = ev.target as HTMLElement | null;
    if (!target) return;
    const toggle = target.closest<HTMLButtonElement>('[data-sound-toggle]');
    if (toggle) {
      setSoundEnabled(!enabled);
      return;
    }
    if (!enabled) return;
    if (target.closest('.est-pill, .est-arc-item, .est-optic-btn, .bp-chip, .seg-btn, .faq-trigger, .srv-trigger, .glass-lang, .case-flow-tab, .pf-filter')) {
      playTick();
    }
  });
}
