const animatedItems = document.querySelectorAll('section, .hero-card');

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
        }
      });
    },
    { threshold: 0.15 }
  );

  animatedItems.forEach(item => {
    item.classList.add('fade-init');
    observer.observe(item);
  });
} else {
  animatedItems.forEach(item => item.classList.add('in-view'));
}

const backToTop = document.querySelector('.back-to-top');

const toggleBackToTop = () => {
  if (window.scrollY > window.innerHeight * 0.6) {
    backToTop.classList.add('visible');
  } else {
    backToTop.classList.remove('visible');
  }
};

toggleBackToTop();
window.addEventListener('scroll', toggleBackToTop);

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
if (!prefersReducedMotion.matches) {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', event => {
      const targetId = anchor.getAttribute('href');
      if (targetId.length > 1) {
        event.preventDefault();
        const target = document.querySelector(targetId);
        target?.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });
}
