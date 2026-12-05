// Writing list (/writing/) and single post (/writing/<slug>/). Content in posts.js.
import {
  initShell, gsap, ScrollTrigger, $, $$, esc, pad, reduceMotion, splitChars, renderMiniFooter,
} from './shell.js';
import { posts } from './posts.js';

const fmtDate = (d) => new Date(d + 'T00:00:00').toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
const isPost = document.body.classList.contains('page-post');

renderMiniFooter($('[data-mini-footer]'));
const ready = initShell({ page: 'writing' });

if (isPost) renderPost();
else renderList();
document.body.classList.add('is-rendered');

/* ───────────── list ───────────── */

function renderList() {
  $('[data-post-list]').innerHTML = posts
    .map((p, i) => `
      <a class="wr-item" href="/writing/${p.slug}/" data-cursor="Read">
        <span class="wr-item__num display">${pad(i + 1)}</span>
        <span class="wr-item__main">
          <span class="wr-item__meta mono">${fmtDate(p.date)} · ${esc(p.read)} read · ${p.tags.map(esc).join(' · ')}</span>
          <span class="wr-item__title display">${esc(p.title)}</span>
          <span class="wr-item__summary">${esc(p.summary)}</span>
        </span>
        <span class="wr-item__arrow" aria-hidden="true">→</span>
      </a>`)
    .join('');

  if (reduceMotion) return;
  const chars = splitChars($('.wr-hero .split'));
  const intro = gsap.timeline({ paused: true, defaults: { ease: 'expo.out', duration: 1.2 } })
    .from(chars, { yPercent: 115, stagger: 0.05 })
    .from(['.cs-hero__meta > *', '.log-hero__copy'], { y: 18, opacity: 0, stagger: 0.07, duration: 0.9 }, 0.3)
    .from('.wr-item', { y: 50, opacity: 0, stagger: 0.1, duration: 1 }, 0.45);
  ready.then(() => intro.play());
}

/* ───────────── single post ───────────── */

function renderPost() {
  const slug = location.pathname.match(/\/writing\/([\w-]+)/)?.[1];
  const i = Math.max(0, posts.findIndex((p) => p.slug === slug));
  const post = posts[i];
  const next = posts[(i + 1) % posts.length];

  document.title = `${post.title} · Vedant Malode`;
  $('meta[name="description"]').setAttribute('content', post.summary);
  $('[data-post-meta]').textContent = `${fmtDate(post.date)} · ${post.read} read`;
  $('[data-post-tags]').innerHTML = post.tags.map((t) => `<span class="chip">${esc(t)}</span>`).join('');
  $('[data-post-title]').textContent = post.title;
  $('[data-post-summary]').textContent = post.summary;
  const pr = $('[data-post-pr]');
  pr.href = post.pr.url;
  pr.textContent = `Merged PR · ${post.pr.label} ↗`;
  $('[data-post-body]').innerHTML = post.sections
    .map((s, n) => `
      <section class="post__section">
        <h2 class="post__h display"><span class="post__h-num mono">${pad(n + 1)}</span>${esc(s.h)}</h2>
        ${s.p.map((para) => `<p>${esc(para)}</p>`).join('')}
      </section>`)
    .join('');
  $('[data-post-next]').innerHTML = posts.length > 1 ? `
    <a class="cs-next" href="/writing/${next.slug}/" data-cursor="Next">
      <span class="cs-next__label mono">Next post</span>
      <span class="cs-next__title post-next__title display">${esc(next.title)}</span>
    </a>` : '';

  // reading progress bar
  const bar = $('.progress span');
  const update = () => {
    const el = $('.post');
    const r = el.getBoundingClientRect();
    const total = el.offsetHeight - innerHeight;
    bar.style.transform = `scaleX(${Math.min(1, Math.max(0, -r.top / Math.max(1, total)))})`;
  };
  addEventListener('scroll', update, { passive: true });
  update();

  if (reduceMotion) return;
  const intro = gsap.timeline({ paused: true, defaults: { ease: 'expo.out', duration: 1.1 } })
    .from(['.post__head .cs-hero__meta > *', '.post__tags .chip'], { y: 16, opacity: 0, stagger: 0.05, duration: 0.8 })
    .from('.post__title', { y: 60, opacity: 0 }, 0.15)
    .from(['.post__summary', '.post__pr'], { y: 24, opacity: 0, stagger: 0.08 }, 0.35);
  ready.then(() => intro.play());
  $$('.post__section').forEach((sec) =>
    gsap.from(sec.children, { y: 30, opacity: 0, stagger: 0.08, duration: 0.9, ease: 'expo.out', scrollTrigger: { trigger: sec, start: 'top 85%' } })
  );
  gsap.from('.post-next__title', { yPercent: 100, duration: 1.1, ease: 'expo.out', scrollTrigger: { trigger: '.post-next', start: 'top 85%' } });
}
