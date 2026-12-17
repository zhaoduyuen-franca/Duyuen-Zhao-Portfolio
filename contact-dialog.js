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


const copyEmailButton = document.querySelector('.copy-email');
if (copyEmailButton) {
  copyEmailButton.addEventListener('click', async () => {
    const status = document.getElementById('copy-email-status');
    try {
      if (!navigator.clipboard || !navigator.clipboard.writeText) throw new Error('Clipboard unavailable');
      await navigator.clipboard.writeText('zhaoduyuen@gmail.com');
      status.textContent = 'Email copied: zhaoduyuen@gmail.com';
    } catch (_) {
      status.textContent = 'Could not copy automatically. Please copy: zhaoduyuen@gmail.com';
    }
  });
}
