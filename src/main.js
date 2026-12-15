import { Draggable } from 'gsap/Draggable';
import { InertiaPlugin } from 'gsap/InertiaPlugin';
import {
  initShell, gsap, ScrollTrigger, sfx, $, $$, esc, pad, reduceMotion, finePointer,
  splitChars, magnetic, reveals, navigate, scrollToTarget, getLenis,
} from './shell.js';
import {
  profile, stack, stats, projects, openSource, alsoContributed, experience, process,
  education, recognition, gh, testimonials, now,
} from './data.js';

gsap.registerPlugin(Draggable, InertiaPlugin);

/* ───────────────────────── Render ───────────────────────── */

function render() {
  $('[data-status]').textContent = profile.status;
  $('[data-intro]').textContent = profile.intro;
  $('[data-project-count]').textContent = pad(projects.length);
  $$('[data-gh-merged]').forEach((el) => (el.textContent = gh.merged));
  $('[data-now-updated]').textContent = `Updated ${now.updated}`;
  $('#now-list').innerHTML = now.items.map((t, i) => `<li><span>${pad(i + 1)}</span>${esc(t)}</li>`).join('');
  if (testimonials.length) {
    $('#testimonials').hidden = false;
    $('#quote-list').innerHTML = testimonials
      .map((t) => `
        <figure class="quote" data-reveal>
          <blockquote class="quote__text">“${esc(t.quote)}”</blockquote>
          <figcaption class="quote__by mono">${t.url ? `<a href="${esc(t.url)}" target="_blank" rel="noopener">${esc(t.name)}</a>` : esc(t.name)} · ${esc(t.role)}</figcaption>
        </figure>`)
      .join('');
  }
  $('[data-year]').textContent = new Date().getFullYear();

  $('#stack-list').innerHTML = stack
    .map(
      (s, i) => `
      <div class="stack__row">
        <span class="stack__num">${pad(i + 1)}</span>
        <div>
          <h3 class="stack__name display">${esc(s.name)}</h3>
          <p class="stack__desc">${esc(s.desc)}</p>
        </div>
        <div class="chips">${s.tools.map((t) => `<span class="chip">${esc(t)}</span>`).join('')}</div>
      </div>`
    )
    .join('');

  $('#stats-list').innerHTML = stats
    .map(
      (s) => `
      <div class="stat">
        <span class="stat__label">${esc(s.label)}</span>
        <span class="stat__from">0 →</span>
        <span class="stat__box"><span class="stat__num" data-value="${s.value}">${s.value}</span></span>
      </div>`
    )
    .join('');

  $('#work-track').innerHTML =
    projects
      .map(
        (p, i) => `
      <article class="card card--${p.color}" data-href="/work/${p.slug}/" data-cursor="View">
        <div class="card__meta mono"><span>${pad(i + 1)} — ${esc(p.year)}</span><span>${esc(p.tag)}</span></div>
        <div class="card__media"><img src="${esc(p.image)}" alt="Screenshot of ${esc(p.title)}" loading="lazy" width="1440" height="900" />${
          p.preview ? `<video class="card__preview" muted loop playsinline preload="none" data-src="${esc(p.preview)}" aria-hidden="true"></video>` : ''
        }</div>
        <h3 class="card__title"><a href="/work/${p.slug}/">${esc(p.title)}</a></h3>
        <p class="card__desc">${esc(p.desc)}</p>
        <div class="card__foot">
          <div class="card__tags mono">${p.stack.slice(0, 4).map((t) => `<span>${esc(t)}</span>`).join('')}</div>
          <div class="card__links mono">
            <a href="/work/${p.slug}/">Case study →</a>
            ${p.live ? `<a href="${esc(p.live)}" target="_blank" rel="noopener">Live ↗</a>` : ''}
          </div>
        </div>
      </article>`
      )
      .join('') +
    `<a class="card card--more" href="https://github.com/vedant21-oss?tab=repositories" target="_blank" rel="noopener">
        <span class="mono muted">${gh.publicRepos} public repos</span>
        <span class="card__title display">More on<br/>GitHub ↗</span>
     </a>`;

  $('#oss-list').innerHTML = openSource
    .map(
      (o) => `
      <div class="oss__row">
        <div>
          <h3 class="oss__org display">${esc(o.org)}</h3>
          <p class="oss__repo mono">${esc(o.repo)} · since ${esc(o.since)}</p>
        </div>
        <div class="oss__right">
          <div class="oss__count"><b>${o.merged}</b><span class="mono">merged PR${o.merged === 1 ? '' : 's'}</span></div>
          <ul class="oss__list">${o.highlights.map((h) => `<li>${esc(h)}</li>`).join('')}</ul>
          <a class="oss__link mono" href="${esc(o.url)}" target="_blank" rel="noopener">See the PRs ↗</a>
        </div>
      </div>`
    )
    .join('');
  $('#oss-also').innerHTML = alsoContributed.map((n) => `<span class="chip">${esc(n)}</span>`).join('');

  $('#exp-list').innerHTML = experience
    .map(
      (e) => `
      <div class="exp${e.todo ? ' exp--todo' : ''}">
        <p class="exp__when mono">${esc(e.when)}</p>
        <div>
          <h3 class="exp__title display">${esc(e.title)}</h3>
          <p class="exp__role mono">${esc(e.role)}</p>
        </div>
        <p class="exp__body">${esc(e.body)}</p>
      </div>`
    )
    .join('');

  $('#edu-list').innerHTML = education
    .map((e) => `
      <article class="edu-card${e.current ? ' edu-card--main' : ''}">
        <span class="edu-card__big display" aria-hidden="true">${esc(e.big)}</span>
        <div class="edu-card__body">
          <p class="edu-card__when mono">${esc(e.when)}${e.current ? ' · Current' : ''}</p>
          <h3 class="edu-card__title display">${esc(e.title)}</h3>
          <p class="edu-card__place">${esc(e.place)}</p>
        </div>
      </article>`)
    .join('');

  $('#awards-list').innerHTML = recognition.awards
    .map((a, i) => `
      <li class="award">
        <span class="award__num display">${pad(i + 1)}</span>
        <span class="award__text">
          <b>${esc(a.title)}</b>
          <span class="mono">${esc([a.issuer, a.date].filter(Boolean).join(' · '))}</span>
          ${a.body ? `<span class="award__body">${esc(a.body)}</span>` : ''}
          ${a.photos?.length ? `<span class="award__photos">${a.photos.map((ph, j) => `
            <button type="button" class="award__photo" data-award="${i}" data-photo="${j}" data-cursor="View" aria-label="Open photo: ${esc(ph.alt)}">
              <img src="${esc(ph.src)}" alt="${esc(ph.alt)}" loading="lazy" />
            </button>`).join('')}</span>` : ''}
        </span>
        <span class="award__star" aria-hidden="true">✦</span>
      </li>`)
    .join('');

  // round seals with text running around the edge, like the hero's DEV badge
  $('#certs-list').innerHTML = recognition.certifications
    .map((c, i) => `
      <div class="seal">
        <div class="seal__disc">
          <svg class="seal__ring" viewBox="0 0 100 100" aria-hidden="true">
            <defs><path id="seal-ring-${i}" d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0" /></defs>
            <text><textPath href="#seal-ring-${i}" textLength="236">CERTIFIED ✦ VEDANT MALODE ✦ ${new Date().getFullYear()} ✦ </textPath></text>
          </svg>
          <span class="seal__mark display">${esc(c.mark)}</span>
        </div>
        <p class="seal__name">${esc(c.name)}</p>
      </div>`)
    .join('');

  // two copies so the marquee loops seamlessly
  const pills = recognition.communities.map((c) => `<span class="pill-marquee__item">${esc(c)}</span>`).join('');
  $('#community-list').innerHTML = pills + pills;

  $('#process-list').insertAdjacentHTML(
    'beforeend',
    process
      .map(
        (p, i) => `
      <div class="step">
        <div class="step__circle">${pad(i + 1)}</div>
        <h3 class="step__title display">${esc(p.title)}</h3>
        <p class="step__body">${esc(p.body)}</p>
      </div>`
      )
      .join('')
  );

  $('#socials').innerHTML = profile.socials
    .map((s) => `<li><a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.label)} <span aria-hidden="true">↗</span></a></li>`)
    .join('');

  $$('[data-email-link]').forEach((a) => (a.href = `mailto:${profile.email}`));
  $$('[data-email-text]').forEach((a) => (a.textContent = profile.email));
}

/* ───────────────────────── Helpers ───────────────────────── */

function copyEmail() {
  const btn = $('[data-copy]');
  btn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      btn.textContent = 'Copied ✓';
    } catch {
      btn.textContent = 'Press ⌘C';
    }
    btn.classList.add('is-done');
    setTimeout(() => { btn.textContent = 'Copy'; btn.classList.remove('is-done'); }, 1800);
  });
}

/* ───────────────────────── Motion ───────────────────────── */

// Highlight the nav link of the section in view (the shell renders the nav).
function navActive() {
  $$('[data-nav]').forEach((link) => {
    const section = $(`#${link.dataset.nav}`);
    if (!section) return;
    // pinned sections are wrapped in a pin-spacer that holds the real scroll length
    const parent = section.parentElement;
    ScrollTrigger.create({
      trigger: parent.classList.contains('pin-spacer') ? parent : section,
      start: 'top 50%',
      end: 'bottom 50%',
      onToggle: (self) => link.classList.toggle('is-active', self.isActive),
    });
  });
}

// The whole project card is clickable; links inside it keep working on their own.
function cardLinks() {
  $$('.card[data-href]').forEach((card) =>
    card.addEventListener('click', (e) => {
      if (e.target.closest('a')) return;
      navigate(card.dataset.href);
    })
  );
}

// Hovering a project card plays a short muted loop of the live site over its screenshot.
// Mouse-only: phones keep the still image and save the data.
function cardPreviews() {
  if (!finePointer || reduceMotion) return;
  $$('.card[data-href]').forEach((card) => {
    const video = $('.card__preview', card);
    if (!video) return;
    card.addEventListener('mouseenter', () => {
      if (!video.src) video.src = video.dataset.src;
      video.currentTime = 0;
      video.play().then(() => card.classList.add('is-previewing')).catch(() => {});
    });
    card.addEventListener('mouseleave', () => {
      card.classList.remove('is-previewing');
      video.pause();
    });
  });
}

// The 50s intro reel in About: loads only when it gets close, plays muted while on screen,
// pauses when scrolled away. Click the video to pause/play, the pill to toggle sound.
function introReel() {
  const video = $('.reel__video');
  const btn = $('.reel__sound');
  if (!video) return;
  let wanted = !reduceMotion; // reduced motion: stay on the poster until clicked
  const load = () => { if (!video.src) video.src = video.dataset.src; };
  const setSound = (on) => {
    video.muted = !on;
    btn.setAttribute('aria-pressed', String(on));
    btn.textContent = on ? 'Sound off ✕' : 'Sound on ♪';
  };
  new IntersectionObserver(([e]) => {
    if (e.isIntersecting) load();
  }, { rootMargin: '400px 0px' }).observe(video);
  new IntersectionObserver(([e]) => {
    if (e.isIntersecting && wanted) video.play().catch(() => {});
    else if (!e.isIntersecting) { video.pause(); if (!video.muted) setSound(false); }
  }, { threshold: 0.45 }).observe(video);
  video.addEventListener('click', () => {
    load();
    if (video.paused) { wanted = true; video.play().catch(() => {}); }
    else { wanted = false; video.pause(); }
  });
  btn.addEventListener('click', () => {
    load();
    setSound(video.muted);
    if (video.paused) { wanted = true; video.play().catch(() => {}); }
  });
}

// Hero photo: 3D tilt with depth, a colour spotlight that wanders (or follows the cursor),
// and stickers you can drag and throw.
function heroPhoto() {
  const fig = $('[data-photo]');
  const tilt = $('.photo__tilt', fig);
  const person = $('.photo__person', fig);
  const words = $('.photo__words', fig);
  const color = $('.photo__img--color', fig);
  const fine = matchMedia('(pointer: fine)').matches;

  // spotlight eases toward either the wander path or the cursor
  const spot = { x: 0.5, y: 0.3, r: 0 };
  const wander = { x: 0.5, y: 0.3 };
  const mouse = { x: 0.5, y: 0.3 };
  let hovering = false;
  gsap.timeline({ repeat: -1, defaults: { duration: 2.6, ease: 'sine.inOut' } })
    .to(wander, { x: 0.64, y: 0.22 })
    .to(wander, { x: 0.38, y: 0.4 })
    .to(wander, { x: 0.6, y: 0.62 })
    .to(wander, { x: 0.44, y: 0.26 })
    .to(wander, { x: 0.5, y: 0.3 });
  const idleR = fine ? 110 : 120;
  gsap.to(spot, { r: idleR, duration: 1.4, ease: 'expo.out', delay: 1.8 });

  let visible = true;
  ScrollTrigger.create({ trigger: '.hero', start: 'top bottom', end: 'bottom top', onToggle: (self) => (visible = self.isActive) });
  gsap.ticker.add(() => {
    if (!visible) return;
    const t = hovering ? mouse : wander;
    spot.x += (t.x - spot.x) * 0.14;
    spot.y += (t.y - spot.y) * 0.14;
    color.style.setProperty('--mx', (spot.x * 100).toFixed(2) + '%');
    color.style.setProperty('--my', (spot.y * 100).toFixed(2) + '%');
    color.style.setProperty('--r', spot.r.toFixed(1) + 'px');
  });

  if (fine) {
    const rx = gsap.quickTo(tilt, 'rotationX', { duration: 0.8, ease: 'power3' });
    const ry = gsap.quickTo(tilt, 'rotationY', { duration: 0.8, ease: 'power3' });
    const px = gsap.quickTo(person, 'x', { duration: 0.8, ease: 'power3' });
    const py = gsap.quickTo(person, 'y', { duration: 0.8, ease: 'power3' });
    const wx = gsap.quickTo(words, 'x', { duration: 1, ease: 'power3' });

    fig.addEventListener('pointerenter', () => {
      hovering = true;
      gsap.to(spot, { r: 170, duration: 0.8, ease: 'expo.out', overwrite: 'auto' });
    });
    fig.addEventListener('pointermove', (e) => {
      const r = fig.getBoundingClientRect();
      const nx = (e.clientX - r.left) / r.width;
      const ny = (e.clientY - r.top) / r.height;
      mouse.x = nx;
      mouse.y = ny;
      ry((nx - 0.5) * 16);
      rx((0.5 - ny) * 12);
      px((nx - 0.5) * 22);
      py((ny - 0.5) * 12);
      wx((0.5 - nx) * 18);
    });
    fig.addEventListener('pointerleave', () => {
      hovering = false;
      gsap.to(spot, { r: idleR, duration: 1, ease: 'expo.out', overwrite: 'auto' });
      rx(0); ry(0); px(0); py(0); wx(0);
    });
  }

  // draggable, throwable stickers
  const stickers = $$('[data-sticker]', fig);
  let z = 5;
  Draggable.create(stickers, {
    type: 'x,y',
    bounds: '.hero',
    inertia: true,
    edgeResistance: 0.75,
    onPress() {
      this.target.style.zIndex = ++z;
      fig.style.zIndex = 5; // thrown stickers should land on top of the hero text
      gsap.to(this.target, { scale: 1.12, duration: 0.3, ease: 'back.out(3)' });
    },
    onRelease() {
      gsap.to(this.target, { scale: 1, duration: 0.5, ease: 'elastic.out(1, 0.4)' });
    },
    onDrag() {
      gsap.to(this.target, { rotation: gsap.utils.clamp(-25, 25, this.deltaX * 1.5), duration: 0.4, overwrite: 'auto' });
    },
    onThrowComplete() {
      gsap.to(this.target, { rotation: 0, duration: 0.8, ease: 'elastic.out(1, 0.5)' });
    },
  });
}

function heroIntro() {
  const chars = $$('.hero__name .split').flatMap(splitChars);
  const tl = gsap.timeline({ paused: true, defaults: { ease: 'expo.out', duration: 1.3 } });
  tl.from(chars, { yPercent: 115, stagger: 0.045 }, 0.15)
    .from('.photo__card', { clipPath: 'inset(100% 0% 0% 0% round 10px)', duration: 1.4, ease: 'expo.inOut' }, 0)
    .from('.photo__person', { yPercent: 45, opacity: 0, duration: 1.5 }, 0.55)
    .from('.hero__badge', { scale: 0, rotate: -120, duration: 1.1, ease: 'back.out(1.7)' }, 0.75)
    .from('.photo__caption', { y: 20, opacity: 0, duration: 0.8 }, 1.1)
    .from('[data-sticker]', { scale: 0, rotation: -50, stagger: 0.12, duration: 1, ease: 'back.out(2.2)' }, 1.3)
    .from('.photo__hint', { opacity: 0, duration: 0.8 }, 1.9)
    .from(['.nav > *', '.hero__meta > *', '.hero__role', '.hero__ctas > *'], { y: 18, opacity: 0, stagger: 0.05, duration: 0.9 }, 0.55);

  // gentle parallax as the hero leaves
  const st = { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true };
  gsap.to('.hero__name', { yPercent: -18, ease: 'none', scrollTrigger: st });
  gsap.to('.hero__photo', { yPercent: 14, ease: 'none', scrollTrigger: st });
  gsap.to('.photo__person', { yPercent: -7, ease: 'none', scrollTrigger: st });
  gsap.to('.hero__badge', { rotate: 200, ease: 'none', scrollTrigger: st });
  return tl;
}

function statement() {
  $$('.statement__line').forEach((line) => {
    gsap.timeline({ scrollTrigger: { trigger: line, start: 'top 85%' } })
      .from($('.statement__lead', line), { yPercent: 110, duration: 1, ease: 'expo.out' })
      .from($('.hl', line), { clipPath: 'inset(0% 100% 0% 0%)', duration: 1, ease: 'expo.inOut' }, 0.2);
  });
}

function stackRows() {
  $$('.stack__row').forEach((row) => {
    ScrollTrigger.create({ trigger: row, start: 'top 58%', end: 'bottom 58%', toggleClass: { targets: row, className: 'is-active' } });
    gsap.from(row.children, {
      y: 30, opacity: 0, stagger: 0.08, duration: 0.9, ease: 'expo.out',
      scrollTrigger: { trigger: row, start: 'top 92%' },
    });
  });
}

function statRows() {
  gsap.from('.amp', { scale: 0, rotate: -180, duration: 1.2, ease: 'back.out(1.6)', scrollTrigger: { trigger: '.stats', start: 'top 75%' } });

  $$('.stat').forEach((stat) => {
    const num = $('.stat__num', stat);
    const target = +num.dataset.value;
    const counter = { v: 0 };
    num.textContent = '0';
    gsap.timeline({ scrollTrigger: { trigger: stat, start: 'top 85%' } })
      .from($('.stat__label', stat), { x: -30, opacity: 0, duration: 0.8, ease: 'expo.out' })
      .from($('.stat__box', stat), { xPercent: 120, duration: 1.1, ease: 'expo.out' }, 0)      .from($('.stat__from', stat), { opacity: 0, x: 40, duration: 0.8, ease: 'expo.out' }, 0.2)
      .to(counter, { v: target, duration: 1.6, ease: 'power3.out', onUpdate: () => (num.textContent = Math.round(counter.v)) }, 0.15);
  });
}

function workScroll() {
  const mm = gsap.matchMedia();

  mm.add('(min-width: 901px)', () => {
    const track = $('.work__track');
    const distance = () => track.scrollWidth - document.documentElement.clientWidth;

    const tween = gsap.to(track, {
      x: () => -distance(),
      ease: 'none',
      scrollTrigger: {
        trigger: '.work', start: 'top top', end: () => `+=${distance()}`,
        pin: true, scrub: 0.8, invalidateOnRefresh: true, anticipatePin: 1,
      },
    });

    gsap.to('.work__progress span', {
      scaleX: 1, ease: 'none',
      scrollTrigger: { trigger: '.work', start: 'top top', end: () => `+=${distance()}`, scrub: true, invalidateOnRefresh: true },
    });

    $$('.card', track).forEach((card) => {
      gsap.from(card, {
        rotate: 5, yPercent: 12, transformOrigin: 'left bottom', ease: 'none',
        scrollTrigger: { trigger: card, containerAnimation: tween, start: 'left 105%', end: 'left 55%', scrub: true },
      });
      // paper-flick sound as each card slides past the middle
      ScrollTrigger.create({ trigger: card, containerAnimation: tween, start: 'left 60%', onEnter: () => sfx.card(), onLeaveBack: () => sfx.card() });
    });

    // tilt cards a touch with scroll velocity
    const skewTo = gsap.quickTo('.card', 'skewX', { duration: 0.5, ease: 'power3' });
    ScrollTrigger.create({
      trigger: '.work', start: 'top top', end: () => `+=${distance()}`,
      onUpdate: (self) => skewTo(gsap.utils.clamp(-6, 6, self.getVelocity() / -400)),
      onLeave: () => skewTo(0), onLeaveBack: () => skewTo(0),
    });
  });

  mm.add('(max-width: 900px)', () => {
    $$('.card').forEach((card) => {
      gsap.from(card, { y: 60, opacity: 0, duration: 1, ease: 'expo.out', scrollTrigger: { trigger: card, start: 'top 90%' } });
      ScrollTrigger.create({ trigger: card, start: 'top 75%', onEnter: () => sfx.card() });
    });
  });
}

// Full-screen viewer for award photos: arrows/keys to move, Esc or backdrop to close.
function photoViewer() {
  const box = document.createElement('div');
  box.className = 'viewer';
  box.setAttribute('role', 'dialog');
  box.setAttribute('aria-modal', 'true');
  box.setAttribute('aria-label', 'Award photo');
  box.innerHTML = `
    <button type="button" class="viewer__close mono" aria-label="Close">Close ✕</button>
    <button type="button" class="viewer__nav viewer__nav--prev" aria-label="Previous photo">←</button>
    <figure class="viewer__fig"><img class="viewer__img" alt="" /><figcaption class="viewer__cap mono"></figcaption></figure>
    <button type="button" class="viewer__nav viewer__nav--next" aria-label="Next photo">→</button>`;
  document.body.appendChild(box);
  const img = $('.viewer__img', box);
  const cap = $('.viewer__cap', box);
  let list = [];
  let idx = 0;
  let title = '';
  let opener = null;

  const show = (n, dir = 0) => {
    idx = (n + list.length) % list.length;
    img.src = list[idx].src;
    img.alt = list[idx].alt;
    cap.textContent = `${title} · ${idx + 1} / ${list.length}`;
    if (!reduceMotion && dir) gsap.fromTo(img, { x: dir * 60, opacity: 0 }, { x: 0, opacity: 1, duration: 0.5, ease: 'expo.out' });
    $$('.viewer__nav', box).forEach((b) => (b.hidden = list.length < 2));
  };
  const open = (awardIdx, photoIdx, from) => {
    const a = recognition.awards[awardIdx];
    list = a.photos;
    title = a.title;
    opener = from;
    show(photoIdx);
    box.classList.add('is-open');
    getLenis()?.stop();
    if (!reduceMotion) {
      gsap.fromTo(box, { opacity: 0 }, { opacity: 1, duration: 0.35 });
      gsap.fromTo('.viewer__fig', { scale: 0.85, y: 30 }, { scale: 1, y: 0, duration: 0.7, ease: 'expo.out' });
    }
    $('.viewer__close', box).focus();
  };
  const close = () => {
    if (!box.classList.contains('is-open')) return;
    const done = () => { box.classList.remove('is-open'); getLenis()?.start(); opener?.focus(); };
    if (reduceMotion) done();
    else gsap.to(box, { opacity: 0, duration: 0.25, onComplete: done });
  };

  $$('.award__photo').forEach((btn) =>
    btn.addEventListener('click', () => open(+btn.dataset.award, +btn.dataset.photo, btn))
  );
  $('.viewer__close', box).addEventListener('click', close);
  $('.viewer__nav--prev', box).addEventListener('click', () => show(idx - 1, -1));
  $('.viewer__nav--next', box).addEventListener('click', () => show(idx + 1, 1));
  box.addEventListener('click', (e) => { if (e.target === box) close(); });
  addEventListener('keydown', (e) => {
    if (!box.classList.contains('is-open')) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowRight' && list.length > 1) show(idx + 1, 1);
    if (e.key === 'ArrowLeft' && list.length > 1) show(idx - 1, -1);
  });
}

function recognitionMotion() {
  // education cards rise in with a slight tilt that settles
  gsap.from('.edu-card', {
    y: 90, rotation: (i) => (i - 1) * 4, opacity: 0, stagger: 0.12, duration: 1.2, ease: 'expo.out',
    scrollTrigger: { trigger: '.edu-cards', start: 'top 85%' },
  });
  // the big outlined labels drift sideways as you scroll past
  $$('.edu-card__big').forEach((big, i) =>
    gsap.fromTo(big, { xPercent: i % 2 ? 12 : -12 }, {
      xPercent: i % 2 ? -12 : 12, ease: 'none',
      scrollTrigger: { trigger: '.edu-cards', start: 'top bottom', end: 'bottom top', scrub: true },
    })
  );
  gsap.from('.award', {
    x: -50, opacity: 0, stagger: 0.1, duration: 1, ease: 'expo.out',
    scrollTrigger: { trigger: '.awards', start: 'top 85%' },
  });
  gsap.from('.seal__disc', {
    scale: 0, rotation: -120, stagger: 0.12, duration: 1.1, ease: 'back.out(1.8)',
    scrollTrigger: { trigger: '.seals', start: 'top 85%' },
  });
  gsap.from('.seal__name', {
    y: 16, opacity: 0, stagger: 0.12, duration: 0.8, ease: 'expo.out', delay: 0.3,
    scrollTrigger: { trigger: '.seals', start: 'top 85%' },
  });
}

function ossRows() {
  $$('.oss__row, .exp').forEach((row) =>
    gsap.from(row.children, {
      y: 40, opacity: 0, stagger: 0.1, duration: 1, ease: 'expo.out',
      scrollTrigger: { trigger: row, start: 'top 88%' },
    })
  );
}

function processSteps() {
  const steps = $$('.step');
  const fill = $('.process__fill');
  const mm = gsap.matchMedia();

  mm.add('(min-width: 901px)', () => {
    ScrollTrigger.create({
      trigger: '.process__steps', start: 'top 75%', end: 'bottom 40%', scrub: true,
      onUpdate: (self) => {
        gsap.set(fill, { scaleX: self.progress });
        steps.forEach((s, i) => s.classList.toggle('is-on', self.progress >= i / (steps.length - 1) - 0.001));
      },
    });
  });
  mm.add('(max-width: 900px)', () => {
    steps.forEach((s) => ScrollTrigger.create({ trigger: s, start: 'top 70%', toggleClass: { targets: s, className: 'is-on' } }));
  });

  gsap.from(steps, { y: 40, opacity: 0, stagger: 0.12, duration: 1, ease: 'expo.out', scrollTrigger: { trigger: '.process__steps', start: 'top 85%' } });
}

function contact() {
  const cta = $('.contact__cta');
  const chars = splitChars($('.split', cta));
  gsap.timeline({ scrollTrigger: { trigger: cta, start: 'top 85%' } })
    .from(chars, { yPercent: 115, stagger: 0.04, duration: 1.1, ease: 'expo.out' })
    .from('.contact__arrow-wrap', { xPercent: -80, opacity: 0, duration: 1, ease: 'expo.out' }, 0.3);
  magnetic(cta, 0.12);

  gsap.from('.contact__grid > *', {
    y: 30, opacity: 0, stagger: 0.1, duration: 1, ease: 'expo.out',
    scrollTrigger: { trigger: '.contact__grid', start: 'top 90%' },
  });
}

// Contact form: validates, then opens the visitor's email app with everything filled in.
function contactForm() {
  const form = $('[data-contact-form]');
  const note = $('[data-form-note]', form);
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const name = String(data.get('name') || '').trim();
    const email = String(data.get('email') || '').trim();
    const message = String(data.get('message') || '').trim();
    const checks = [['name', name.length > 1], ['email', /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)], ['message', message.length > 5]];
    checks.forEach(([field, ok]) => form.elements[field].closest('.cform__field').classList.toggle('is-invalid', !ok));
    const bad = checks.find(([, ok]) => !ok);
    if (bad) {
      note.textContent = bad[0] === 'email' ? 'That email looks off. Mind checking it?' : `Please add your ${bad[0]}.`;
      note.classList.add('is-error');
      form.elements[bad[0]].focus();
      return;
    }
    note.classList.remove('is-error');
    const subject = `${data.get('topic')}: message from ${name}`;
    const body = `${message}\n\n— ${name}\n${email}`;
    location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    note.textContent = 'Opening your email app… if nothing happens, copy the address above.';
  });
}

/* ───────────────────────── Boot ───────────────────────── */

render();
copyEmail();
contactForm();
cardLinks();
cardPreviews();
introReel();
photoViewer();
const ready = initShell({ page: 'home' });

// The hero animates right away. Everything below the fold is wired up once the
// browser is idle, which keeps the first load fast on slower phones.
const whenIdle = (fn) => ('requestIdleCallback' in window ? requestIdleCallback(fn, { timeout: 1200 }) : setTimeout(fn, 250));

if (!reduceMotion) {
  const intro = heroIntro();
  heroPhoto();
  ready.then(() => intro.play());
  $$('.hero .pill').forEach((p) => magnetic(p, 0.3));
}

whenIdle(() => {
  if (!reduceMotion) {
    reveals();
    statement();
    stackRows();
    statRows();
    workScroll();
    ossRows();
    recognitionMotion();
    processSteps();
    contact();
  } else {
    // still give the stack rows and process steps their highlight states
    stackRows();
    processSteps();
  }
  navActive();

  // page-turn swell as each section scrolls in (created last so pinned spacing is measured)
  $$('main section').forEach((section, i) => {
    if (i === 0) return;
    ScrollTrigger.create({
      trigger: section.parentElement.classList.contains('pin-spacer') ? section.parentElement : section,
      start: 'top 65%',
      onEnter: () => sfx.section(false),
      onLeaveBack: () => sfx.section(true),
    });
  });
  ScrollTrigger.refresh();

  // arriving from another page with /#section: jump there once layout is final
  if (location.hash) {
    const go = () => setTimeout(() => scrollToTarget(location.hash, true), 60);
    if (document.readyState === 'complete') go();
    else addEventListener('load', go);
  }
});
