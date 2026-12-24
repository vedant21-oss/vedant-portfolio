// ─────────────────────────────────────────────────────────────
//  All site content lives here. Edit this file, the page updates.
//  Pulled from github.com/vedant21-oss on 2026-12-24.
//  Experience, education and recognition come from LinkedIn (Dec 2026).
// ─────────────────────────────────────────────────────────────

// Live GitHub numbers, refreshed on every build by scripts/fetch-github.mjs.
import github from '../public/data/github.json' with { type: 'json' };
const OTEL = 'open-telemetry/opentelemetry-go-compile-instrumentation';
const prsIn = (repo, fallback) => github.byRepo?.[repo] ?? fallback;
export const gh = {
  merged: github.merged ?? 52,
  otel: prsIn(OTEL, 34) + prsIn('open-telemetry/opentelemetry-go-compile-contrib', 2),
  sugar: prsIn('sugarlabs/musicblocks', 19) + prsIn('sugarlabs/po-utils', 1),
  kitops: prsIn('kitops-ml/kitops', 4),
  skbase: prsIn('sktime/skbase', 1),
  repos: github.repos ?? 19,
  publicRepos: github.publicRepos ?? 56,
  contributions: github.contributions ?? 398,
  updated: github.updated,
};
gh.otherPython = prsIn('sktime/skbase', 1) + prsIn('im-anishraj/arnio', 1) + prsIn('Niketkumardheeryan/ML-CaPsule', 1);

export const profile = {
  first: 'VEDANT',
  last: 'MALODE',
  full: 'Vedant Sachin Malode',
  role: 'AI & Full-Stack Developer',
  location: 'Pune, India',
  timezone: 'Asia/Kolkata',
  email: 'vedantmalodeofficial@gmail.com',
  status: 'Open to internships & collabs',
  headline: "LFX '26 Mentee @ OpenTelemetry",
  intro:
    "I build web products end to end and spend most of my time in open source. I'm an LFX '26 mentee at OpenTelemetry working on Go compile-time instrumentation, the founder of Techify, and a CS undergrad at NIAT in Pune.",
  socials: [
    { label: 'GitHub', url: 'https://github.com/vedant21-oss' },
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/vedant-malode-791a59352/' },
    { label: 'X / Twitter', url: 'https://x.com/vedant_malode' },
  ],
};

// "Now" strip in the About section. Edit these lines (and the month) whenever things change.
export const now = {
  updated: 'Dec 2026',
  items: [
    'Contributing to OpenTelemetry Go compile-time instrumentation',
    'Shipping new features on Techify',
    'Writing up the bugs I fix upstream',
    'Open to internships and collaborations',
  ],
};

export const ticker = [
  "LFX '26 Mentee @ OpenTelemetry", 'Founder @ Techify', "GSSoC '26", "Stanford Code in Place '26", 'Full-stack development', 'Open source', 'Next.js', 'TypeScript',
  'FastAPI', 'Go', 'Postgres + pgvector', 'Claude & Gemini APIs', 'Docker', 'Kubernetes', 'Testing',
];

export const stack = [
  {
    name: 'Frontend',
    desc: 'Interfaces that load fast and read clearly. Typed components, accessible markup, motion that serves the content.',
    tools: ['React', 'Next.js', 'TypeScript', 'Tailwind', 'Vite', 'shadcn/ui'],
  },
  {
    name: 'Backend',
    desc: 'APIs, auth, real-time sync and background jobs. Boring architecture that keeps working at 2 a.m.',
    tools: ['Node.js', 'Express', 'FastAPI', 'Django', 'Prisma', 'WebSockets'],
  },
  {
    name: 'Data',
    desc: 'Schemas first, migrations always. Relational by default, vectors when search needs meaning.',
    tools: ['PostgreSQL', 'pgvector', 'Supabase', 'MongoDB', 'Redis', 'MySQL'],
  },
  {
    name: 'AI',
    desc: 'LLM features with grounding, structured output and a fallback for when the model says no.',
    tools: ['Claude API', 'Gemini', 'RAG', 'PyTorch', 'OpenCV', 'FFmpeg'],
  },
  {
    name: 'Systems',
    desc: 'Go tooling, observability and containers, mostly learned by fixing real bugs in CNCF projects.',
    tools: ['Go', 'OpenTelemetry', 'Docker', 'Kubernetes', 'AWS', 'Vercel'],
  },
  {
    name: 'Testing',
    desc: "If it isn't tested it isn't done. Unit tests for engines, integration tests for the edges.",
    tools: ['Vitest', 'Go test', 'Pytest', 'Mocha', 'Testing Library', 'Postman'],
  },
];

// Numbers from GitHub (gh api) on 2026-12-04
export const stats = [
  { label: 'Merged pull requests to open source', value: gh.merged },
  { label: 'Merged into OpenTelemetry Go', value: gh.otel },
  { label: 'Upstream repositories contributed to', value: gh.repos },
  { label: 'GitHub contributions this year', value: gh.contributions },
  { label: 'Projects shipped and live', value: 6 },
];

// color: orange | cream | pink | ink
// Each project also gets its own case-study page at /work/<slug>/
export const projects = [
  {
    slug: 'techify',
    title: 'Techify',
    year: '2026',
    tag: 'Product',
    role: 'Founder · design, engine, full stack',
    color: 'orange',
    image: '/projects/techify.webp',
    preview: '/projects/techify.mp4',
    desc: 'Picks the right laptop or phone in India for your budget and use case. A scoring engine with 190+ unit tests ranks real devices and explains every pick in plain English, in English or Hindi.',
    problem: "Buying a laptop or phone in India means ten open tabs, spec sheets that don't map to what you'll actually do with the device, and reviews that contradict each other.",
    built: [
      'A framework-free TypeScript scoring engine with its own unit tests: pool every device under budget, normalise specs onto 0–100 (log scale where each doubling matters), then weight them per use case.',
      'Plain-English reasons for every pick, plus “cheaper, nearly as good” and “better for the same money” alternatives on each device page.',
      'Free-text search: “laptop under seventy thousand for coding and light gaming” is read by Claude with structured output. A tested keyword parser takes over without an API key and understands 70k, ₹45,000 and 1.5 lakh.',
      'Card-offer pricing with an EMI calculator, an upgrade checker, and side-by-side compare for up to three devices.',
      'Bilingual in English and Hindi, deployed on Vercel, and covered by 190+ unit tests.',
    ],
    stack: ['Next.js 16', 'TypeScript', 'Prisma 7', 'Postgres (Neon)', 'Tailwind 4', 'Claude', 'Vitest'],
    live: 'https://techify-nu.vercel.app',
    code: 'https://github.com/vedant21-oss/techify',
  },
  {
    slug: 'andhaar',
    title: 'Andhaar',
    year: '2026',
    tag: 'PromptWars × Hack2skill',
    role: 'Solo hackathon submission',
    color: 'cream',
    image: '/projects/andhaar.webp',
    preview: '/projects/andhaar.mp4',
    desc: 'Finds and hides Aadhaar, PAN, phone, card and email details in your files before you share them. Zero-trust and fully client-side: nothing ever leaves the browser.',
    problem: 'Student spreadsheets, clinical notes, support logs and resumes get emailed around full of personal data. One forwarded email leaks all of it, and most redaction tools want you to upload the file first.',
    built: [
      'A pure detection engine with no DOM or network dependencies, so it runs the same in the browser and in Node tests.',
      'Real validation, not just regex: Verhoeff checksums for Aadhaar, Luhn for cards, PAN holder-type rules, Indian mobile formats including Devanagari numerals, and disguised emails like “user [at] domain [dot] in”.',
      'Three redaction modes (full mask, partial mask, consistent pseudonyms), a CSV engine with one-click column hiding, and a weighted exposure score.',
      'Restorable redaction: the pseudonym map is encrypted with AES-256-GCM (PBKDF2, 250k iterations). Name and address detection uses Gemini Nano on-device, so text is never sent anywhere.',
    ],
    stack: ['Vanilla JS', 'Gemini Nano', 'Web Crypto', 'Cloud Run', 'Strict CSP'],
    live: 'https://vaulty-neon.vercel.app',
    code: 'https://github.com/vedant21-oss/vaulty',
  },
  {
    slug: 'codeorbit',
    title: 'CodeOrbit',
    year: '2026',
    tag: 'iQOO Hackathon',
    role: 'Full stack',
    color: 'pink',
    image: '/projects/codeorbit.webp',
    preview: '/projects/codeorbit.mp4',
    desc: 'A phone-first AI command center for developers. Snap a stack trace with the camera, get a root-cause analysis with diffs, and run your laptop’s test suite remotely over WebSockets.',
    problem: "When something breaks after hours you shouldn't need your laptop and a VPN just to read a stack trace or kick off a test run.",
    built: [
      'A WebSocket sync server that keeps a phone and a laptop in lockstep, streaming events both ways in real time.',
      'Camera OCR that pulls stack traces off any screen and feeds them to an AI debugger, which returns a root cause and a side-by-side diff before anything is applied.',
      'Remote test runs on the laptop with live progress on the phone, plus voice commands like “run unit tests” or “review PR”.',
      'A built-in phone simulator so judges could try the full two-device flow from one browser tab.',
    ],
    stack: ['React 19', 'TypeScript', 'Vite', 'Express', 'WebSockets', 'Tailwind'],
    live: 'https://code-orbit-rouge.vercel.app',
    code: 'https://github.com/vedant21-oss/CodeOrbit',
  },
  {
    slug: 'creatorai',
    title: 'CreatorAI',
    year: '2026',
    tag: 'Multimodal AI Hackathon',
    role: 'Team Dev Crew · full stack',
    color: 'ink',
    image: '/projects/creatorai.webp',
    preview: '/projects/creatorai.mp4',
    desc: 'Upload video, audio, PDFs, slides and photos once; get posts, scripts, clips and thumbnails that cite exactly where each claim came from. RAG over every modality.',
    problem: 'Creators keep their raw material in a pile of formats: a lecture video, its slides, a podcast, whiteboard photos. Turning that into posts means hours of re-watching, and AI writers that skip the source make things up.',
    built: [
      'Ingestion for video, audio, images, PDF, DOCX, PPTX and subtitles into one index of segments, each carrying its timestamp, page, slide or frame.',
      'Grounded chat over pgvector that cites [1] [2] [3] back to the exact moment or page, and answers “not in your sources” instead of guessing.',
      'A content studio with twenty formats, plus a video studio: scene detection, highlight suggestions, frame-accurate clips, reframing and burned-in subtitles.',
      'The Gemini key lives only on the backend; the browser never sees it.',
    ],
    stack: ['FastAPI', 'React', 'pgvector', 'Gemini 2.5', 'FFmpeg', 'OpenCV'],
    live: 'https://multi-media-seven.vercel.app',
    code: 'https://github.com/vedant21-oss/MultiMedia',
  },
  {
    slug: 'trafficguard',
    title: 'TrafficGuard AI',
    year: '2026',
    tag: 'Hackathon',
    role: 'Full stack',
    color: 'orange',
    image: '/projects/trafficguard.webp',
    preview: '/projects/trafficguard.mp4',
    desc: 'Traffic-risk heatmap and police deployment planner for 20 Nagpur junctions. Explainable risk scoring, budget-constrained officer allocation and an incident simulator.',
    problem: 'Traffic police have a fixed number of officers and a city of junctions whose risk changes by the hour. Deployment usually follows habit, not data.',
    built: [
      'A weighted 0–100 risk score per junction from volume, accidents, congestion, speed, time of day and weather, with the formula shown live.',
      'A budget-constrained optimiser that allocates 24 officers, avoiding overstaffing quiet zones while covering high-risk corridors.',
      'An incident simulator (accident, gridlock, VIP movement, ambulance) that surges risk and proposes nearest-donor redeployments.',
      'Explainable output: feature attribution bars, rule logs and a baseline-vs-AI comparison. All data is synthetic, built for the demo.',
    ],
    stack: ['Python', 'JavaScript', 'Leaflet', 'Optimization'],
    live: 'https://trafficguardai.vercel.app',
    code: null, // private repo
  },
  {
    slug: 'upchaar',
    title: 'Upchaar',
    year: '2026',
    tag: 'Healthcare SaaS',
    role: 'Full stack',
    color: 'cream',
    image: '/projects/upchaar.webp',
    preview: '/projects/upchaar.mp4',
    desc: 'Clinic management with role-based access for admins, doctors, receptionists and patients. Appointments, a live token queue, billing, and a Gemini chatbot in 9 Indian languages.',
    problem: 'Small clinics still run on paper registers and phone calls: patients wait without knowing their turn, and records live in three different places.',
    built: [
      'Supabase auth with four roles (admin, doctor, receptionist, patient), each seeing only what they need.',
      'Appointment booking and a live token queue that syncs across every device in real time.',
      'Patient records and billing in Postgres, with an analytics dashboard on top.',
      'A Gemini chatbot that answers patients in nine Indian languages.',
    ],
    stack: ['Node.js', 'Express', 'Supabase', 'Postgres', 'Gemini'],
    live: 'https://vedant21-oss.github.io/Upchaar/',
    code: 'https://github.com/vedant21-oss/Upchaar',
  },
];

const prs = (repo) => `https://github.com/${repo}/pulls?q=is%3Apr+author%3Avedant21-oss+is%3Amerged`;

export const openSource = [
  {
    org: 'OpenTelemetry',
    repo: 'opentelemetry-go-compile-instrumentation',
    url: prs('open-telemetry/opentelemetry-go-compile-instrumentation'),
    merged: gh.otel,
    since: 'Aug 2026',
    highlights: [
      'Added compile-time instrumentation for gofiber/fiber v2',
      'Moved the OpenAI and Anthropic GenAI instrumentations onto upstream semconv',
      'Fixed how the Anthropic instrumentation records gen_ai.request.top_k (contrib repo)',
      'Moved the k8s, Stripe and Kafka instrumentations onto otelcconv keys (contrib repo)',
      'Wrote ADR 0006 on organizing the semconv telemetry contract',
      'Fixed panics, races and non-deterministic go.mod output across the toolchain',
    ],
  },
  {
    org: 'Sugar Labs',
    repo: 'musicblocks',
    url: prs('sugarlabs/musicblocks'),
    merged: gh.sugar,
    since: 'Oct 2026',
    highlights: [
      'Made “Save as WAV” actually write a WAV file',
      'Gave mic recording its own recorder so exports stop breaking',
      'Added a diff view between saved moments in git time travel',
      'Made the git time-travel and project-tracking UI translatable',
      'Locked Planet messaging to its own origin instead of "*"',
      'Made the translation scanner (po-utils) pick up activity, palette and lesson strings',
    ],
  },
  {
    org: 'KitOps · CNCF',
    repo: 'kitops',
    url: prs('kitops-ml/kitops'),
    merged: gh.kitops,
    since: 'Nov 2026',
    highlights: [
      'Stopped cache cleanup from deleting entries other commands still use',
      'Followed pagination when listing Hugging Face repo files',
      'Stopped failed S3 downloads from leaving partial files behind',
    ],
  },
  {
    org: 'sktime',
    repo: 'skbase',
    url: prs('sktime/skbase'),
    merged: gh.skbase,
    since: 'Apr 2026',
    highlights: ['Fixed mixin flags being dropped under multiple inheritance'],
  },
];

export const alsoContributed = [
  'Kubernetes', 'p5.js', 'checkpointctl', 'OpenYurt', 'PipeCD', 'Dart SDK', 'Meshery', 'Cognee', 'MetaCall', 'OpenEverest', 'urunc', 'arnio', 'ML-CaPsule',
];

// From LinkedIn (Dec 2026). Newest and most relevant first.
export const experience = [
  {
    when: 'Sep 2026 — Now',
    title: 'OpenTelemetry',
    role: "LFX '26 Mentee · The Linux Foundation",
    body: `Selected for LFX Mentorship to work on OpenTelemetry Go compile-time instrumentation: writing and reviewing code with maintainers worldwide. ${gh.otel} merged PRs so far, including a new gofiber integration, GenAI semantic-convention work and ADRs.`,
  },
  {
    when: 'Oct 2026 — Now',
    title: 'Techify',
    role: 'Founder',
    body: 'Built from scratch: a laptop and phone recommender for Indian buyers with a scoring engine, Claude-powered search, card-offer pricing with an EMI calculator and an upgrade checker. Next.js 16, Postgres (Neon), 190+ unit tests, English and Hindi.',
  },
  {
    when: 'May 2026 — Now',
    title: 'GirlScript Summer of Code',
    role: "Contributor · GSSoC '26",
    body: 'Selected as an official contributor. Working on real open-source projects with mentors and other developers on GitHub.',
  },
  {
    when: 'Oct 2026 — Now',
    title: 'Sugar Labs',
    role: 'Open-source contributor',
    body: `${gh.sugar} merged PRs to Music Blocks and its translation tooling, covering audio export, error handling and internationalization.`,
  },
  {
    when: '2026',
    title: 'Stanford Code in Place',
    role: 'Student',
    body: "Stanford's global Python course: programming fundamentals, problem solving and computational thinking, alongside learners from around the world.",
  },
  {
    when: 'Jan 2026',
    title: 'Central India Hackathon 3.0',
    role: 'Team leader · Finalist',
    body: 'Led my team to the finals of a national 24-hour hackathon at SCET Nagpur, building solutions aligned with the UN Sustainable Development Goals.',
  },
  {
    when: '2026',
    title: 'Hackathons',
    role: 'Builder',
    body: 'iQOO Hackathon (CodeOrbit), PromptWars × Hack2skill (Andhaar, solo), Multimodal AI Hackathon with Dev Crew (CreatorAI), and TrafficGuard AI for Nagpur.',
  },
  {
    when: 'Now',
    title: 'Automind Labs',
    role: 'Founder',
    body: 'Where I explore ideas at the intersection of technology and AI.',
  },
  {
    when: '2025 — Now',
    title: 'Campus ambassador',
    role: 'IIT Kanpur · IIT Delhi · Techfest IIT Bombay',
    body: 'Represented events, workshops and competitions to students on and off campus, and coordinated with organizing teams. Also a student ambassador for LetsUpgrade and Internshala.',
  },
];

// big = the large outlined label on each card
export const education = [
  { big: '2025—29', when: '2025 — 2029', title: 'B.Tech, Computer Science (AI & DS)', place: 'NxtWave Institute of Advanced Technologies (NIAT) · Ajeenkya DY Patil University', current: true },
  { big: '2026', when: 'Mar — Jun 2026', title: 'Code in Place · Python', place: 'Stanford University' },
  { big: 'School', when: 'School', title: 'School of Scholars', place: 'Nagpur' },
];

export const recognition = {
  // From LinkedIn Honors & awards. photos: optional list of image paths in /public/awards/
  awards: [
    {
      title: 'Direct ticket to the GRIT 2026–27 finale',
      issuer: 'NIAT', date: 'Nov 2026',
      body: 'Recognized by NIAT for my open-source contributions with a direct ticket to the GRIT finale, skipping every qualifying round.',
      photos: [
        { src: '/awards/grit-1.webp', alt: 'Vedant holding the GRIT 2026–27 Direct Ticket to Finale board' },
        { src: '/awards/grit-2.webp', alt: 'Receiving the GRIT direct ticket' },
        { src: '/awards/grit-3.webp', alt: 'Celebrating the GRIT direct ticket with confetti' },
      ],
    },
    {
      title: 'Leadership Excellence Award',
      issuer: 'NIAT × Ajeenkya DY Patil University', date: 'Aug 2026',
      body: 'For taking initiative, empowering others and collaborating to create real impact through leadership, learning and technology.',
      photos: [{ src: '/awards/leadership.webp', alt: 'Receiving the Leadership Excellence Award certificate on stage' }],
    },
    {
      title: 'Central India Hackathon 3.0 finalist',
      issuer: 'SCET Nagpur', date: 'Jan 2026',
      body: 'Led my team through the shortlisting rounds to the finals of a national 24-hour hackathon built around the UN Sustainable Development Goals.',
    },
    {
      title: 'Cyber Minister',
      issuer: 'School Cabinet Award', date: '',
      body: 'Took charge as Cyber Minister of the school cabinet at the investiture ceremony.',
      photos: [{ src: '/awards/cyber-minister.webp', alt: 'Investiture ceremony for the school cabinet' }],
    },
  ],
  // mark = short text in the middle of each round badge
  certifications: [
    { mark: 'Appian', name: 'AI Application Challenge 2026' },
    { mark: 'Deloitte', name: 'Cyber Job Simulation · Australia' },
    { mark: 'Google', name: 'Google certifications' },
    { mark: 'AI4All', name: 'AI Aware & AI Appreciate badges' },
  ],
  communities: ['GDG Pune', 'GDG Cloud Mumbai', 'GDG Cloud Nagpur', 'GDG Cloud San Francisco', 'Kaggle', 'Google Cloud & NVIDIA community'],
};


export const process = [
  { title: 'Understand', body: 'Read the code and the problem before touching either. Reproduce the bug, define what done looks like.' },
  { title: 'Design', body: 'Pick the simplest architecture that fits. Sketch the data model and the failure cases first.' },
  { title: 'Build', body: 'Ship in small, reviewable pieces with types, tests and commit messages that explain why.' },
  { title: 'Verify', body: 'Test the edges, measure, then call it done. Then write it down for the next person.' },
];

// ─────────────────────────────────────────────────────────────
//  Skills page (/skills/). Every skill lists what I learned and
//  where I used it, so each claim links to real work.
//  usedIn = project slugs from `projects`; oss = merged PR counts.
// ─────────────────────────────────────────────────────────────
export const skills = [
  // Frontend
  {
    id: 'react', name: 'React', group: 'Frontend',
    learned: [
      'Splitting UIs into small typed components and keeping state close to where it is used.',
      'Server state with TanStack Query and forms with React Hook Form + Zod validation.',
      'Building a two-device experience (phone + laptop views) that stays in sync in real time.',
    ],
    usedIn: ['codeorbit', 'creatorai'],
  },
  {
    id: 'nextjs', name: 'Next.js', group: 'Frontend',
    learned: [
      'App Router layouts, route handlers and keeping secrets on the server side.',
      'An API route that turns a plain-English sentence into a structured search, with a fallback when the AI call fails.',
    ],
    usedIn: ['techify'],
  },
  {
    id: 'typescript', name: 'TypeScript', group: 'Frontend',
    learned: [
      'Writing a framework-free scoring engine as a pure, typed module that can be unit-tested on its own.',
      'Typing WebSocket events end to end so the phone and laptop agree on every message.',
    ],
    usedIn: ['techify', 'codeorbit', 'creatorai'],
  },
  {
    id: 'webapis', name: 'JavaScript & Web APIs', group: 'Frontend',
    learned: [
      'Web Crypto: AES-256-GCM encryption with PBKDF2 key derivation, entirely in the browser.',
      'Chrome built-in AI (Gemini Nano) and language detection, running on-device.',
      'Strict Content Security Policy: no inline scripts, every handler bound from ES modules.',
      'GSAP, Lenis and the Web Audio API, which power this portfolio.',
    ],
    usedIn: ['andhaar', 'upchaar'],
  },
  {
    id: 'tailwind', name: 'Tailwind CSS', group: 'Frontend',
    learned: [
      'Utility-first styling with Tailwind 4 and shadcn/ui components.',
      'Keeping a consistent design system across dense, data-heavy dashboards.',
    ],
    usedIn: ['techify', 'codeorbit', 'creatorai'],
  },

  // Backend
  {
    id: 'node', name: 'Node.js & Express', group: 'Backend',
    learned: [
      'REST APIs with role-based access for four kinds of users.',
      'A WebSocket sync server that broadcasts events between devices.',
    ],
    usedIn: ['upchaar', 'codeorbit'],
  },
  {
    id: 'python', name: 'Python & FastAPI', group: 'Backend',
    learned: [
      'FastAPI with Pydantic v2, SQLAlchemy 2 and Alembic migrations.',
      'JWT access and refresh tokens with bcrypt password hashing.',
      'Budget-constrained optimisation and weighted risk scoring for TrafficGuard.',
    ],
    usedIn: ['creatorai', 'trafficguard'],
    oss: [{ label: 'sktime · arnio · ML-CaPsule', count: gh.otherPython, org: 'Other' }],
  },
  {
    id: 'realtime', name: 'Real-time systems', group: 'Backend',
    learned: [
      'WebSockets for live test progress streamed from laptop to phone.',
      'Supabase Realtime so a clinic queue updates on every screen at once.',
    ],
    usedIn: ['codeorbit', 'upchaar'],
  },

  // Data
  {
    id: 'postgres', name: 'PostgreSQL & Prisma', group: 'Data',
    learned: [
      'Modelling devices, specs and prices with Prisma 7 on Postgres.',
      'Patient records, appointments and billing on Supabase Postgres.',
    ],
    usedIn: ['techify', 'upchaar', 'creatorai'],
  },
  {
    id: 'rag', name: 'Vector search & RAG', group: 'Data',
    learned: [
      'Indexing video, audio, PDFs and slides into one pgvector store, each segment tagged with where it came from.',
      'Answers that cite their sources, and say “not in your sources” instead of guessing.',
    ],
    usedIn: ['creatorai'],
  },
  {
    id: 'supabase', name: 'Supabase', group: 'Data',
    learned: [
      'Auth with four roles, each seeing only what it needs.',
      'Realtime subscriptions for a live token queue.',
    ],
    usedIn: ['upchaar'],
  },

  // AI
  {
    id: 'llm', name: 'LLM APIs (Claude & Gemini)', group: 'AI',
    learned: [
      'Structured output from Claude, with a tested rule-based fallback when the API is unavailable.',
      'Gemini for multimodal understanding, and Gemini Nano fully on-device for private text.',
      'Keeping API keys on the server so the browser never sees them.',
    ],
    usedIn: ['techify', 'creatorai', 'andhaar', 'upchaar'],
    oss: [{ label: 'GenAI instrumentation in OpenTelemetry', org: 'OpenTelemetry' }],
  },
  {
    id: 'media', name: 'Computer vision & media', group: 'AI',
    learned: [
      'OpenCV scene detection and FFmpeg clipping, reframing and subtitle burn-in.',
      'OCR with Tesseract, and camera OCR that reads stack traces off a screen.',
    ],
    usedIn: ['creatorai', 'codeorbit'],
  },

  // Systems
  {
    id: 'go', name: 'Go', group: 'Systems',
    learned: [
      'Reading and rewriting Go ASTs for compile-time instrumentation.',
      'Making toolchain output deterministic: sorted go.mod replaces, atomic writes, safe file closing.',
      'Fixing races and panics in production CLIs with maintainers reviewing every line.',
    ],
    usedIn: [],
    oss: [
      { label: 'OpenTelemetry Go', count: gh.otel, org: 'OpenTelemetry' },
      { label: 'KitOps (CNCF)', count: gh.kitops, org: 'KitOps' },
    ],
  },
  {
    id: 'otel', name: 'OpenTelemetry & observability', group: 'Systems',
    learned: [
      'GenAI semantic conventions for tracing OpenAI and Anthropic calls.',
      'Writing architecture decision records (ADRs) and getting them accepted upstream.',
      'Adding instrumentation for a new framework (gofiber/fiber v2).',
    ],
    usedIn: [],
    oss: [{ label: 'OpenTelemetry Go', count: gh.otel, org: 'OpenTelemetry' }],
  },
  {
    id: 'docker', name: 'Docker & deployment', group: 'Systems',
    learned: [
      'A hardened Alpine + Nginx container on Cloud Run with strict security headers.',
      'Shipping every project to Vercel or GitHub Pages with a live URL.',
    ],
    usedIn: ['andhaar', 'creatorai'],
  },

  // Testing & workflow
  {
    id: 'testing', name: 'Testing', group: 'Testing',
    learned: [
      'Vitest unit tests for a scoring engine and a natural-language query parser.',
      'Designing pure modules so the same engine runs in the browser and in Node tests.',
      'Go tests that pin down a streaming span lifecycle in OpenTelemetry.',
    ],
    usedIn: ['techify', 'andhaar'],
    oss: [{ label: 'Test work in OpenTelemetry Go', org: 'OpenTelemetry' }],
  },
  {
    id: 'oss', name: 'Git & open-source workflow', group: 'Testing',
    learned: [
      'Conventional commits, small reviewable PRs and responding to maintainer review.',
      'Reproducing bugs in large unfamiliar codebases before proposing a fix.',
      'Internationalization work so features reach non-English users.',
    ],
    usedIn: [],
    oss: [
      { label: 'All merged PRs', count: gh.merged, org: 'All' },
      { label: 'Sugar Labs', count: gh.sugar, org: 'Sugar Labs' },
    ],
  },
];

// Learning path. Dates from GitHub (account, repos, first merged PR per project).
export const timeline = [
  { date: 'May 2025', title: 'Joined GitHub', body: 'Started putting my code in public.' },
  { date: 'Nov 2025', title: 'First portfolio', body: 'Built and shipped my first personal site.' },
  { date: 'Jan 2026', title: 'Central India Hackathon finalist', body: 'Led my team to the finals of a national 24-hour hackathon at SCET Nagpur.' },
  { date: 'Apr 2026', title: 'First merged upstream PR', body: 'A multiple-inheritance bug fix in sktime’s skbase, my first contribution to someone else’s project.' },
  { date: 'Mar — Jun 2026', title: 'Stanford Code in Place', body: 'Python fundamentals and problem solving in Stanford’s global course.' },
  { date: 'May — Jun 2026', title: 'GSSoC · more Python open source', body: 'Selected for GirlScript Summer of Code, and merged fixes into arnio (a C++-accelerated data toolkit) and ML-CaPsule.' },
  { date: 'Jul 2026', title: 'Upchaar · first OpenTelemetry merge', body: 'Learned Supabase auth, realtime and Gemini on a clinic platform. Same month, my first PR landed in OpenTelemetry Go.' },
  { date: 'Aug 2026', title: 'Go deep-dive · two hackathons', body: 'A run of OpenTelemetry toolchain fixes and a new gofiber instrumentation. Built CodeOrbit and TrafficGuard AI.' },
  { date: 'Sep 2026', title: 'LFX mentee · Techify · CreatorAI', body: 'Selected for LFX Mentorship at OpenTelemetry. Built Techify (190+ tests, Claude search) and multimodal RAG with pgvector, FFmpeg and OpenCV.' },
  { date: 'Oct 2026', title: 'Sugar Labs', body: 'Started fixing audio export and i18n in Music Blocks, used by students worldwide.' },
  { date: 'Nov 2026', title: 'KitOps (CNCF) · Andhaar', body: 'Cache and download fixes in a CNCF project, and a solo, fully client-side privacy tool.' },
];

// Shown as a marquee on the skills page. Edit freely: these come from repos I've recently forked.
export const exploring = ['Kubernetes internals', 'CNCF tooling', 'Distributed tracing', 'Chaos engineering', 'Platform engineering', 'Rust'];

// Testimonials: the section stays hidden until this list has entries.
// Only add real quotes you have permission to use, e.g. from a mentor or maintainer:
// { quote: '...', name: 'Full Name', role: 'Maintainer, OpenTelemetry Go', url: 'https://github.com/...' },
export const testimonials = [];
