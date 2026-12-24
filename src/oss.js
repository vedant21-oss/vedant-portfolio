// Open-source log page: every merged PR from /data/prs.json
// Refresh the data with:  npm run update-prs
import {
  initShell, gsap, ScrollTrigger, $, $$, esc, reduceMotion, splitChars, renderMiniFooter,
} from './shell.js';

const ORGS = {
  'open-telemetry/opentelemetry-go-compile-instrumentation': 'OpenTelemetry',
  'open-telemetry/opentelemetry-go-compile-contrib': 'OpenTelemetry',
  'sugarlabs/musicblocks': 'Sugar Labs',
  'sugarlabs/po-utils': 'Sugar Labs',
  'kitops-ml/kitops': 'KitOps',
};
const orgOf = (repo) => ORGS[repo] || 'Other';
const TYPES = ['feat', 'fix', 'refactor', 'docs', 'test', 'i18n', 'chore'];

// "fix(tool/ast): handle x" -> { type: 'fix', scope: 'tool/ast', text: 'handle x' }
function parseTitle(title) {
  const m = title.match(/^(\w+)(?:\(([^)]+)\))?:\s*(.+)$/);
  if (m && TYPES.includes(m[1].toLowerCase())) return { type: m[1].toLowerCase(), scope: m[2] || '', text: m[3] };
  const bracket = title.match(/^\[(\w+)\]\s*(.+)$/);
  if (bracket) return { type: bracket[1].toLowerCase() === 'bug' ? 'fix' : 'other', scope: '', text: bracket[2] };
  return { type: /^fix/i.test(title) ? 'fix' : 'other', scope: '', text: title };
}

const monthLabel = (d) => new Date(d + 'T00:00:00').toLocaleString('en-GB', { month: 'long', year: 'numeric' });
const shortDate = (d) => new Date(d + 'T00:00:00').toLocaleString('en-GB', { day: '2-digit', month: 'short' });

renderMiniFooter($('[data-mini-footer]'));
const ready = initShell({ page: 'oss' });

if (!reduceMotion) {
  const chars = splitChars($('.log-hero__title .split'));
  const intro = gsap.timeline({ paused: true, defaults: { ease: 'expo.out', duration: 1.2 } })
    .from(chars, { yPercent: 115, stagger: 0.035 })
    .from(['.cs-hero__meta > *', '.log-hero__copy'], { y: 18, opacity: 0, stagger: 0.07, duration: 0.9 }, 0.3);
  ready.then(() => intro.play());
}

fetch('/data/prs.json')
  .then((r) => r.json())
  .then(build)
  .catch(() => {
    $('[data-log-list]').innerHTML = '<p class="log__empty">Couldn’t load the PR list. See them on <a href="https://github.com/pulls?q=is%3Apr+author%3Avedant21-oss+is%3Amerged">GitHub ↗</a>.</p>';
  });

function build(prs) {
  const repos = new Set(prs.map((p) => p.repo));
  const first = prs[prs.length - 1]?.date;

  // stats
  const stats = [
    [prs.length, 'merged PRs'],
    [repos.size, 'repositories'],
    [prs.filter((p) => orgOf(p.repo) === 'OpenTelemetry').length, 'into OpenTelemetry'],
    [first ? monthLabel(first).split(' ')[0].slice(0, 3) + ' ’' + first.slice(2, 4) : '—', 'first merge'],
  ];
  $('[data-log-stats]').innerHTML = stats
    .map(([n, l]) => `<div class="log-stat"><b class="display" data-n="${typeof n === 'number' ? n : ''}">${esc(n)}</b><span class="mono">${esc(l)}</span></div>`)
    .join('');

  // filters
  const counts = {};
  prs.forEach((p) => { const o = orgOf(p.repo); counts[o] = (counts[o] || 0) + 1; });
  const orgs = ['All', 'OpenTelemetry', 'Sugar Labs', 'KitOps', 'Other'].filter((o) => o === 'All' || counts[o]);
  $('[data-log-filters]').innerHTML = orgs
    .map((o, i) => `<button type="button" class="log-filter${i === 0 ? ' is-active' : ''}" data-org="${esc(o)}" aria-pressed="${i === 0}">
        ${esc(o)} <span>${o === 'All' ? prs.length : counts[o]}</span></button>`)
    .join('');

  // list, grouped by month
  let month = '';
  $('[data-log-list]').innerHTML = prs
    .map((p) => {
      const t = parseTitle(p.title);
      const m = monthLabel(p.date);
      const head = m !== month ? `<h2 class="log__month mono" data-month="${esc(m)}">${esc(m)}</h2>` : '';
      month = m;
      return `${head}
        <a class="log-row" href="${esc(p.url)}" target="_blank" rel="noopener" data-org="${esc(orgOf(p.repo))}" data-month="${esc(m)}">
          <span class="log-row__date mono">${esc(shortDate(p.date))}</span>
          <span class="log-row__repo mono">${esc(orgOf(p.repo) === 'Other' ? p.repo : orgOf(p.repo))}</span>
          <span class="log-row__title"><span class="tag tag--${t.type}">${esc(t.type)}</span>${t.scope ? `<span class="log-row__scope mono">${esc(t.scope)}</span>` : ''}${esc(t.text)}</span>
          <span class="log-row__arrow" aria-hidden="true">↗</span>
        </a>`;
    })
    .join('');

  // filtering: list fades out, filter applies, matching rows stagger back in
  const list = $('[data-log-list]');
  const apply = (org) => {
    const visibleMonths = new Set();
    $$('.log-row', list).forEach((row) => {
      const show = org === 'All' || row.dataset.org === org;
      row.hidden = !show;
      if (show) visibleMonths.add(row.dataset.month);
    });
    $$('.log__month', list).forEach((h) => (h.hidden = !visibleMonths.has(h.dataset.month)));
    ScrollTrigger.refresh();
  };
  $$('.log-filter').forEach((btn) =>
    btn.addEventListener('click', () => {
      if (btn.classList.contains('is-active')) return;
      $$('.log-filter').forEach((b) => { b.classList.toggle('is-active', b === btn); b.setAttribute('aria-pressed', String(b === btn)); });
      if (reduceMotion) { apply(btn.dataset.org); return; }
      gsap.killTweensOf(list);
      gsap.to(list, {
        opacity: 0, y: 12, duration: 0.25, ease: 'power2.in',
        onComplete: () => {
          apply(btn.dataset.org);
          gsap.set(list, { opacity: 1, y: 0 });
          const shown = $$('.log-row:not([hidden]), .log__month:not([hidden])', list).slice(0, 24);
          gsap.fromTo(shown, { opacity: 0, x: -24 }, { opacity: 1, x: 0, duration: 0.6, stagger: 0.03, ease: 'expo.out', overwrite: true });
        },
      });
    })
  );

  // /oss/?org=Sugar%20Labs arrives pre-filtered (used by links on the skills page)
  const wanted = new URLSearchParams(location.search).get('org');
  if (wanted && wanted !== 'All' && counts[wanted]) {
    $$('.log-filter').forEach((b) => { b.classList.toggle('is-active', b.dataset.org === wanted); b.setAttribute('aria-pressed', String(b.dataset.org === wanted)); });
    apply(wanted);
  }

  if (reduceMotion) return;

  // count-up stats and row reveals
  $$('.log-stat b[data-n]').forEach((b) => {
    const n = +b.dataset.n;
    if (!n) return;
    const o = { v: 0 };
    ready.then(() => gsap.to(o, { v: n, duration: 1.6, ease: 'power3.out', delay: 0.3, onUpdate: () => (b.textContent = Math.round(o.v)) }));
    b.textContent = '0';
  });
  ready.then(() => gsap.from('.log-stat', { y: 30, opacity: 0, stagger: 0.08, duration: 1, ease: 'expo.out', delay: 0.2 }));
  gsap.from('.log-filter', { y: 20, opacity: 0, stagger: 0.05, duration: 0.8, ease: 'expo.out', scrollTrigger: { trigger: '.log__filters', start: 'top 90%' } });
  ScrollTrigger.batch('.log-row, .log__month', {
    start: 'top 94%',
    once: true,
    onEnter: (els) => gsap.from(els, { y: 30, opacity: 0, stagger: 0.04, duration: 0.8, ease: 'expo.out' }),
  });
  ScrollTrigger.refresh();
}
