(() => {
  const canTilt = matchMedia('(hover: hover) and (pointer: fine)').matches && !matchMedia('(prefers-reduced-motion: reduce)').matches;
  const canShowLight = !matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (canShowLight) {
    document.querySelectorAll('.gallery figure button').forEach((button) => {
      const updatePointer = (event) => {
        const rect = button.getBoundingClientRect();
        const x = Math.max(0, Math.min(1, (event.clientX - rect.left) / rect.width));
        const y = Math.max(0, Math.min(1, (event.clientY - rect.top) / rect.height));
        const cornerX = x <= 0.25 ? 0 : x >= 0.75 ? 1 : null;
        const cornerY = y <= 0.25 ? 0 : y >= 0.75 ? 1 : null;
        if (cornerX !== null && cornerY !== null) {
          const strength = Math.min(1, Math.min(Math.abs(x - 0.5), Math.abs(y - 0.5)) * 4 - 1);
          button.style.setProperty('--light-x', `${cornerX * 100}%`);
          button.style.setProperty('--light-y', `${cornerY * 100}%`);
          button.style.setProperty('--shade-x', `${(1 - cornerX) * 100}%`);
          button.style.setProperty('--shade-y', `${(1 - cornerY) * 100}%`);
          button.style.setProperty('--corner-glow', String(Math.max(0, strength)));
        } else {
          button.style.setProperty('--corner-glow', '0');
        }
        if (canTilt && event.pointerType !== 'touch') {
          button.style.setProperty('--tilt-x', `${(0.5 - y) * 3}deg`);
          button.style.setProperty('--tilt-y', `${(x - 0.5) * 3}deg`);
        }
      };
      const resetPointer = () => {
        ['--light-x', '--light-y', '--shade-x', '--shade-y', '--corner-glow', '--tilt-x', '--tilt-y'].forEach((name) => button.style.removeProperty(name));
      };
      button.addEventListener('pointermove', updatePointer);
      button.addEventListener('pointerdown', updatePointer);
      button.addEventListener('pointerleave', resetPointer);
      button.addEventListener('pointercancel', resetPointer);
      button.addEventListener('pointerup', (event) => { if (event.pointerType === 'touch') resetPointer(); });
    });
  }
  const figures = document.querySelectorAll('.gallery figure');
  if (!figures.length || !('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.remove('gallery-waiting');
      entry.target.classList.add('gallery-ready');
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.08 });
  figures.forEach((figure, index) => {
    figure.style.setProperty('--gallery-delay', `${(index % 3) * 110}ms`);
    figure.classList.add('gallery-waiting');
    observer.observe(figure);
  });
})();
