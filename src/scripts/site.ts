// All site JavaScript. Kept small: menu, header hide-on-scroll, scroll reveals,
// date re-checks for the seasonal CTA/banner, tabs, lightbox, click-to-load video.

const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// ---------- Dates: never show an expired banner, CTA or event from an old build ----------
function todayISO(): string {
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Indiana/Indianapolis', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());
}
const today = todayISO();
document.querySelectorAll<HTMLElement>('[data-expires]').forEach((el) => {
  if (el.dataset.expires && today > el.dataset.expires) el.remove();
});
// A dated section whose every row has expired goes too, along with any jump link to it.
document.querySelectorAll<HTMLElement>('[data-empty-hide]').forEach((sec) => {
  if (sec.querySelector('.ledger li')) return;
  if (sec.id) document.querySelectorAll(`a[href="#${sec.id}"]`).forEach((a) => a.remove());
  sec.remove();
});
try {
  const conf = JSON.parse(document.getElementById('cta-config')?.textContent || '{}') as {
    windows: { label: string; href: string; start: string; end: string }[];
    fallback: { label: string; href: string };
  };
  const active = conf.windows?.find((w) => w.start <= today && today <= w.end) || conf.fallback;
  if (active) {
    document.querySelectorAll<HTMLAnchorElement>('[data-cta]').forEach((a) => {
      a.textContent = active.label;
      a.href = active.href;
    });
  }
} catch {
  /* keep the build-time CTA */
}

// ---------- Mobile menu ----------
const sheet = document.querySelector<HTMLElement>('[data-menu]');
const openBtn = document.querySelector<HTMLButtonElement>('[data-menu-open]');
const closeBtn = document.querySelector<HTMLButtonElement>('[data-menu-close]');
function focusables(root: HTMLElement) {
  return Array.from(root.querySelectorAll<HTMLElement>('a[href], button:not([disabled])'));
}
function openMenu() {
  if (!sheet || !openBtn) return;
  sheet.hidden = false;
  void sheet.offsetHeight; // let the browser draw the closed state first so the slide runs
  sheet.classList.add('is-open');
  document.body.classList.add('menu-open');
  openBtn.setAttribute('aria-expanded', 'true');
  closeBtn?.focus();
}
function closeMenu() {
  if (!sheet || !openBtn) return;
  sheet.classList.remove('is-open');
  document.body.classList.remove('menu-open');
  openBtn.setAttribute('aria-expanded', 'false');
  const done = () => { sheet.hidden = true; };
  if (reduce) done(); else setTimeout(done, 320);
  openBtn.focus();
}
openBtn?.addEventListener('click', openMenu);
closeBtn?.addEventListener('click', closeMenu);
sheet?.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeMenu();
  if (e.key === 'Tab') {
    const f = focusables(sheet);
    const first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }
});
sheet?.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => {
  if (a.getAttribute('href')?.startsWith('/#') || a.hash) closeMenu();
}));
window.matchMedia('(min-width: 1000px)').addEventListener('change', (m) => { if (m.matches && sheet && !sheet.hidden) closeMenu(); });

// ---------- Header hides on scroll down (desktop only), shows on scroll up ----------
const header = document.querySelector<HTMLElement>('[data-header]');
let lastY = window.scrollY;
let ticking = false;
window.addEventListener('scroll', () => {
  if (ticking || !header) return;
  ticking = true;
  requestAnimationFrame(() => {
    const y = window.scrollY;
    const wide = window.innerWidth >= 1000;
    header.classList.toggle('is-hidden', wide && y > lastY && y > 240 && !header.contains(document.activeElement));
    lastY = y;
    ticking = false;
  });
}, { passive: true });

// ---------- Scroll reveals (once) ----------
const reveals = document.querySelectorAll<HTMLElement>('.reveal');
if (!reduce && 'IntersectionObserver' in window) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
    });
  }, { rootMargin: '0px 0px -10% 0px', threshold: 0.12 });
  reveals.forEach((el) => io.observe(el));
} else {
  reveals.forEach((el) => el.classList.add('is-in'));
}

// ---------- Tabs (ARIA tabs pattern; all panels visible without JS) ----------
document.querySelectorAll<HTMLElement>('[data-tabs]').forEach((root) => {
  const tabs = Array.from(root.querySelectorAll<HTMLButtonElement>('[role="tab"]'));
  const panels = tabs.map((t) => document.getElementById(t.getAttribute('aria-controls') || '') as HTMLElement);
  root.querySelector<HTMLElement>('[role="tablist"]')?.removeAttribute('hidden');
  const select = (i: number, focus = false) => {
    tabs.forEach((t, j) => {
      const on = i === j;
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
      if (panels[j]) panels[j].hidden = !on;
    });
    if (focus) tabs[i].focus();
  };
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => select(i));
    t.addEventListener('keydown', (e) => {
      const k = e.key;
      if (k === 'ArrowRight') { e.preventDefault(); select((i + 1) % tabs.length, true); }
      if (k === 'ArrowLeft') { e.preventDefault(); select((i - 1 + tabs.length) % tabs.length, true); }
      if (k === 'Home') { e.preventDefault(); select(0, true); }
      if (k === 'End') { e.preventDefault(); select(tabs.length - 1, true); }
    });
  });
  const fromHash = () => {
    const i = panels.findIndex((p) => p && `#${p.id}` === location.hash);
    if (i >= 0) { select(i); tabs[i].scrollIntoView({ block: 'start' }); }
    return i >= 0;
  };
  if (!fromHash()) select(0);
  window.addEventListener('hashchange', fromHash);
});

// ---------- Lightbox ----------
const dlg = document.querySelector<HTMLDialogElement>('dialog.lightbox');
if (dlg) {
  const img = dlg.querySelector('img') as HTMLImageElement;
  const cap = dlg.querySelector('[data-cap]') as HTMLElement;
  let opener: HTMLElement | null = null;
  document.querySelectorAll<HTMLButtonElement>('[data-lightbox]').forEach((b) => {
    b.addEventListener('click', () => {
      opener = b;
      img.src = b.dataset.full || '';
      img.alt = b.dataset.alt || '';
      cap.textContent = b.dataset.caption || b.dataset.alt || '';
      dlg.showModal();
    });
  });
  dlg.querySelector('[data-close]')?.addEventListener('click', () => dlg.close());
  dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); });
  dlg.addEventListener('close', () => opener?.focus());
}

// ---------- Click-to-load video (saves data on phones) ----------
document.querySelectorAll<HTMLButtonElement>('[data-video]').forEach((b) => {
  b.addEventListener('click', () => {
    const f = document.createElement('iframe');
    f.src = b.dataset.video || '';
    f.title = b.dataset.title || 'Video';
    f.allow = 'autoplay; fullscreen; picture-in-picture';
    f.allowFullscreen = true;
    b.replaceWith(f);
    f.focus();
  });
});
