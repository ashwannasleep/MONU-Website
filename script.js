// MONU website — small progressive enhancements.
// Note: content is fully visible without JS. These only add polish.
document.addEventListener('DOMContentLoaded', function () {
  // Gentle fade-up for cards as they enter view — but only after we've
  // confirmed IntersectionObserver works, so content is never hidden by
  // a failed animation.
  if ('IntersectionObserver' in window) {
    const revealables = document.querySelectorAll('.feature-card, .principle, .shot');
    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });

    revealables.forEach(function (el) {
      el.classList.add('reveal');
      observer.observe(el);
    });

    // Failsafe: if anything is still hidden shortly after load, show it.
    setTimeout(function () {
      revealables.forEach(function (el) { el.classList.add('revealed'); });
    }, 1200);
  }

  // Back-to-top button.
  const backToTop = document.getElementById('back-to-top');
  if (backToTop) {
    window.addEventListener('scroll', function () {
      backToTop.classList.toggle('visible', window.pageYOffset > 400);
    }, { passive: true });
    backToTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
});
