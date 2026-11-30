(() => {
  for (const toggle of document.querySelectorAll('.sw-password-toggle')) {
    const input = document.getElementById(toggle.getAttribute('aria-controls'));
    if (!input) continue;
    toggle.addEventListener('click', () => {
      const visible = input.type === 'password';
      input.type = visible ? 'text' : 'password';
      toggle.setAttribute('aria-pressed', String(visible));
      toggle.setAttribute('aria-label', visible ? 'Hide password' : 'Show password');
      const icon = toggle.querySelector('i');
      if (icon) icon.className = visible ? 'bi bi-eye-slash' : 'bi bi-eye';
    });
  }

  const sidebar = document.querySelector('.sw-sidebar');
  if (!sidebar) return;
  const openButton = document.querySelector('.sw-menu-toggle');
  const closeButton = sidebar.querySelector('.sw-menu-close');
  const scrim = document.querySelector('.sw-scrim');
  const mainEl = document.getElementById('main');
  const footerEl = document.querySelector('.sw-footer');
  const smallScreen = window.matchMedia('(max-width: 820px)');

  if (!openButton || !closeButton || !scrim) return;

  function setOpen(open) {
    const isOpen = Boolean(open);
    document.body.classList.toggle('sw-menu-open', isOpen);
    scrim.hidden = !isOpen;
    openButton.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    const lockBackground = isOpen && smallScreen.matches;
    if (mainEl) mainEl.inert = lockBackground;
    if (footerEl) footerEl.inert = lockBackground;
    sidebar.inert = smallScreen.matches && !isOpen;
    if (lockBackground) {
      closeButton.focus();
    }
  }

  function closeNavigation() {
    const wasOpen = !scrim.hidden;
    setOpen(false);
    if (wasOpen) {
      openButton.focus();
    }
  }

  openButton.addEventListener('click', () => setOpen(true));
  closeButton.addEventListener('click', closeNavigation);
  scrim.addEventListener('click', closeNavigation);

  document.addEventListener('keydown', (event) => {
    const hasOpenModal = Boolean(
      document.querySelector('dialog[open], .modal.show'),
    );
    if (event.key === 'Escape' && !hasOpenModal && !scrim.hidden) {
      event.preventDefault();
      closeNavigation();
      return;
    }
    if (event.key !== 'Tab' || scrim.hidden || hasOpenModal) return;
    const controls = Array.from(
      sidebar.querySelectorAll(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
      ),
    ).filter((el) => el.offsetParent !== null);
    if (!controls.length) return;
    const first = controls[0];
    const last = controls[controls.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  });

  smallScreen.addEventListener('change', () => setOpen(false));
  setOpen(false);
})();
