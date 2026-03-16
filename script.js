document.addEventListener('DOMContentLoaded', () => {
  const sections = document.querySelectorAll('section[id], header[id]');
  const navLinks = document.querySelectorAll('#mainNav a');

  const activateNav = () => {
    let current = '';
    sections.forEach(section => {
      const top = window.scrollY + 120;
      const offset = section.offsetTop;
      const height = section.offsetHeight;
      if (top >= offset && top < offset + height) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      const href = link.getAttribute('href')?.replace('#', '');
      link.classList.toggle('is-active', href === current);
    });
  };

  activateNav();
  window.addEventListener('scroll', activateNav);
});
