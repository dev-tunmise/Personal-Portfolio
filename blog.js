/* Blog: auto reading time + reading progress bar (tied to scroll position) */
(function () {
  var prose = document.querySelector('.prose');
  var out = document.querySelectorAll('.js-read');
  if (prose && out.length) {
    var words = (prose.textContent || '').trim().split(/\s+/).length;
    var mins = Math.max(1, Math.round(words / 220));
    out.forEach(function (o) { o.textContent = mins + ' min read'; });
  }
  var bar = document.querySelector('.read-progress span');
  var art = document.querySelector('.post-body');
  if (!bar || !art) return;
  var ticking = false;
  function update() {
    ticking = false;
    var r = art.getBoundingClientRect();
    var total = r.height - window.innerHeight * 0.5;
    var p = total > 0 ? Math.min(1, Math.max(0, -r.top / total)) : 0;
    bar.style.transform = 'scaleX(' + p.toFixed(4) + ')';
  }
  window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
  window.addEventListener('resize', update); update();
})();
