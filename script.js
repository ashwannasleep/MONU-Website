// MONU website — small progressive enhancements.
// Note: content is fully visible without JS. These only add polish.
document.addEventListener('DOMContentLoaded', function () {
  // Gentle fade-up for cards as they enter view — but only after we've
  // confirmed IntersectionObserver works, so content is never hidden by
  // a failed animation.
  if ('IntersectionObserver' in window) {
    const revealables = document.querySelectorAll('.tile, .step');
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

  // Contact form: open the visitor's email app with the message filled in.
  // (Without JS the form's mailto: action does the same, less tidily.)
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    const status = document.getElementById('form-status');
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      const name = contactForm.elements.name.value.trim();
      const email = contactForm.elements.email.value.trim();
      const message = contactForm.elements.message.value.trim();
      const to = 'contactmonuplanner@gmail.com';
      const subject = 'MONU website message from ' + name;
      const body = message + '\n\n—\n' + name + '\n' + email;
      window.location.href = 'mailto:' + to +
        '?subject=' + encodeURIComponent(subject) +
        '&body=' + encodeURIComponent(body);
      if (status) {
        status.innerHTML = 'Opening your email app… If nothing happens, email us at ' +
          '<a href="mailto:' + to + '">' + to + '</a>.';
      }
    });
  }

  // Highlights carousel: arrow buttons scroll one card at a time.
  const track = document.getElementById('hl-track');
  const prev = document.getElementById('hl-prev');
  const next = document.getElementById('hl-next');
  if (track && prev && next) {
    const step = function () {
      const card = track.querySelector('.hl-card');
      return card ? card.getBoundingClientRect().width + 20 : 300;
    };
    const update = function () {
      prev.disabled = track.scrollLeft <= 4;
      next.disabled = track.scrollLeft + track.clientWidth >= track.scrollWidth - 4;
    };
    prev.addEventListener('click', function () { track.scrollBy({ left: -step(), behavior: 'smooth' }); });
    next.addEventListener('click', function () { track.scrollBy({ left: step(), behavior: 'smooth' }); });
    track.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    update();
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
