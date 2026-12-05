// ─────────────────────────────────────────────────────────────
//  Writing (/writing/ and /writing/<slug>/).
//  Each post is built from a real merged PR: its description, the
//  maintainer review and the changed files. Edit freely.
// ─────────────────────────────────────────────────────────────

export const posts = [
  {
    slug: 'fiber-opentelemetry',
    title: 'Tracing Fiber apps with OpenTelemetry, without touching app code',
    date: '2026-10-28',
    read: '5 min',
    tags: ['Go', 'OpenTelemetry', 'Observability'],
    pr: { label: 'open-telemetry/opentelemetry-go-compile-instrumentation#1250', url: 'https://github.com/open-telemetry/opentelemetry-go-compile-instrumentation/pull/1250' },
    summary: 'Fiber runs on fasthttp, so there was no net/http server span to build on. Here is where I hooked in, why the status code was the hard part, and what review taught me.',
    sections: [
      {
        h: 'The gap',
        p: [
          "OpenTelemetry's Go compile-time instrumentation (otelc) rewrites your build so libraries emit traces without you changing any code. It already covered net/http, but Fiber, one of the most popular Go web frameworks, got nothing.",
          "The reason is that Fiber doesn't use net/http at all. It runs on fasthttp, so the usual server span that every other instrumentation builds on simply never exists. A Fiber server built with otelc produced no request spans.",
        ],
      },
      {
        h: 'Finding the right place to hook',
        p: [
          "The first instinct is middleware, but instrumentation that depends on middleware misses apps that don't use any. Reading Fiber's router, I found that it calls (*App).next once for every request, whatever the app's setup. Hooking that method in otelc.yaml means every request is covered.",
          'The hook creates the SERVER span itself. Once a route matches, the span is renamed to METHOD /route (for example GET /users/:id), so traces group by route instead of by raw URL.',
        ],
      },
      {
        h: 'The tricky part: the status code',
        p: [
          "When the hook runs, Fiber's error handler hasn't written the response yet. Reading the status from the response would report the wrong code for every failed request.",
          "So the status comes from the error the handler returns instead. That holds as long as the app uses Fiber's default error handler, so a check called usesDefaultErrorHandler covers apps that install a custom handler on the root app.",
        ],
      },
      {
        h: 'What review asked for',
        p: [
          'The maintainer review was specific and made the PR much better. It asked me to use the shared hooktest.NewMockHookContext instead of my own mock, to cover a 500 error route in the integration test and not just the 200 happy path, and to document a real edge case.',
          'That edge case: a sub-app mounted with app.Mount can set its own error handler, and Fiber dispatches to it by path prefix, but (*App).next only ever sees the root app. Rather than guess, I documented it and pinned the behaviour with a test, TestMountedSubAppErrorHandlerIsNotObservable, so any future change to it is deliberate.',
        ],
      },
      {
        h: 'What I took away',
        p: [
          'Instrumentation lives or dies on where you hook. One well-chosen method beats a pile of special cases.',
          "Testing at three levels paid off: unit tests for the hook, a small Fiber test app, and an integration test that checks real spans for both success and error routes. The PR also added the registry contract and docs, because instrumentation that nobody can find doesn't help anyone. All told: about 1,070 lines across 16 files, and every changed line covered by tests.",
        ],
      },
    ],
  },
  {
    slug: 'save-as-wav',
    title: "Why “Save as WAV” never saved a WAV",
    date: '2026-11-07',
    read: '4 min',
    tags: ['JavaScript', 'Web Audio', 'Sugar Labs'],
    pr: { label: 'sugarlabs/musicblocks#10122', url: 'https://github.com/sugarlabs/musicblocks/pull/10122' },
    summary: 'In Music Blocks, the WAV export produced WebM in Chrome and Ogg in Firefox, each with the wrong file extension. The fix was to stop asking the browser for something it cannot do.',
    sections: [
      {
        h: 'The bug',
        p: [
          'Music Blocks is a visual programming tool for making music, used by students around the world. Its “Save as WAV” option had never produced a WAV file.',
          "In Chrome the recording came out as WebM and was saved with an .ogg extension. In Firefox it was Ogg saved as .wav. The code passed { type: 'audio/wav' } to MediaRecorder, but that isn't a MediaRecorder option at all, so browsers ignored it and recorded in their own format.",
        ],
      },
      {
        h: 'Browsers cannot record WAV',
        p: [
          "That was the real finding: MediaRecorder can't produce WAV in any browser. So the fix couldn't be a better option string. It had to record in whatever the browser supports and convert afterwards.",
        ],
      },
      {
        h: 'The fix',
        p: [
          "The recorder is now created with no options, so each browser records in its native format. When recording stops, the audio is decoded with the Tone.js context's decodeAudioData and written out by a new audioBufferToWav function as 16-bit PCM: a standard 44-byte header, samples clamped to the -1 to 1 range, and channels interleaved.",
          "If decoding ever fails, the original recording is saved with its real extension (.webm or .ogg) instead of a wrong one, and the object URL is revoked after download or cancel. No new dependency was needed.",
        ],
      },
      {
        h: 'Proving it',
        p: [
          'I added tests for the WAV header fields, sample conversion and clamping, stereo interleaving, the .wav save path, both fallbacks, and URL cleanup. Nine of those tests fail on the old code and pass with the fix. Old tests that had encoded the broken behaviour were updated.',
          'A follow-up PR gave microphone recording its own recorder, because sharing one recorder meant recording from the mic could break WAV export.',
        ],
      },
      {
        h: 'What I took away',
        p: [
          "Read the spec before trusting an option name. The bug survived because the code looked reasonable, and nothing checked what the browser actually produced. Writing the test for the file header first made the real problem obvious.",
        ],
      },
    ],
  },
  {
    slug: 'kitops-cache-race',
    title: 'The cache cleanup that deleted files other processes were using',
    date: '2026-11-17',
    read: '3 min',
    tags: ['Go', 'CNCF', 'Concurrency'],
    pr: { label: 'kitops-ml/kitops#1317', url: 'https://github.com/kitops-ml/kitops/pull/1317' },
    summary: 'Two kit pack commands running at once made the slower one fail. The cleanup step was wiping a shared cache directory. Here is the small, honest fix.',
    sections: [
      {
        h: 'The symptom',
        p: [
          'KitOps is a CNCF tool that packages AI models, datasets and code into OCI artifacts. Running two pack commands at the same time made the slower one fail with “failed to stat temporary file”.',
        ],
      },
      {
        h: 'The cause',
        p: [
          'After every successful pack or import, a function called CleanCacheDir removes everything in its cache subdirectory. That keeps disk usage down, but every kit process using the same KITOPS_HOME shares that directory. One process finishing would delete temp files the other was still in the middle of using.',
        ],
      },
      {
        h: 'The fix',
        p: [
          'I kept the cleanup, which exists for a good reason, but made it skip anything modified in the last 24 hours. For folders it looks at the newest modification time of anything inside, so a long download into a subfolder still counts as in use.',
          'A full locking scheme would be more precise, but it would have touched every command. An age-based rule fixes the real failure with a small, easy-to-review change.',
        ],
      },
      {
        h: 'Proving it',
        p: [
          'A new cache_test.go fails on main (the recent file and the active folder get removed) and passes with the fix. The two-pack reproduction from the issue now succeeds for both commands, and go test and go vet pass.',
          'I said plainly in the PR that 24 hours was my estimate and offered to change it or try another approach. The maintainer approved it as it was.',
        ],
      },
      {
        h: 'What I took away',
        p: [
          'Anything shared between processes is shared state, even a cache directory. And being upfront about the assumptions in a fix makes review faster, not slower.',
        ],
      },
    ],
  },
];
