const menuButton = document.querySelector<HTMLButtonElement>('[data-menu-toggle]');
const mobileNavigation = document.querySelector<HTMLElement>('#mobile-navigation');

if (menuButton && mobileNavigation) {
  const navigationLinks = mobileNavigation.querySelectorAll<HTMLAnchorElement>('a');

  function setExpanded(expanded: boolean, returnFocus = false) {
    menuButton?.setAttribute('aria-expanded', String(expanded));
    menuButton?.setAttribute(
      'aria-label',
      expanded ? 'Close navigation menu' : 'Open navigation menu',
    );

    mobileNavigation?.classList.toggle('is-open', expanded);
    if (expanded) navigationLinks.item(0)?.focus();
    else if (returnFocus) menuButton?.focus();
  }

  menuButton.addEventListener('click', () => {
    setExpanded(menuButton.getAttribute('aria-expanded') !== 'true');
  });

  mobileNavigation.addEventListener('click', (event) => {
    if ((event.target as HTMLElement).closest('a')) setExpanded(false, true);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menuButton?.getAttribute('aria-expanded') === 'true') {
      setExpanded(false, true);
    }
  });

  window.matchMedia('(min-width: 768px)').addEventListener('change', (event) => {
    if (event.matches) setExpanded(false);
  });

  document.documentElement.dataset.js = 'true';
}
