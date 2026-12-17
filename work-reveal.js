(() => {
  if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const targets = document.querySelectorAll('.work .section-head, .work .filters, .work .card');
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.remove('work-reveal-pending');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.05 });
  targets.forEach(target => {
    if (target.getBoundingClientRect().top >= window.innerHeight) {
      target.classList.add('work-reveal-ready', 'work-reveal-pending');
      observer.observe(target);
    }
  });
})();
