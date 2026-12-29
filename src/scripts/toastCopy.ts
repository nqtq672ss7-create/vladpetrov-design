import { playSuccess } from './soundEngine';

let toastEl: HTMLElement | null = null;
let hideTimer = 0;
let bound = false;

export function showGlassToast(message: string): void {
  if (typeof document === 'undefined') return;
  if (!toastEl || !document.body.contains(toastEl)) {
    toastEl = document.createElement('div');
    toastEl.className = 'bp-toast';
    toastEl.setAttribute('role', 'status');
    toastEl.setAttribute('aria-live', 'polite');
    document.body.appendChild(toastEl);
  }
  toastEl.textContent = message;
  toastEl.classList.add('is-visible');
  if (hideTimer) window.clearTimeout(hideTimer);
  hideTimer = window.setTimeout(() => {
    toastEl?.classList.remove('is-visible');
  }, 2200);
}

export function initCopyToasts(): void {
  if (bound || typeof document === 'undefined') return;
  bound = true;

  document.addEventListener('click', async (ev) => {
    const target = (ev.target as HTMLElement | null)?.closest<HTMLElement>('[data-copy]');
    if (!target) return;
    const value = target.getAttribute('data-copy');
    if (!value) return;

    // Allow Cmd/Ctrl+click to open mailto/tg normally
    if ((ev as MouseEvent).metaKey || (ev as MouseEvent).ctrlKey) return;
    if (target.getAttribute('data-copy-prevent') !== 'false') {
      ev.preventDefault();
    }

    try {
      await navigator.clipboard.writeText(value);
      const isEn = document.documentElement.lang === 'en';
      showGlassToast(isEn ? `Copied: ${value}` : `Скопировано: ${value}`);
      playSuccess();
    } catch {
      const href = target.getAttribute('href');
      if (href) window.open(href, '_blank', 'noopener,noreferrer');
    }
  });
}
