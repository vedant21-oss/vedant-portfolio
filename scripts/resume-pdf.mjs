// Résumé PDF (public/Vedant-Malode-Resume.pdf), generated from src/data.js with headless Chrome.
// Not part of the normal build. Re-run after changing projects, posts or experience:
//   npm i --no-save playwright && node scripts/resume-pdf.mjs .
// Builds public/Vedant-Malode-Resume.pdf (A4, one page) from src/data.js.
import { chromium } from 'playwright';
import { pathToFileURL } from 'node:url';
import { writeFileSync, unlinkSync } from 'node:fs';

const site = process.argv[2];
const d = await import(pathToFileURL(`${site}/src/data.js`).href);
const { SITE_URL } = await import(pathToFileURL(`${site}/site.config.js`).href);
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const host = (u) => u.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');
const pick = (slug) => d.projects.find((p) => p.slug === slug);

const exp = d.experience.filter((e) => ['OpenTelemetry', 'Techify', 'GirlScript Summer of Code', 'Sugar Labs', 'Central India Hackathon 3.0'].includes(e.title));
const projs = ['techify', 'andhaar', 'codeorbit', 'creatorai'].map(pick);
const skillLines = [
  ['Languages', 'TypeScript, JavaScript, Python, Go, SQL, C++'],
  ['Frontend', 'React, Next.js, Tailwind CSS, Vite, GSAP'],
  ['Backend', 'Node.js, Express, FastAPI, WebSockets, REST APIs'],
  ['Data & AI', 'PostgreSQL, Prisma, pgvector, Supabase, Claude & Gemini APIs, RAG, OpenCV'],
  ['Systems', 'OpenTelemetry, Docker, Cloud Run, Vercel, Git, Vitest, Go testing'],
];

const html = `<!doctype html><html><head><meta charset="utf-8">
<style>
@import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Manrope:wght@400;500;600;700&display=swap');
@page { size: A4; margin: 0; }
* { margin: 0; padding: 0; box-sizing: border-box; }
body { font-family: Manrope, sans-serif; color: #1a1a1a; font-size: 8.7pt; line-height: 1.36; padding: 11mm 13mm 9mm; }
h1 { font-family: 'Bebas Neue'; font-weight: 400; font-size: 30pt; line-height: .9; letter-spacing: .01em; }
.role { font-weight: 600; color: #cb450c; margin-top: 3px; font-size: 10.5pt; }
.contact { margin-top: 6px; color: #444; font-size: 8.8pt; }
.contact a { color: #444; text-decoration: none; }
.top { display: flex; justify-content: space-between; align-items: flex-end; border-bottom: 2px solid #1a1a1a; padding-bottom: 9px; }
.badge { text-align: right; font-size: 8.6pt; color: #444; }
.badge b { display: block; font-family: 'Bebas Neue'; font-weight: 400; font-size: 22pt; color: #cb450c; line-height: 1; }
h2 { font-family: 'Bebas Neue'; font-weight: 400; font-size: 14pt; letter-spacing: .04em; margin: 8px 0 3px; color: #cb450c; }
.summary { margin-top: 7px; color: #333; }
.item { margin-bottom: 4px; }
.row { display: flex; justify-content: space-between; gap: 10px; }
.row b { font-weight: 700; }
.when { color: #666; white-space: nowrap; font-size: 8.6pt; }
.sub { color: #cb450c; font-weight: 600; font-size: 8.8pt; }
.desc { color: #333; }
.cols { display: grid; grid-template-columns: 1fr 1fr; gap: 0 16px; }
.skills div { margin-bottom: 2px; } .skills b { font-weight: 700; }
ul { padding-left: 13px; } li { margin-bottom: 1px; color: #333; }
.foot { margin-top: 8px; font-size: 8pt; color: #888; }
</style></head><body>
<div class="top">
  <div>
    <h1>${esc(d.profile.full)}</h1>
    <div class="role">${esc(d.profile.role)} · ${esc(d.profile.headline)}</div>
    <div class="contact">${esc(d.profile.location)} · <a>${esc(d.profile.email)}</a> · <a>${host(d.profile.socials[0].url)}</a> · <a>${host(d.profile.socials[1].url)}</a> · <a>${host(SITE_URL)}</a></div>
  </div>
  <div class="badge"><b>${d.gh.merged}</b>merged open-source PRs</div>
</div>
<p class="summary">${esc(d.profile.intro)}</p>

<h2>Experience</h2>
${exp.map((e) => `<div class="item"><div class="row"><b>${esc(e.title)} <span class="sub">· ${esc(e.role)}</span></b><span class="when">${esc(e.when.replace('Now', 'Present'))}</span></div><div class="desc">${esc(e.body)}</div></div>`).join('')}

<h2>Projects</h2>
<div class="cols">
${projs.map((p) => `<div class="item"><div class="row"><b>${esc(p.title)} <span class="sub">· ${esc(p.tag)}</span></b><span class="when">${esc(p.year)}</span></div><div class="desc">${esc(p.desc.split('. ')[0])}. <i>${esc(p.stack.slice(0, 4).join(', '))}</i></div></div>`).join('')}
</div>

<div class="cols">
  <div>
    <h2>Skills</h2>
    <div class="skills">${skillLines.map(([k, v]) => `<div><b>${k}:</b> ${esc(v)}</div>`).join('')}</div>
    <h2>Education</h2>
    ${d.education.slice(0, 2).map((e) => `<div class="item"><div class="row"><b>${esc(e.title)}</b><span class="when">${esc(e.when)}</span></div><div class="desc">${esc(e.place)}</div></div>`).join('')}
  </div>
  <div>
    <h2>Open source</h2>
    <ul>
      <li><b>OpenTelemetry Go</b>: ${d.gh.otel} merged PRs (gofiber instrumentation, GenAI semconv, ADRs, toolchain fixes)</li>
      <li><b>Sugar Labs</b>: ${d.gh.sugar} merged PRs to Music Blocks and po-utils (WAV export, audio, i18n)</li>
      <li><b>KitOps (CNCF)</b>: ${d.gh.kitops} merged PRs (cache safety, Hugging Face pagination)</li>
      <li>Also: sktime, checkpointctl, arnio, ML-CaPsule; PRs to Kubernetes, OpenYurt, PipeCD, Dart SDK</li>
    </ul>
    <h2>Awards</h2>
    <ul>${d.recognition.awards.slice(0, 3).map((a) => `<li><b>${esc(a.title)}</b>, ${esc(a.issuer)}${a.date ? ` (${esc(a.date)})` : ''}</li>`).join('')}</ul>
    <h2>Certifications</h2>
    <p class="desc">${d.recognition.certifications.map((c) => esc((c.mark === 'AI4All' ? 'AI For All' : c.mark) + ': ' + c.name)).join(' · ')}</p>
  </div>
</div>
<p class="foot">Full case studies, every merged PR and write-ups: ${host(SITE_URL)}</p>
</body></html>`;

const tmp = `${site}/.resume-tmp.html`;
writeFileSync(tmp, html);
const b = await chromium.launch({ channel: 'chrome' });
const p = await b.newPage({ viewport: { width: 794, height: 1123 } });
await p.goto(pathToFileURL(tmp).href, { waitUntil: 'networkidle' });
await p.evaluate(() => document.fonts.ready);
const height = await p.evaluate(() => document.body.scrollHeight);
await p.pdf({ path: `${site}/public/Vedant-Malode-Resume.pdf`, format: 'A4', printBackground: true });
console.log('content height px:', height, '(A4 at 96dpi = 1123)');
await b.close();
unlinkSync(tmp);
