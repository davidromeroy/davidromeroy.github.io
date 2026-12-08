// Reveal on scroll: one observer, stagger by position inside each section.
document.querySelectorAll('section').forEach((section) => {
  section.querySelectorAll('[data-reveal]').forEach((el, i) => el.style.setProperty('--i', i));
});

const targets = document.querySelectorAll('[data-reveal], .timeline');

if (!('IntersectionObserver' in window)) {
  targets.forEach((el) => el.classList.add('is-in'));
} else {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-in');
      observer.unobserve(entry.target);
    });
  }, { rootMargin: '0px 0px -10% 0px', threshold: 0.15 });

  targets.forEach((el) => observer.observe(el));
}

// Hero video: no autoplay for people who ask for reduced motion; show controls instead.
const heroVideo = document.querySelector('.hero__video video');
if (heroVideo && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  heroVideo.removeAttribute('autoplay');
  heroVideo.pause();
  heroVideo.controls = true;
}

// Statement: light words up in reading order as the paragraph moves up the screen.
// The scroll handler only runs while the paragraph is on screen, once per frame.
const statement = document.querySelector('.statement__text');
if (statement && 'IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const words = statement.querySelectorAll('.w');
  let queued = false;
  const paint = () => {
    queued = false;
    const r = statement.getBoundingClientRect();
    const vh = window.innerHeight;
    const progress = Math.min(1, Math.max(0, (vh * 0.9 - r.top) / (vh * 0.55)));
    const lit = Math.round(progress * words.length);
    words.forEach((w, i) => w.classList.toggle('on', i < lit));
  };
  const onScroll = () => { if (!queued) { queued = true; requestAnimationFrame(paint); } };
  new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting) { window.addEventListener('scroll', onScroll, { passive: true }); paint(); }
    else window.removeEventListener('scroll', onScroll);
  }).observe(statement);
}
