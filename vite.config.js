import { resolve } from 'node:path';
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { defineConfig } from 'vite';
import { SITE_URL } from './site.config.js';
import { projects } from './src/data.js';
import { posts } from './src/posts.js';

const root = import.meta.dirname;
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

// Pages that exist as files (besides the generated /work/<slug>/ pages).
const STATIC_PAGES = ['/', '/skills/', '/oss/', '/writing/'];

/*
 * Clean case-study URLs: /work/<slug>/ is a real HTML file per project, so link
 * previews (LinkedIn, WhatsApp, X) see that project's title, description and
 * share image without running JavaScript. Also writes sitemap.xml + robots.txt.
 */
function workPages() {
  const rewrite = (req, _res, next) => {
    if (/^\/work\/[\w-]+\/?(\?.*)?$/.test(req.url)) req.url = '/project/index.html';
    else if (/^\/writing\/(?!post\/)[\w-]+\/?(\?.*)?$/.test(req.url)) req.url = '/writing/post/index.html';
    next();
  };
  return {
    name: 'work-pages',
    configureServer(server) { server.middlewares.use(rewrite); },
    configurePreviewServer(server) { server.middlewares.use(rewrite); },
    closeBundle() {
      const dist = resolve(root, 'dist');
      const page = (templatePath, outDir, { path, title, desc, image, type = 'website' }) => {
        let html;
        try { html = readFileSync(resolve(dist, templatePath), 'utf8'); } catch { return; }
        const url = `${SITE_URL}${path}`;
        html = html
          .replace(/<title>.*?<\/title>/, `<title>${esc(title)}</title>`)
          .replace(/(<meta name="description" content=")[^"]*/, `$1${esc(desc)}`)
          .replace(/(<meta property="og:type" content=")[^"]*/, `$1${type}`)
          .replace(/(<meta property="og:title" content=")[^"]*/, `$1${esc(title)}`)
          .replace(/(<meta property="og:description" content=")[^"]*/, `$1${esc(desc)}`)
          .replace(/(<meta property="og:url" content=")[^"]*/, `$1${url}`)
          .replace(/(<meta property="og:image" content=")[^"]*/, `$1${SITE_URL}/og/${image}.png`)
          .replace(/(<meta name="twitter:image" content=")[^"]*/, `$1${SITE_URL}/og/${image}.png`)
          .replace(/(<link rel="canonical" href=")[^"]*/, `$1${url}`);
        mkdirSync(resolve(dist, outDir), { recursive: true });
        writeFileSync(resolve(dist, outDir, 'index.html'), html);
      };
      for (const p of projects) {
        page('project/index.html', `work/${p.slug}`, { path: `/work/${p.slug}/`, title: `${p.title} — Case study · Vedant Malode`, desc: p.desc, image: p.slug });
      }
      for (const post of posts) {
        page('writing/post/index.html', `writing/${post.slug}`, { path: `/writing/${post.slug}/`, title: `${post.title} · Vedant Malode`, desc: post.summary, image: `post-${post.slug}`, type: 'article' });
      }
      const today = new Date().toISOString().slice(0, 10);
      const urls = [...STATIC_PAGES, ...projects.map((p) => `/work/${p.slug}/`), ...posts.map((p) => `/writing/${p.slug}/`)];
      writeFileSync(resolve(dist, 'sitemap.xml'),
        `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${
          urls.map((u) => `  <url><loc>${SITE_URL}${u}</loc><lastmod>${today}</lastmod></url>`).join('\n')
        }\n</urlset>\n`);
      writeFileSync(resolve(dist, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`);
    },
  };
}

// Swap %SITE_URL% in every HTML page so share tags carry absolute URLs.
function siteUrl() {
  return { name: 'site-url', transformIndexHtml: (html) => html.replaceAll('%SITE_URL%', SITE_URL) };
}

export default defineConfig({
  plugins: [siteUrl(), workPages()],
  build: {
    rollupOptions: {
      input: {
        main: resolve(root, 'index.html'),
        project: resolve(root, 'project/index.html'),
        oss: resolve(root, 'oss/index.html'),
        skills: resolve(root, 'skills/index.html'),
        writing: resolve(root, 'writing/index.html'),
        post: resolve(root, 'writing/post/index.html'),
        notfound: resolve(root, '404.html'),
      },
    },
  },
});
