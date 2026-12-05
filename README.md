# Vedant Malode — Portfolio

My personal site: projects, case studies, skills, and every open-source PR I've had merged.

**Pages**

- `/` home: hero, about, stack, numbers, selected work, open source, experience, contact
- `/work/<slug>/` case study for each project (a real HTML page per project, so link previews work)
- `/skills/` what I've learned and where I used it, plus a learning timeline
- `/oss/` log of all merged pull requests, filterable by project
- `/writing/` and `/writing/<slug>/` write-ups of real merged PRs
- `/404.html` custom not-found page

**Built with** Vite, vanilla JS, GSAP (ScrollTrigger, Draggable), Lenis smooth scroll and the Web Audio API.

## Run locally

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # production build in dist/
npm run preview   # serve the build
```

## Editing content

Almost all text lives in [`src/data.js`](src/data.js): profile, stack, stats, projects (and their case studies), open source, experience, education, skills, timeline.

Project facts come from each repo's README, experience and education from my LinkedIn, and open-source numbers from the GitHub API.

Posts live in [`src/posts.js`](src/posts.js), the public URL in [`site.config.js`](site.config.js).

GitHub numbers (merged PRs, per-repo counts, contributions) are fetched fresh on every build by
`scripts/fetch-github.mjs`. To refresh them locally: `npm run update-prs`.

Share cards and the résumé PDF are generated from the same data (needs `npm i --no-save playwright` once):

```bash
npm run og       # public/og/*.png
npm run resume   # public/Vedant-Malode-Resume.pdf
```

## Deploying

Hosted on Vercel. Every push to `main` redeploys automatically. Vercel detects Vite; the defaults (build `npm run build`, output `dist`) are correct.

- **Daily refresh:** `.github/workflows/daily-refresh.yml` calls a Vercel deploy hook every morning, so the build re-fetches GitHub data. Create the hook in Vercel (Settings → Git → Deploy Hooks) and save it as the repo secret `VERCEL_DEPLOY_HOOK`.
- **Analytics:** enable it in Vercel (Project → Analytics). The script is already on every page.
- **Custom domain:** add it in Vercel (Settings → Domains), then change `SITE_URL` in `site.config.js`.
