// 404 page: the zero spins and tilts toward the cursor.
import { initShell, gsap, $, $$, reduceMotion, finePointer, magnetic } from './shell.js';

const ready = initShell({ page: '404' });

if (!reduceMotion) {
  gsap.set('.nf__code span', { yPercent: 110 });
  ready.then(() => {
    gsap.timeline({ defaults: { ease: 'expo.out' } })
      .to('.nf__code span', { yPercent: 0, stagger: 0.1, duration: 1.2 })
      .from(['.nf__label', '.nf__copy', '.nf__links > *'], { y: 20, opacity: 0, stagger: 0.06, duration: 0.8 }, 0.3);
  });
  gsap.fromTo('.nf__zero', { rotation: -10 }, { rotation: 10, duration: 2.4, repeat: -1, yoyo: true, ease: 'sine.inOut' });
  if (finePointer) {
    const zero = $('.nf__zero');
    const rx = gsap.quickTo(zero, 'x', { duration: 0.8, ease: 'power3' });
    const ry = gsap.quickTo(zero, 'y', { duration: 0.8, ease: 'power3' });
    addEventListener('pointermove', (e) => {
      rx((e.clientX / innerWidth - 0.5) * 60);
      ry((e.clientY / innerHeight - 0.5) * 40);
    });
  }
  $$('.nf__links .pill').forEach((p) => magnetic(p, 0.3));
}
