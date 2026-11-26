(() => {
  for (const toggle of document.querySelectorAll('.sw-password-toggle')) {
    const input = document.getElementById(toggle.getAttribute('aria-controls'));
    toggle.addEventListener('click', () => {
      const visible = input.type === 'password';
      input.type = visible ? 'text' : 'password';
      toggle.setAttribute('aria-pressed', String(visible));
      toggle.setAttribute('aria-label', visible ? 'Hide password' : 'Show password');
      toggle.querySelector('i').className = visible ? 'bi bi-eye-slash' : 'bi bi-eye';
    });
  }

  const sidebar = document.querySelector('.sw-sidebar');
  if (!sidebar) return;
  const openButton = document.querySelector('.sw-menu-toggle');
  const closeButton = sidebar.querySelector('.sw-menu-close');
  const scrim = document.querySelector('.sw-scrim');
  const frame = document.querySelector('.sw-frame');
  const smallScreen = window.matchMedia('(max-width: 800px)');

  function setOpen(open) {
    document.body.classList.toggle('sw-menu-open', open);
    scrim.hidden = !open;
    openButton.setAttribute('aria-expanded', String(open));
    frame.inert = open;
    sidebar.inert = smallScreen.matches && !open;
    if (open) closeButton.focus();
  }
  function closeNavigation() {
    setOpen(false);
    openButton.focus();
  }
  openButton.addEventListener('click', () => setOpen(true));
  closeButton.addEventListener('click', closeNavigation);
  scrim.addEventListener('click', closeNavigation);
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !document.querySelector('dialog[open]') && !scrim.hidden) closeNavigation();
    if (event.key !== 'Tab' || scrim.hidden || document.querySelector('dialog[open]')) return;
    const controls = sidebar.querySelectorAll('a, button');
    const first = controls[0], last = controls[controls.length - 1];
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
