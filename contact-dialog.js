(() => {
  const dialog = document.querySelector('#contact-dialog');
  if (!dialog || typeof dialog.showModal !== 'function') return;
  const triggers = document.querySelectorAll('.nav-contact');
  let previousFocus = null;
  triggers.forEach((trigger) => trigger.addEventListener('click', (event) => {
    event.preventDefault();
    previousFocus = trigger;
    dialog.showModal();
  }));
  dialog.querySelector('.contact-dialog-close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (event) => { if (event.target === dialog) dialog.close(); });
  dialog.addEventListener('close', () => previousFocus?.focus());
})();
