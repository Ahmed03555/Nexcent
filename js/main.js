/* ═══════════════════════════════════════
   NEXCENT — main.js
   Sections:
   1. Scroll Reveal
   2. Hero Dots
   3. Hamburger Menu
═══════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {

  /* ─── 1. Scroll Reveal ─── */
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    },
    { threshold: 0.1 }
  );

  document.querySelectorAll('.reveal').forEach(el => {
    revealObserver.observe(el);
  });


  /* ─── 2. Hero Dots ─── */
  const dots = document.querySelectorAll('.dot');
  dots.forEach(dot => {
    dot.addEventListener('click', () => {
      dots.forEach(d => d.classList.remove('active'));
      dot.classList.add('active');
    });
  });


  /* ─── 3. Hamburger Menu ─── */
  const hamburger = document.querySelector('.hamburger');
  const navLinks  = document.querySelector('.nav-links');

  if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
      const isOpen = navLinks.style.display === 'flex';
      navLinks.style.display = isOpen ? 'none' : 'flex';
      navLinks.style.flexDirection = 'column';
      navLinks.style.position = 'absolute';
      navLinks.style.top = '64px';
      navLinks.style.left = '0';
      navLinks.style.right = '0';
      navLinks.style.background = '#fff';
      navLinks.style.padding = '1rem 6vw';
      navLinks.style.borderBottom = '1px solid #E8ECF0';
      navLinks.style.boxShadow = '0 8px 24px rgba(0,0,0,0.06)';
      navLinks.style.zIndex = '99';
    });

    // Close menu on nav link click
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.style.display = 'none';
      });
    });
  }

});
