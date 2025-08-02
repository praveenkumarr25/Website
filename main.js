document.addEventListener('DOMContentLoaded', function () {
  const form = document.getElementById('contactForm');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      document.getElementById('msgStatus').textContent = 'Thank you for reaching out! I will get back to you soon.';
      form.reset();
    });
  }
});

// Intersection Observer for fade-in on scroll
document.addEventListener('DOMContentLoaded', function () {
  const form = document.getElementById('contactForm');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      document.getElementById('msgStatus').textContent = 'Thank you for reaching out! I will get back to you soon.';
      form.reset();
    });
  }
  const faders = document.querySelectorAll('.fade-in');
  const appearOnScroll = new IntersectionObserver(function(entries, observer) {
      entries.forEach(entry => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('appear');
          observer.unobserve(entry.target);
      });
  }, { threshold: 0.1 });
  faders.forEach(fader => appearOnScroll.observe(fader));
});
