# Vedant Malode — Portfolio

My personal site: projects, case studies, skills, and every open-source PR I've had merged.

**Pages**

- `/` home: hero, about, stack, numbers, selected work, open source, experience, contact
- `/project/?p=<slug>` case study for each project
- `/skills/` what I've learned and where I used it, plus a learning timeline
- `/oss/` log of all merged pull requests, filterable by project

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

Refresh the merged-PR list (needs the GitHub CLI, logged in):

```bash
npm run update-prs
```

## Deploying

Hosted on Vercel. Every push to `main` redeploys automatically. Vercel detects Vite; the defaults (build `npm run build`, output `dist`) are correct.
