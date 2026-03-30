(function () {
  const reveals = document.querySelectorAll('.wb-reveal');
  const navLinks = document.querySelectorAll('.wb-nav-links a');
  const sections = document.querySelectorAll('section[id]');
  const menuToggle = document.querySelector('.wb-menu-toggle');
  const navMenu = document.querySelector('.wb-nav-links');

  if (menuToggle && navMenu) {
    menuToggle.addEventListener('click', function () {
      const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
      menuToggle.setAttribute('aria-expanded', String(!expanded));
      navMenu.classList.toggle('open');
    });
  }

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(function (entries, currentObserver) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          currentObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    reveals.forEach(function (el) {
      observer.observe(el);
    });
  } else {
    reveals.forEach(function (el) {
      el.classList.add('visible');
    });
  }

  function setActiveNav() {
    let current = '';
    const scrollPos = window.scrollY + 140;

    sections.forEach(function (section) {
      if (scrollPos >= section.offsetTop) {
        current = section.id;
      }
    });

    navLinks.forEach(function (link) {
      const active = link.getAttribute('href') === '#' + current;
      link.classList.toggle('active', active);
    });
  }

  window.addEventListener('scroll', setActiveNav, { passive: true });
  setActiveNav();
})();
