// Dezente Einblendungen beim Scrollen. Die Seite bleibt auch ohne JavaScript vollständig lesbar.
document.documentElement.classList.add('js-ready');
(function () {
  const items = document.querySelectorAll('.reveal');
  if (!items.length) return;
  if (!('IntersectionObserver' in window)) {
    items.forEach(item => item.classList.add('is-visible'));
    return;
  }
  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  items.forEach(item => observer.observe(item));
})();


// Give touch users a visible red press state on the homepage navigation.
document.querySelectorAll('.home-nav a').forEach((link) => {
  const clear = () => link.classList.remove('is-pressed');
  link.addEventListener('pointerdown', () => link.classList.add('is-pressed'), {passive:true});
  link.addEventListener('pointerup', clear, {passive:true});
  link.addEventListener('pointercancel', clear, {passive:true});
  link.addEventListener('pointerleave', clear, {passive:true});
});
