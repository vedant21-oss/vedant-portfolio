// Skills page: /skills/  (content in data.js: skills, timeline, exploring)
import {
  initShell, gsap, ScrollTrigger, $, $$, esc, pad, reduceMotion, splitChars, reveals, renderMiniFooter,
} from './shell.js';
import { skills, timeline, exploring, projects, stats } from './data.js';

const bySlug = Object.fromEntries(projects.map((p) => [p.slug, p]));
const GROUPS = ['All', 'Frontend', 'Backend', 'Data', 'AI', 'Systems', 'Testing'];
const mergedTotal = stats.find((s) => /merged pull requests/i.test(s.label))?.value ?? 52;

/* ───────────── render ───────────── */

$('[data-sk-stats]').innerHTML = [
  [skills.length, 'skills'],
  [GROUPS.length - 1, 'areas'],
  [projects.length, 'shipped projects'],
  [mergedTotal, 'merged PRs'],
].map(([n, l]) => `<div class="log-stat"><b class="display" data-n="${n}">${n}</b><span class="mono">${esc(l)}</span></div>`).join('');

const ex = exploring.map((e) => `${esc(e)} — `).join('');
$('[data-sk-exploring]').innerHTML = `Exploring now — ${ex}Exploring now — ${ex}`;

$('[data-sk-filters]').innerHTML = GROUPS.map((g, i) => {
  const n = g === 'All' ? skills.length : skills.filter((s) => s.group === g).length;
  return `<button type="button" class="log-filter${i === 0 ? ' is-active' : ''}" data-group="${g}" aria-pressed="${i === 0}">${g} <span>${n}</span></button>`;
}).join('');

const evidence = (s) => {
  const parts = [];
  if (s.usedIn.length) parts.push(`${s.usedIn.length} project${s.usedIn.length > 1 ? 's' : ''}`);
  const prs = Math.max(0, ...(s.oss || []).map((o) => o.count || 0));
  if (prs) parts.push(`${prs} merged PRs`);
  else if (s.oss?.length) parts.push('open source');
  return parts.join(' · ');
};

$('[data-sk-list]').innerHTML = skills.map((s, i) => `
  <article class="skill" id="${s.id}" data-group="${s.group}">
    <button class="skill__head" type="button" aria-expanded="false" aria-controls="sk-${s.id}">
      <span class="skill__num mono">${pad(i + 1)}</span>
      <span class="skill__name display">${esc(s.name)}</span>
      <span class="skill__group mono">${esc(s.group)}</span>
      <span class="skill__proof mono">${esc(evidence(s))}</span>
      <span class="skill__icon" aria-hidden="true"></span>
    </button>
    <div class="skill__body" id="sk-${s.id}" role="region" aria-label="${esc(s.name)} details">
      <div class="skill__inner">
        <div>
          <p class="skill__label mono">What I learned</p>
          <ul class="skill__learned">${s.learned.map((l) => `<li>${esc(l)}</li>`).join('')}</ul>
        </div>
        <div>
          <p class="skill__label mono">Where I used it</p>
          <div class="skill__proofs">
            ${s.usedIn.map((slug) => {
              const p = bySlug[slug];
              return `<a class="proof" href="/work/${slug}/">
                <span class="proof__img"><img src="${esc(p.image)}" alt="" loading="lazy" width="1440" height="900" /></span>
                <span class="proof__text"><b>${esc(p.title)}</b><span class="mono">${esc(p.tag)} · case study →</span></span>
              </a>`;
            }).join('')}
            ${(s.oss || []).map((o) => `<a class="proof proof--oss" href="/oss/${o.org && o.org !== 'All' ? `?org=${encodeURIComponent(o.org)}` : ''}">
                <span class="proof__count display">${o.count ? o.count : 'PR'}</span>
                <span class="proof__text"><b>${esc(o.label)}</b><span class="mono">${o.count ? 'merged PRs' : 'merged work'} · see the log →</span></span>
              </a>`).join('')}
          </div>
        </div>
      </div>
    </div>
  </article>`).join('');

$('[data-sk-timeline]').innerHTML = timeline.map((t, i) => `
  <li class="milestone${i % 2 ? ' milestone--right' : ''}">
    <span class="milestone__dot" aria-hidden="true"></span>
    <div class="milestone__card">
      <p class="milestone__date mono">${esc(t.date)}</p>
      <h3 class="milestone__title display">${esc(t.title)}</h3>
      <p class="milestone__body">${esc(t.body)}</p>
    </div>
  </li>`).join('');

renderMiniFooter($('[data-mini-footer]'));
document.body.classList.add('is-rendered');

/* ───────────── accordion ───────────── */

function toggle(skill, open = !skill.classList.contains('is-open')) {
  const head = $('.skill__head', skill);
  const body = $('.skill__body', skill);
  skill.classList.toggle('is-open', open);
  head.setAttribute('aria-expanded', String(open));
  if (reduceMotion) {
    body.style.height = open ? 'auto' : '0px';
    return;
  }
  gsap.killTweensOf(body);
  if (open) {
    gsap.fromTo(body, { height: body.offsetHeight }, {
      height: 'auto', duration: 0.7, ease: 'expo.out',
      onComplete: () => ScrollTrigger.refresh(),
    });
    gsap.fromTo($$('.skill__learned li, .proof', body), { y: 24, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.05, duration: 0.6, ease: 'expo.out', delay: 0.1 });
  } else {
    gsap.to(body, { height: 0, duration: 0.5, ease: 'expo.inOut', onComplete: () => ScrollTrigger.refresh() });
  }
}

$$('.skill').forEach((skill) => {
  $('.skill__body', skill).style.height = '0px';
  $('.skill__head', skill).addEventListener('click', () => toggle(skill));
});

/* ───────────── filters ───────────── */

const list = $('[data-sk-list]');
$$('[data-sk-filters] .log-filter').forEach((btn) =>
  btn.addEventListener('click', () => {
    if (btn.classList.contains('is-active')) return;
    $$('[data-sk-filters] .log-filter').forEach((b) => { b.classList.toggle('is-active', b === btn); b.setAttribute('aria-pressed', String(b === btn)); });
    const apply = () => {
      $$('.skill', list).forEach((s) => (s.hidden = !(btn.dataset.group === 'All' || s.dataset.group === btn.dataset.group)));
      ScrollTrigger.refresh();
    };
    if (reduceMotion) { apply(); return; }
    gsap.to(list, {
      opacity: 0, y: 12, duration: 0.25, ease: 'power2.in',
      onComplete: () => {
        apply();
        gsap.set(list, { opacity: 1, y: 0 });
        gsap.fromTo($$('.skill:not([hidden])', list), { opacity: 0, x: -24 }, { opacity: 1, x: 0, duration: 0.6, stagger: 0.04, ease: 'expo.out' });
      },
    });
  })
);

/* ───────────── motion ───────────── */

const ready = initShell({ page: 'skills' });

// deep link: /skills/#go opens that skill
const openFromHash = () => {
  const target = location.hash ? $(location.hash) : null;
  if (target && target.classList.contains('skill')) {
    toggle(target, true);
    setTimeout(() => target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'center' }), 300);
  }
};

if (!reduceMotion) {
  const chars = $$('.sk-hero .split').flatMap(splitChars);
  const intro = gsap.timeline({ paused: true, defaults: { ease: 'expo.out', duration: 1.2 } })
    .from(chars, { yPercent: 115, stagger: 0.035 })
    .from(['.cs-hero__meta > *', '.log-hero__copy'], { y: 18, opacity: 0, stagger: 0.07, duration: 0.9 }, 0.3)
    .from('.log-stat', { y: 30, opacity: 0, stagger: 0.08, duration: 1 }, 0.35);
  $$('.log-stat b[data-n]').forEach((b) => {
    const o = { v: 0 };
    b.textContent = '0';
    intro.to(o, { v: +b.dataset.n, duration: 1.4, ease: 'power3.out', onUpdate: () => (b.textContent = Math.round(o.v)) }, 0.5);
  });
  ready.then(() => { intro.play(); openFromHash(); });

  ScrollTrigger.batch('.skill', {
    start: 'top 92%', once: true,
    onEnter: (els) => gsap.from(els, { y: 40, opacity: 0, stagger: 0.06, duration: 0.9, ease: 'expo.out' }),
  });

  // timeline: line fills as you scroll; each milestone lights up and slides in from its side
  gsap.to('.sk-path__line span', {
    scaleY: 1, ease: 'none',
    scrollTrigger: { trigger: '.sk-path__list', start: 'top 70%', end: 'bottom 70%', scrub: true },
  });
  $$('.milestone').forEach((m) => {
    gsap.from($('.milestone__card', m), {
      x: m.classList.contains('milestone--right') ? 60 : -60, opacity: 0, duration: 1, ease: 'expo.out',
      scrollTrigger: { trigger: m, start: 'top 85%' },
    });
    ScrollTrigger.create({ trigger: m, start: 'top 70%', toggleClass: { targets: m, className: 'is-on' } });
  });

  reveals();
} else {
  openFromHash();
  $$('.milestone').forEach((m) => m.classList.add('is-on'));
}
