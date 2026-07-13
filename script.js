(function () {
  document.getElementById('year').textContent = new Date().getFullYear();

  var prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var numberEl = document.getElementById('gaugeNumber');
  if (!numberEl) return;

  var target = 82;

  if (prefersReducedMotion) {
    numberEl.textContent = target;
    return;
  }

  var duration = 1500;
  var start = null;

  function easeOutCubic(t) {
    return 1 - Math.pow(1 - t, 3);
  }

  function step(timestamp) {
    if (start === null) start = timestamp;
    var elapsed = timestamp - start;
    var progress = Math.min(elapsed / duration, 1);
    var value = Math.round(easeOutCubic(progress) * target);
    numberEl.textContent = value;
    if (progress < 1) {
      window.requestAnimationFrame(step);
    }
  }

  window.requestAnimationFrame(step);
})();
