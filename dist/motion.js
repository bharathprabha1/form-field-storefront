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

// V8: one passive, frame-coalesced scroll indicator; no scroll interception.
const bar = document.querySelector('.reading-progress');
if (bar) {
  let ticking = false;
  const draw = () => {
    const range = document.documentElement.scrollHeight - innerHeight;
    bar.style.transform = 'scaleX(' + (range > 0 ? Math.min(1, Math.max(0, scrollY / range)) : 0) + ')';
    ticking = false;
  };
  const queue = () => { if (!ticking) { ticking = true; requestAnimationFrame(draw); } };
  addEventListener('scroll', queue, {passive:true});
  addEventListener('resize', queue, {passive:true});
  queue();
}
const bagCount = document.querySelector('#bag-count');
if (bagCount && 'MutationObserver' in window) {
  let previous = bagCount.textContent;
  const bag = bagCount.closest('button');
  let timer;
  new MutationObserver(() => {
    const next = bagCount.textContent;
    if (next === previous) return;
    previous = next;
    if (reduced.matches) return;
    bag.classList.add('bag-update');
    clearTimeout(timer);
    timer = setTimeout(() => bag.classList.remove('bag-update'), 400);
  }).observe(bagCount, {childList:true,characterData:true,subtree:true});
}
