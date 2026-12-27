window.addEventListener('DOMContentLoaded', () => {
  const menuToggle = document.getElementById('menu-toggle');
  if (!menuToggle) return;

  let scrollPosition = 0;
  const updateScrollLock = () => {
    if (menuToggle.checked) {
      scrollPosition = window.scrollY;
      document.body.style.position = 'fixed';
      document.body.style.top = `-${scrollPosition}px`;
      document.documentElement.style.overflow = 'hidden';
    } else {
      document.body.style.position = '';
      document.body.style.top = '';
      document.documentElement.style.overflow = '';
      window.scrollTo(0, scrollPosition);
    }
  };

  menuToggle.addEventListener('change', updateScrollLock);

  function closeMenu() {
    menuToggle.checked = false;
    updateScrollLock();
  }

  window.matchMedia('(max-width: 768px)').addEventListener('change', () => {
    if (menuToggle.checked) closeMenu();
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menuToggle.checked) {
      closeMenu();
      menuToggle.focus({ preventScroll: true });
    }
  });

  document.addEventListener('click', (e) => {
    if (!menuToggle.checked) return;
    const header = document.querySelector('header');
    if (!header.contains(e.target)) {
      closeMenu();
    }
  });
  if (menuToggle.checked) updateScrollLock();
});
