// ─────────────────────────────────────────────────────────────
//  Shared by every page: header + nav, custom cursor (with labels),
//  smooth scroll, page transitions, the home preloader, nav text
//  scramble, live clock, and the sound toggle + scroll sounds.
// ─────────────────────────────────────────────────────────────
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import './style.css';
import { profile, ticker } from './data.js';
import { sfx, initSound, setSound, isSoundOn, onSoundChange } from './sound.js';
import { inject as vercelAnalytics } from '@vercel/analytics';

// Privacy-friendly page views (no cookies). Turn it on in Vercel: Project → Analytics → Enable.
// Only runs on the deployed site, not on localhost.
if (!['localhost', '127.0.0.1'].includes(location.hostname)) vercelAnalytics();

gsap.registerPlugin(ScrollTrigger);

export const $ = (s, el = document) => el.querySelector(s);
export const $$ = (s, el = document) => [...el.querySelectorAll(s)];
export const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
export const pad = (n) => String(n).padStart(2, '0');
export const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
export const finePointer = matchMedia('(pointer: fine)').matches;

let lenis = null;
export const getLenis = () => lenis;

const NAV = [
  { label: 'About', hash: 'about' },
  { label: 'Work', hash: 'work' },
  { label: 'Open source', hash: 'oss' },
  { label: 'Experience', hash: 'experience' },
];

/* ───────────── helpers other pages use ───────────── */

export function splitChars(el) {
  const text = el.textContent;
  // screen readers read the hidden copy; the animated letters are aria-hidden
  el.innerHTML = `<span class="visually-hidden">${esc(text)}</span>` + [...text]
    .map((ch) => `<span class="char" aria-hidden="true">${ch === ' ' ? '&nbsp;' : esc(ch)}</span>`)
    .join('');
  return $$('.char', el);
}

export function magnetic(el, strength = 0.25) {
  if (!finePointer || reduceMotion) return;
  const xTo = gsap.quickTo(el, 'x', { duration: 0.8, ease: 'elastic.out(1, 0.4)' });
  const yTo = gsap.quickTo(el, 'y', { duration: 0.8, ease: 'elastic.out(1, 0.4)' });
  el.addEventListener('pointermove', (e) => {
    const r = el.getBoundingClientRect();
    xTo((e.clientX - (r.left + r.width / 2)) * strength);
    yTo((e.clientY - (r.top + r.height / 2)) * strength);
  });
  el.addEventListener('pointerleave', () => { xTo(0); yTo(0); });
}

// Reveal any [data-reveal] / [data-split] on scroll (used by every page).
export function reveals(root = document) {
  if (reduceMotion) return;
  $$('[data-split]', root).forEach((title) => {
    const text = title.textContent;
    title.innerHTML = `<span class="line-mask"><span class="split">${esc(text)}</span></span>`;
    const chars = splitChars($('.split', title));
    gsap.from(chars, { yPercent: 115, stagger: 0.025, duration: 1, ease: 'expo.out', scrollTrigger: { trigger: title, start: 'top 88%' } });
  });
  $$('[data-reveal]', root).forEach((el) =>
    gsap.from(el, { y: 40, opacity: 0, duration: 1.1, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 88%' } })
  );
}

/* ───────────── header ───────────── */

function renderHeader(page) {
  const header = $('.header');
  if (!header) return;
  const prefix = page === 'home' ? '' : '/';
  const tick = ticker.map((t) => `<span>${esc(t)}</span><span class="sep">✦</span>`).join('');
  header.innerHTML = `
    <div class="ticker" aria-hidden="true"><div class="ticker__track">${tick}${tick}</div></div>
    <div class="nav">
      <a class="nav__logo" href="${page === 'home' ? '#top' : '/'}">VEDANT<sup>®</sup></a>
      <nav class="nav__links" aria-label="Sections">
        ${NAV.map((n) => `<a href="${prefix}#${n.hash}" data-nav="${n.hash}" data-scramble>${n.label}</a>`).join('')}
        <a href="/skills/" data-scramble class="${page === 'skills' ? 'is-active' : ''}">Skills</a>
        <a href="/oss/" data-scramble class="${page === 'oss' ? 'is-active' : ''}">PR log</a>
        <a href="/writing/" data-scramble class="${page === 'writing' ? 'is-active' : ''}">Writing</a>
      </nav>
      <div class="nav__right">
        <button class="sound" type="button" data-sound aria-pressed="false" aria-label="Toggle sound effects">
          <span class="sound__bars" aria-hidden="true"><i></i><i></i><i></i><i></i></span>
          <span class="sound__label mono">Sound off</span>
        </button>
        <a class="pill pill--accent" href="${prefix}#contact">Let's talk <span aria-hidden="true">→</span></a>
      </div>
    </div>`;

  ScrollTrigger.create({ start: 0, end: 'max', onUpdate: (self) => header.classList.toggle('is-scrolled', self.scroll() > 120) });
  $$('[data-scramble]', header).forEach(scramble);
  $$('.pill', header).forEach((p) => magnetic(p, 0.3));
}

// Nav hover: letters shuffle and resolve left to right.
function scramble(el) {
  if (reduceMotion) return;
  const original = el.textContent;
  const glyphs = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ#%&*+=<>/\\';
  let raf = 0;
  el.addEventListener('pointerenter', () => {
    cancelAnimationFrame(raf);
    let frame = 0;
    const total = 16;
    const step = () => {
      const solved = (frame / total) * original.length;
      el.textContent = [...original]
        .map((ch, i) => (ch === ' ' || i < solved ? ch : glyphs[(Math.random() * glyphs.length) | 0]))
        .join('');
      if (frame++ < total) raf = requestAnimationFrame(step);
      else el.textContent = original;
    };
    step();
  });
}

/* ───────────── cursor ───────────── */

function cursor() {
  if (!finePointer || reduceMotion) return;
  const c = document.createElement('div');
  c.className = 'cursor';
  c.setAttribute('aria-hidden', 'true');
  c.innerHTML = '<span class="cursor__label"></span>';
  document.body.appendChild(c);
  const label = $('.cursor__label', c);
  const xTo = gsap.quickTo(c, 'x', { duration: 0.35, ease: 'power3' });
  const yTo = gsap.quickTo(c, 'y', { duration: 0.35, ease: 'power3' });
  addEventListener('pointermove', (e) => { xTo(e.clientX); yTo(e.clientY); c.classList.add('is-on'); });
  document.addEventListener('pointerleave', () => c.classList.remove('is-on'));
  document.addEventListener('pointerover', (e) => {
    const labelled = e.target.closest('[data-cursor]');
    const innerLink = labelled && e.target.closest('a, button') && e.target.closest('a, button') !== labelled;
    if (labelled && !innerLink) {
      label.textContent = labelled.dataset.cursor;
      c.classList.add('has-label');
      c.classList.remove('is-hover');
    } else {
      c.classList.remove('has-label');
      c.classList.toggle('is-hover', !!e.target.closest('a, button'));
    }
    c.classList.toggle('is-hidden', !!e.target.closest('.cvb'));
  });
}

/* ───────────── smooth scroll + links ───────────── */

function smoothScroll() {
  if (reduceMotion) return;
  lenis = new Lenis({ lerp: 0.09, wheelMultiplier: 1 });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((t) => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
}

export function scrollToTarget(target, immediate = false) {
  const el = typeof target === 'string' ? (target === '#top' ? 0 : $(target)) : target;
  if (el === null) return;
  if (lenis) lenis.scrollTo(el, { offset: el === 0 ? 0 : -50, duration: 1.6, immediate });
  else if (el === 0) scrollTo({ top: 0, behavior: immediate ? 'auto' : 'smooth' });
  else el.scrollIntoView({ behavior: immediate ? 'auto' : 'smooth' });
}

// Cover the screen with the transition panel, then go.
export function navigate(url) {
  if (reduceMotion) { location.href = url; return; }
  try { sessionStorage.setItem('pt', '1'); } catch { /* ignore */ }
  lenis?.stop();
  gsap.fromTo('.pt', { yPercent: 100 }, { yPercent: 0, duration: 0.75, ease: 'expo.inOut', onComplete: () => (location.href = url) });
  gsap.fromTo('.pt__logo', { yPercent: 60, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.6, ease: 'expo.out', delay: 0.3 });
}

function links() {
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a');
    if (!a || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if (a.target === '_blank' || a.hasAttribute('download') || !a.href) return;
    const url = new URL(a.href, location.href);
    if (url.protocol !== 'http:' && url.protocol !== 'https:') return; // mailto: etc.
    if (url.origin !== location.origin) return;
    const samePage = url.pathname === location.pathname && url.search === location.search;
    if (samePage && url.hash) {
      e.preventDefault();
      scrollToTarget(url.hash);
      return;
    }
    if (samePage) return;
    e.preventDefault();
    navigate(url.href);
  });
  // coming back via the back button restores a cached page: uncover it
  addEventListener('pageshow', (e) => {
    if (e.persisted) { gsap.set('.pt', { y: 0, yPercent: 100 }); lenis?.start(); }
  });
}

/* ───────────── intro: preloader or transition-in ───────────── */

function intro() {
  const html = document.documentElement;
  const covering = html.classList.contains('pt-in');
  // Own the panel's transform from here on. y must be zeroed explicitly, or GSAP
  // reads the CSS translateY(100%) as pixels and adds it on top of yPercent.
  gsap.set('.pt', { y: 0, yPercent: covering ? 0 : 100 });

  if (covering) {
    try { sessionStorage.removeItem('pt'); } catch { /* ignore */ }
    html.classList.remove('pt-in');
    return new Promise((resolve) => {
      gsap.timeline({ delay: 0.15 })
        .to('.pt', { yPercent: -100, duration: 0.9, ease: 'expo.inOut' })
        .call(resolve, null, 0.35)
        .set('.pt', { yPercent: 100 });
    });
  }

  if (html.classList.contains('pl') && $('.preloader')) {
    try { sessionStorage.setItem('seen', '1'); } catch { /* ignore */ }
    lenis?.stop();
    const num = $('[data-count]');
    const count = { v: 0 };
    return new Promise((resolve) => {
      gsap.timeline({ onComplete: () => { html.classList.remove('pl'); lenis?.start(); } })
        .from('.preloader__top > *', { y: 20, opacity: 0, stagger: 0.08, duration: 0.8, ease: 'expo.out' })
        .to(count, { v: 100, duration: 1.7, ease: 'power3.inOut', onUpdate: () => (num.textContent = Math.round(count.v)) }, 0)
        .to('.preloader__bar span', { scaleX: 1, duration: 1.7, ease: 'power3.inOut' }, 0)
        .to('.preloader__count', { yPercent: -105, duration: 0.6, ease: 'expo.in' }, '+=0.15')
        .to('.preloader__top', { opacity: 0, duration: 0.4 }, '<')
        .to('.preloader', { clipPath: 'inset(0% 0% 100% 0%)', duration: 1, ease: 'expo.inOut' }, '-=0.15')
        .call(resolve, null, '-=0.75');
    });
  }

  html.classList.remove('pl');
  return Promise.resolve();
}

/* ───────────── clock ───────────── */

function clock() {
  const fmt = (opts) => new Intl.DateTimeFormat('en-GB', { timeZone: profile.timezone, ...opts }).format(new Date());
  const update = () => {
    const short = fmt({ hour: '2-digit', minute: '2-digit' });
    $$('[data-clock]').forEach((el) => (el.textContent = short));
    $$('[data-clock-long]').forEach((el) => (el.textContent = `${short} IST · ${fmt({ weekday: 'long' })}`));
  };
  update();
  setInterval(update, 15_000);
}

/* ───────────── sound ───────────── */

function soundUI() {
  const btn = $('[data-sound]');
  if (!btn) return;
  const label = $('.sound__label', btn);
  const paint = (on) => {
    btn.classList.toggle('is-on', on);
    btn.setAttribute('aria-pressed', String(on));
    label.textContent = on ? 'Sound on' : 'Sound off';
  };
  paint(initSound());
  onSoundChange(paint);
  btn.addEventListener('click', () => setSound(!isSoundOn()));

  // scroll: a soft detent tick every ~110px, plus airflow that follows speed
  let lastY = scrollY;
  let lastT = performance.now();
  let travelled = 0;
  let atEdge = true;
  addEventListener('scroll', () => {
    if (!isSoundOn()) return;
    const now = performance.now();
    const delta = scrollY - lastY;
    const dy = Math.abs(delta);
    const speed = dy / Math.max(8, now - lastT);
    lastY = scrollY;
    lastT = now;
    travelled += dy;
    if (travelled > 110) { travelled = 0; sfx.tick(speed); }
    sfx.air(speed, delta < 0);
    const max = document.documentElement.scrollHeight - innerHeight;
    const edge = scrollY <= 1 || scrollY >= max - 1;
    if (edge && !atEdge && dy > 0) sfx.edge();
    atEdge = edge;
  }, { passive: true });
}

/* ───────────── floating "Download CV" badge (every page) ───────────── */

const CV_URL = '/Vedant-Malode-Resume.pdf';

function cvBadge(ready, page) {
  const a = document.createElement('a');
  a.className = 'cvb';
  a.href = CV_URL;
  a.setAttribute('download', 'Vedant-Malode-Resume.pdf');
  a.setAttribute('aria-label', 'Download my CV (PDF)');
  a.innerHTML = `
    <svg class="cvb__ring" viewBox="0 0 100 100" aria-hidden="true">
      <defs><path id="cvb-ring" d="M50,50 m-39,0 a39,39 0 1,1 78,0 a39,39 0 1,1 -78,0" /></defs>
      <text><textPath href="#cvb-ring" textLength="242">DOWNLOAD CV ✦ RÉSUMÉ PDF ✦ </textPath></text>
    </svg>
    <span class="cvb__core" aria-hidden="true">
      <span class="cvb__icon cvb__icon--arrow">↓</span>
      <span class="cvb__icon cvb__icon--done">✓</span>
    </span>
    <span class="cvb__tip mono" aria-hidden="true">Download CV</span>`;
  document.body.appendChild(a);
  if (reduceMotion) return;

  const arrow = $('.cvb__icon--arrow', a);
  const done = $('.cvb__icon--done', a);
  gsap.set(a, { scale: 0, rotation: -160 });
  gsap.set(done, { yPercent: -160 });
  const show = () => gsap.to(a, { scale: 1, rotation: 0, duration: 1.1, ease: 'back.out(1.6)', overwrite: 'auto' });
  const hide = () => gsap.to(a, { scale: 0, rotation: -160, duration: 0.5, ease: 'power3.in', overwrite: 'auto' });
  if (page === 'home') {
    // the hero has its own Download CV button, so the badge pops in once you scroll past it
    a.style.pointerEvents = 'none';
    ready.then(() => ScrollTrigger.create({
      trigger: '.hero', start: 'bottom 75%',
      onEnter: () => { a.style.pointerEvents = ''; show(); },
      onLeaveBack: () => { a.style.pointerEvents = 'none'; hide(); },
    }));
  } else {
    ready.then(() => gsap.delayedCall(0.9, show));
  }
  magnetic(a, 0.3);

  // click: arrow drops out, a tick drops in, then it resets
  let busy = false;
  a.addEventListener('click', () => {
    if (busy) return;
    busy = true;
    a.classList.add('is-done');
    gsap.timeline({ onComplete: () => { busy = false; } })
      .to(arrow, { yPercent: 160, duration: 0.35, ease: 'power2.in' })
      .to(done, { yPercent: 0, duration: 0.5, ease: 'back.out(2)' })
      .to(a, { scale: 1.12, duration: 0.18, yoyo: true, repeat: 1, ease: 'power2.out' }, '<')
      .to({}, { duration: 1.6 })
      .add(() => a.classList.remove('is-done'))
      .to(done, { yPercent: 160, duration: 0.3, ease: 'power2.in' })
      .set(done, { yPercent: -160 })
      .fromTo(arrow, { yPercent: -160 }, { yPercent: 0, duration: 0.45, ease: 'back.out(2)' });
  });
}

/* ───────────── mini footer for inner pages ───────────── */

export function renderMiniFooter(el) {
  el.innerHTML = `
    <p class="label mono">Got an idea, a role or a bug?</p>
    <a class="contact__cta display" href="mailto:${esc(profile.email)}">
      <span class="split">WRITE ME</span><span class="contact__arrow-wrap"><svg class="contact__arrow" viewBox="0 0 100 60" aria-hidden="true"><path d="M0 30H90M64 5l27 25-27 25" stroke="currentColor" stroke-width="7" fill="none"/></svg></span>
    </a>
    <footer class="footer mono">
      <span>© ${new Date().getFullYear()} Vedant Sachin Malode</span>
      <span class="hide-sm">Built line by line, bug by bug</span>
      <a href="#top">Back to top ↑</a>
    </footer>`;
  const cta = $('.contact__cta', el);
  magnetic(cta, 0.12);
  if (!reduceMotion) {
    const chars = splitChars($('.split', cta));
    gsap.from(chars, { yPercent: 115, stagger: 0.04, duration: 1.1, ease: 'expo.out', scrollTrigger: { trigger: cta, start: 'top 90%' } });
  }
}

/* ───────────── boot ───────────── */

// Returns a promise that resolves when the page is uncovered (after the
// preloader or the incoming transition), so pages can start their intros.
export function initShell({ page }) {
  renderHeader(page);
  smoothScroll();
  // custom cursor turned off: the site uses the normal system cursor.
  // To bring the orange dot + "View/Drag" labels back, call cursor() here again.
  links();
  clock();
  soundUI();
  const ready = intro();
  cvBadge(ready, page);
  document.fonts?.ready.then(() => ScrollTrigger.refresh());
  addEventListener('load', () => ScrollTrigger.refresh());
  return ready;
}

export { gsap, ScrollTrigger, sfx };
