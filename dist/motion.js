// Progressive enhancement: motion is decorative and never hides unobserved content.
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const reveal = node => {
  node.classList.add('has-revealed');
};
if (!reduced.matches && 'IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) if (entry.isIntersecting) {
      reveal(entry.target);
      observer.unobserve(entry.target);
    }
  }, {threshold: 0.12});
  document.querySelectorAll('[data-reveal]').forEach(node => observer.observe(node));
  reduced.addEventListener?.('change', event => {
    if (event.matches) observer.disconnect();
  });
}
