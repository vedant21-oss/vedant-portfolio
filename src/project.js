// Case-study page: /work/<slug>/ (old /project/?p=<slug> still works), content from data.js
import {
  initShell, gsap, ScrollTrigger, $, $$, esc, pad, reduceMotion, finePointer,
  splitChars, magnetic, reveals, renderMiniFooter,
} from './shell.js';
import { projects } from './data.js';

// /work/<slug>/ (clean URL) or the old /project/?p=<slug>
const slug = location.pathname.match(/\/work\/([\w-]+)/)?.[1] || new URLSearchParams(location.search).get('p');
if (location.pathname.startsWith('/project') && slug) history.replaceState(null, '', `/work/${slug}/`);
const index = Math.max(0, projects.findIndex((p) => p.slug === slug));
const p = projects[index];
const next = projects[(index + 1) % projects.length];

/* ───────────── render ───────────── */

document.title = `${p.title} — Case study · Vedant Malode`;
$('meta[name="description"]').setAttribute('content', p.desc);
document.body.classList.add(`cs--${p.color}`);

$('[data-cs-index]').textContent = `Case study ${pad(index + 1)} / ${pad(projects.length)}`;
$('[data-cs-num]').textContent = pad(index + 1);
$('[data-cs-tag]').textContent = `${p.tag} · ${p.year}`;
$('[data-cs-title]').textContent = p.title;

const facts = [
  ['Role', p.role],
  ['Year', p.year],
  ['Context', p.tag],
  ['Stack', p.stack.slice(0, 3).join(', ')],
];
$('[data-cs-facts]').innerHTML = facts.map(([k, v]) => `<div><dt class="mono">${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('');

$('[data-cs-ctas]').innerHTML = [
  p.live ? `<a class="pill pill--accent" href="${esc(p.live)}" target="_blank" rel="noopener">Visit live site ↗</a>` : '',
  p.code ? `<a class="pill" href="${esc(p.code)}" target="_blank" rel="noopener">Source code ↗</a>` : '<span class="pill pill--muted">Private repository</span>',
].join('');

$('[data-cs-url]').textContent = p.live ? new URL(p.live).host : '';
const img = $('[data-cs-image]');
img.src = p.image;
img.alt = `Screenshot of ${p.title}`;
$('[data-cs-browser]').dataset.cursor = p.live ? 'Open' : '';
if (p.live) {
  $('[data-cs-browser]').addEventListener('click', () => window.open(p.live, '_blank', 'noopener'));
}

// problem statement, split into words so it can light up word by word on scroll
$('[data-cs-problem]').innerHTML = p.problem
  .split(' ')
  .map((w) => `<span class="w">${esc(w)}</span>`)
  .join(' ');

$('[data-cs-built]').innerHTML = p.built
  .map((b, i) => `
    <div class="cs-step">
      <span class="cs-step__num display">${pad(i + 1)}</span>
      <p class="cs-step__text">${esc(b)}</p>
    </div>`)
  .join('');
$('[data-cs-stack]').innerHTML = p.stack.map((t) => `<span class="chip">${esc(t)}</span>`).join('');

const nextLink = $('[data-cs-next]');
nextLink.href = `/work/${next.slug}/`;
$('[data-cs-next-title]').textContent = next.title;
$('[data-cs-next-img]').src = next.image;

renderMiniFooter($('[data-mini-footer]'));

/* ───────────── motion ───────────── */

const ready = initShell({ page: 'project' });

if (!reduceMotion) {
  const chars = splitChars($('[data-cs-title]'));
  const intro = gsap.timeline({ paused: true, defaults: { ease: 'expo.out', duration: 1.2 } })
    .from(chars, { yPercent: 115, stagger: 0.04 })
    .from(['.cs-hero__meta > *', '.cs-hero__tag'], { y: 16, opacity: 0, stagger: 0.06, duration: 0.8 }, 0.2)
    .from('.cs-facts > div', { y: 24, opacity: 0, stagger: 0.07 }, 0.35)
    .from('.cs-hero__ctas > *', { y: 16, opacity: 0, stagger: 0.07, duration: 0.8 }, 0.5)
    .from('.browser', { clipPath: 'inset(30% 8% 0% 8% round 14px)', yPercent: 12, duration: 1.5, ease: 'expo.inOut' }, 0.3)
    .from('.cs-hero__num', { xPercent: 30, opacity: 0, duration: 1.6 }, 0.1);
  ready.then(() => intro.play());

  // the big outlined case number drifts up and fades as the hero leaves
  gsap.to('.cs-hero__num', {
    yPercent: 35, opacity: 0.2, ease: 'none',
    scrollTrigger: { trigger: '.cs-hero', start: 'top top', end: 'bottom top', scrub: true },
  });

  // screenshot grows to full width as you scroll, and the image drifts inside its frame
  gsap.fromTo('.browser', { scale: 0.9 }, {
    scale: 1, ease: 'none',
    scrollTrigger: { trigger: '.cs-shot', start: 'top 85%', end: 'center center', scrub: true },
  });
  gsap.fromTo('.browser__view img', { yPercent: -6, scale: 1.12 }, {
    yPercent: 6, scale: 1.12, ease: 'none',
    scrollTrigger: { trigger: '.cs-shot', start: 'top bottom', end: 'bottom top', scrub: true },
  });

  // problem text lights up word by word as it scrolls through the viewport
  gsap.fromTo('.cs-problem__text .w', { opacity: 0.45 }, {
    opacity: 1, stagger: 0.1, ease: 'none',
    scrollTrigger: { trigger: '.cs-problem__text', start: 'top 80%', end: 'bottom 45%', scrub: true },
  });

  // approach steps: slide in, and the one in the middle of the screen is highlighted
  $$('.cs-step').forEach((step) => {
    gsap.from(step.children, { y: 40, opacity: 0, stagger: 0.1, duration: 1, ease: 'expo.out', scrollTrigger: { trigger: step, start: 'top 88%' } });
    ScrollTrigger.create({ trigger: step, start: 'top 60%', end: 'bottom 60%', toggleClass: { targets: step, className: 'is-active' } });
  });

  // next project: preview image follows the cursor inside the band
  if (finePointer) {
    const band = $('.cs-next');
    const preview = $('.cs-next__img');
    const xTo = gsap.quickTo(preview, 'x', { duration: 0.6, ease: 'power3' });
    const yTo = gsap.quickTo(preview, 'y', { duration: 0.6, ease: 'power3' });
    const rTo = gsap.quickTo(preview, 'rotation', { duration: 0.8, ease: 'power3' });
    let lastX = 0;
    band.addEventListener('pointermove', (e) => {
      const r = band.getBoundingClientRect();
      xTo(e.clientX - r.left);
      yTo(e.clientY - r.top);
      rTo(gsap.utils.clamp(-12, 12, (e.clientX - lastX) * 0.6));
      lastX = e.clientX;
    });
  }
  gsap.from('.cs-next__title', { yPercent: 100, duration: 1.1, ease: 'expo.out', scrollTrigger: { trigger: '.cs-next', start: 'top 85%' } });

  reveals();
  $$('.cs-hero .pill').forEach((el) => magnetic(el, 0.3));
}
