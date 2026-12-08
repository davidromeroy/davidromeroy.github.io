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
