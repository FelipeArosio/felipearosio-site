(function () {
  var s = document.getElementById('sun');
  if (!s || matchMedia('(prefers-reduced-motion:reduce)').matches) return;
  var busy = false;
  addEventListener('scroll', function () {
    if (busy) return;
    busy = true;
    requestAnimationFrame(function () {
      s.style.translate = '0 ' + Math.min(scrollY, 900) * 0.25 + 'px';
      busy = false;
    });
  }, { passive: true });
})();
