// Focus boxes are for the Tab key: a click or tap hides them, Tab brings them back (see data-pointer in styles.css and landing.css).
window.addEventListener('pointerdown', () => { document.documentElement.dataset.pointer = ''; }, true);
window.addEventListener('keydown', (event) => {
  if (event.key === 'Tab' && !event.ctrlKey && !event.metaKey) delete document.documentElement.dataset.pointer;
}, true);
