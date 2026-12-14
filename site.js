'use strict';

const header = document.querySelector('.site-header');
const menu = document.querySelector('.menu-toggle');

if (header && menu) {
  header.dataset.menu = 'closed';
  menu.hidden = false;

  const setOpen = (open) => {
    header.dataset.menu = open ? 'open' : 'closed';
    menu.setAttribute('aria-expanded', String(open));
  };

  menu.addEventListener('click', () => setOpen(header.dataset.menu !== 'open'));

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && header.dataset.menu === 'open') {
      setOpen(false);
      menu.focus();
    }
  });

  document.addEventListener('pointerdown', (event) => {
    if (!header.contains(event.target)) setOpen(false);
  });
}
