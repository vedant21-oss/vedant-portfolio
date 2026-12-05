// Share cards (public/og/*.png), generated from src/data.js with headless Chrome.
// Not part of the normal build. Re-run after changing projects, posts or experience:
//   npm i --no-save playwright && node scripts/og-cards.mjs .
// Renders 1200x630 share cards into public/og/ using the site's own fonts and colours.
import { chromium } from 'playwright';
import { pathToFileURL } from 'node:url';
import { mkdirSync, writeFileSync, unlinkSync } from 'node:fs';

const site = process.argv[2];
const pub = `${site}/public`;
const outDir = `${pub}/og`;
mkdirSync(outDir, { recursive: true });
const { projects, stats } = await import(pathToFileURL(`${site}/src/data.js`).href);
const { posts } = await import(pathToFileURL(`${site}/src/posts.js`).href);
const file = (p) => pathToFileURL(`${pub}${p}`).href;
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const merged = stats.find((s) => /merged pull/i.test(s.label))?.value ?? 52;

const css = `
@import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=JetBrains+Mono:wght@500&family=Manrope:wght@500;600&display=swap');
*{margin:0;padding:0;box-sizing:border-box}
body{width:1200px;height:630px;background:#111;color:#ecebe6;font-family:Manrope,sans-serif;overflow:hidden;position:relative}
.mono{font-family:'JetBrains Mono',monospace;font-size:18px;letter-spacing:.06em;text-transform:uppercase;color:#8a8a8a}
.disp{font-family:'Bebas Neue',sans-serif;line-height:.86;color:#ecebe6}
.acc{color:#cb450c}
.top{position:absolute;top:52px;left:64px;right:64px;display:flex;justify-content:space-between}
.foot{position:absolute;bottom:48px;left:64px;right:64px;display:flex;justify-content:space-between;align-items:center}
.logo{font-family:'Bebas Neue';font-size:34px;color:#ecebe6;letter-spacing:.03em}
.logo sup{font-family:Manrope;font-size:13px;vertical-align:top}
.bar{position:absolute;left:0;right:0;bottom:0;height:10px;background:#cb450c}
.dots{position:absolute;inset:0;background:radial-gradient(rgba(255,255,255,.07) 1.2px,transparent 1.7px) 0 0/16px 16px}
`;

const shell = (inner) => `<!doctype html><html><head><meta charset="utf-8"><style>${css}</style></head><body><div class="dots"></div>${inner}<div class="bar"></div></body></html>`;
const foot = (label) => `<div class="foot"><span class="logo">VEDANT<sup>®</sup></span><span class="mono">${esc(label)}</span></div>`;

const cards = [];

// home: big name + breakout photo on an orange card
cards.push(['home', shell(`
  <div class="top"><span class="mono">AI · Full stack · Open source</span><span class="mono acc">LFX '26 Mentee @ OpenTelemetry</span></div>
  <div style="position:absolute;left:64px;top:150px" class="disp"><div style="font-size:190px">VEDANT</div><div style="font-size:190px;padding-left:90px">MALODE</div></div>
  <div style="position:absolute;right:70px;top:150px;width:330px;height:380px;background:#cb450c;border-radius:16px;overflow:hidden">
    <div style="position:absolute;inset:0;background:radial-gradient(rgba(17,17,17,.35) 1.2px,transparent 1.7px) 0 0/10px 10px"></div>
  </div>
  <img src="${file('/me-cutout.webp')}" style="position:absolute;right:70px;bottom:100px;width:330px;filter:grayscale(1) contrast(1.15)">
  ${foot(`${merged} merged open-source PRs`)}`)]);

const page = (slug, kicker, title, sub) => cards.push([slug, shell(`
  <div class="top"><span class="mono">${esc(kicker)}</span><span class="mono acc">Vedant Malode</span></div>
  <div style="position:absolute;left:64px;top:170px;right:64px">
    <div class="disp" style="font-size:168px">${esc(title)}</div>
    <p style="margin-top:26px;font-size:30px;line-height:1.35;color:#bdbdb8;max-width:900px">${esc(sub)}</p>
  </div>
  ${foot('AI & full-stack developer · Pune')}`)]);
page('oss', 'Open source', 'Open-source log', `${merged} merged pull requests across OpenTelemetry, Sugar Labs, KitOps and more.`);
page('skills', 'Skills & learning', 'Skills & learning', 'What I have learned, and the projects and merged PRs that prove it.');
page('writing', 'Writing', 'Writing', 'Notes from real fixes and features shipped in open source.');

// projects: title + tag on the left, the live-site screenshot in a browser frame on the right
for (const p of projects) {
  cards.push([p.slug, shell(`
    <div class="top"><span class="mono">Case study · ${esc(p.year)}</span><span class="mono acc">${esc(p.tag)}</span></div>
    <div style="position:absolute;left:64px;top:150px;width:470px">
      <div class="disp" style="font-size:${p.title.length > 10 ? 104 : 136}px">${esc(p.title)}</div>
      <p style="margin-top:22px;font-size:22px;line-height:1.45;color:#bdbdb8">${esc(p.desc.split('. ')[0])}.</p>
      <p class="mono" style="margin-top:22px;font-size:15px;color:#cb450c">${esc(p.stack.slice(0, 4).join(' · '))}</p>
    </div>
    <div style="position:absolute;right:-40px;top:130px;width:640px;border-radius:14px;overflow:hidden;background:#1c1c1c;border:1px solid #333;transform:rotate(-3deg);box-shadow:0 30px 70px rgba(0,0,0,.6)">
      <div style="display:flex;gap:8px;padding:12px 16px;border-bottom:1px solid #2a2a2a"><i style="width:12px;height:12px;border-radius:50%;background:#ff5f57"></i><i style="width:12px;height:12px;border-radius:50%;background:#febc2e"></i><i style="width:12px;height:12px;border-radius:50%;background:#28c840"></i></div>
      <img src="${file(p.image)}" style="display:block;width:100%;aspect-ratio:16/10;object-fit:cover;object-position:top">
    </div>
    ${foot('')}`)]);
}

// posts: big title on an orange panel
for (const post of posts) {
  cards.push([`post-${post.slug}`, shell(`
    <div style="position:absolute;inset:0;background:#cb450c"></div>
    <div class="top"><span class="mono" style="color:#111">Writing · ${esc(post.read)} read</span><span class="mono" style="color:#111">${esc(post.tags.join(' · '))}</span></div>
    <div style="position:absolute;left:64px;right:64px;top:150px">
      <div class="disp" style="font-size:${post.title.length > 52 ? 92 : 112}px;color:#111;max-width:1000px">${esc(post.title)}</div>
    </div>
    <div class="foot"><span class="logo" style="color:#111">VEDANT<sup>®</sup></span><span class="mono" style="color:#111">${esc(post.pr.label)}</span></div>`)]);
}

const b = await chromium.launch({ channel: 'chrome' });
const page2 = await b.newPage({ viewport: { width: 1200, height: 630 } });
for (const [name, html] of cards) {
  const tmp = `${outDir}/.${name}.html`;
  writeFileSync(tmp, html);
  await page2.goto(pathToFileURL(tmp).href, { waitUntil: 'networkidle' });
  await page2.evaluate(() => document.fonts.ready);
  await page2.screenshot({ path: `${outDir}/${name}.png` });
  unlinkSync(tmp);
  console.log('og', name);
}
await b.close();
