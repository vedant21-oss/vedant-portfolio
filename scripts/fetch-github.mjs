// Runs before every build (npm run build). Pulls fresh numbers from GitHub so the
// site stays current without anyone committing data:
//   public/data/prs.json     every merged PR (powers /oss/)
//   public/data/github.json  totals used by the home and skills pages
// If GitHub can't be reached, the existing files are kept and the build carries on.
// Optional: set GITHUB_TOKEN (in Vercel env vars) for higher rate limits and the
// yearly contribution count, which needs an authenticated GraphQL call.
import { readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

const USER = 'vedant21-oss';
const dir = resolve(import.meta.dirname, '../public/data');
const token = process.env.GITHUB_TOKEN;
const headers = { Accept: 'application/vnd.github+json', 'User-Agent': 'portfolio-build' };
if (token) headers.Authorization = `Bearer ${token}`;

async function search(q) {
  const items = [];
  for (let page = 1; page <= 5; page++) {
    const res = await fetch(`https://api.github.com/search/issues?q=${encodeURIComponent(q)}&per_page=100&page=${page}`, { headers });
    if (!res.ok) throw new Error(`GitHub search ${res.status}`);
    const body = await res.json();
    items.push(...body.items);
    if (items.length >= body.total_count || body.items.length < 100) break;
  }
  return items;
}

const repoOf = (item) => item.repository_url.replace('https://api.github.com/repos/', '');

async function contributionsThisYear() {
  if (!token) return null;
  const res = await fetch('https://api.github.com/graphql', {
    method: 'POST',
    headers: { ...headers, 'Content-Type': 'application/json' },
    body: JSON.stringify({ query: `{ user(login: "${USER}") { contributionsCollection { contributionCalendar { totalContributions } } } }` }),
  });
  const body = await res.json();
  return body?.data?.user?.contributionsCollection?.contributionCalendar?.totalContributions ?? null;
}

try {
  const [merged, all] = await Promise.all([
    search(`is:pr author:${USER} is:merged`),
    search(`is:pr author:${USER}`),
  ]);
  const prs = merged
    .map((it) => ({ repo: repoOf(it), title: it.title, url: it.html_url, date: (it.pull_request?.merged_at || it.closed_at).slice(0, 10) }))
    .sort((a, b) => b.date.localeCompare(a.date));
  const byRepo = {};
  for (const p of prs) byRepo[p.repo] = (byRepo[p.repo] || 0) + 1;

  let previous = {};
  try { previous = JSON.parse(readFileSync(resolve(dir, 'github.json'), 'utf8')); } catch { /* first run */ }
  const contributions = (await contributionsThisYear().catch(() => null)) ?? previous.contributions ?? null;
  const publicRepos = (await fetch(`https://api.github.com/users/${USER}`, { headers }).then((r) => (r.ok ? r.json() : null)).catch(() => null))?.public_repos ?? previous.publicRepos ?? null;

  const summary = {
    updated: new Date().toISOString().slice(0, 10),
    merged: prs.length,
    byRepo,
    repos: new Set(all.map(repoOf)).size,
    contributions,
    publicRepos,
  };
  writeFileSync(resolve(dir, 'prs.json'), JSON.stringify(prs, null, 2) + '\n');
  writeFileSync(resolve(dir, 'github.json'), JSON.stringify(summary, null, 2) + '\n');
  console.log(`[github] ${summary.merged} merged PRs across ${Object.keys(byRepo).length} repos (${summary.repos} repos with any PR)`);
} catch (err) {
  console.warn(`[github] could not refresh (${err.message}); keeping the saved data`);
}
