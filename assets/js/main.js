const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
const finePointerQuery = window.matchMedia('(pointer: fine)');

if (!reducedMotionQuery.matches && finePointerQuery.matches) {
  const root = document.documentElement;
  let rafId = null;
  let pointerX = 0;
  let pointerY = 0;

  const updateSpotlight = () => {
    root.style.setProperty('--pointer-x', `${pointerX}px`);
    root.style.setProperty('--pointer-y', `${pointerY}px`);
    rafId = null;
  };

  window.addEventListener(
    'pointermove',
    (event) => {
      if (reducedMotionQuery.matches) {
        return;
      }
      pointerX = event.clientX;
      pointerY = event.clientY;
      if (rafId === null) {
        rafId = window.requestAnimationFrame(updateSpotlight);
      }
    },
    { passive: true },
  );
}

const navLinks = Array.from(document.querySelectorAll('.section-nav a[href^="#"]'));
const sections = navLinks
  .map((link) => document.getElementById(link.getAttribute('href').slice(1)))
  .filter(Boolean);

if (navLinks.length > 0 && sections.length > 0) {
  const setActiveSection = (id) => {
    for (const link of navLinks) {
      const isActive = link.getAttribute('href') === `#${id}`;
      link.classList.toggle('active', isActive);
      if (isActive) {
        link.setAttribute('aria-current', 'location');
      } else {
        link.removeAttribute('aria-current');
      }
    }
  };

  const observer = new IntersectionObserver(
    (entries) => {
      const visible = entries.find((entry) => entry.isIntersecting);
      if (visible) {
        setActiveSection(visible.target.id);
      }
    },
    {
      rootMargin: '-20% 0px -65% 0px',
      threshold: 0,
    },
  );

  for (const section of sections) {
    observer.observe(section);
  }

  window.addEventListener(
    'scroll',
    () => {
      const nearBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 24;
      if (nearBottom) {
        setActiveSection(sections[sections.length - 1].id);
      } else if (window.scrollY < 40) {
        setActiveSection(sections[0].id);
      }
    },
    { passive: true },
  );
}
