/* Controlled smooth scrolling: eased, with a hard maximum speed. Mouse wheel / trackpad only.
   Tune the three numbers below if you want it faster or slower. */
(function () {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var MAX_SPEED = 2600;  // px per second: the page can never scroll faster than this
  var PULL = 5;          // how strongly it chases where you scrolled to (higher = snappier)
  var SMOOTH = 20;       // how gently speed changes. Keep SMOOTH >= 4 x PULL so it never overshoots
  var GAIN = 0.9, NOTCH_MAX = 120;

  var root = document.documentElement;
  var cur = window.scrollY, tar = cur, vel = 0, last = 0, raf = 0, lastSet = cur;
  root.classList.add('js-smooth');

  function maxScroll() { return Math.max(0, root.scrollHeight - window.innerHeight); }
  function clamp(v, a, b) { return Math.min(b, Math.max(a, v)); }
  function scrollsInside(el) {
    while (el && el !== document.body && el.nodeType === 1) {
      var s = getComputedStyle(el);
      if (/(auto|scroll)/.test(s.overflowY) && el.scrollHeight > el.clientHeight + 1) return true;
      el = el.parentElement;
    }
    return false;
  }
  function start() { if (!raf) { last = 0; raf = requestAnimationFrame(tick); } }

  function tick(now) {
    var dt = last ? Math.min(0.05, Math.max(0.001, (now - last) / 1000)) : 0.016; last = now;
    var desired = clamp((tar - cur) * PULL, -MAX_SPEED, MAX_SPEED);
    vel += (desired - vel) * (1 - Math.exp(-dt * SMOOTH));
    cur += vel * dt;
    var max = maxScroll();
    if (cur < 0) { cur = 0; vel = 0; } else if (cur > max) { cur = max; vel = 0; }
    lastSet = cur; window.scrollTo(0, cur);
    if (Math.abs(tar - cur) < 0.5 && Math.abs(vel) < 6) {
      cur = tar = clamp(tar, 0, max); lastSet = cur; window.scrollTo(0, cur); vel = 0; raf = 0; return;
    }
    raf = requestAnimationFrame(tick);
  }

  window.addEventListener('wheel', function (e) {
    if (e.defaultPrevented || e.ctrlKey || e.metaKey) return;
    if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
    if (scrollsInside(e.target)) return;
    var d = e.deltaY;
    if (e.deltaMode === 1) d *= 16; else if (e.deltaMode === 2) d *= window.innerHeight;
    d = clamp(d, -NOTCH_MAX, NOTCH_MAX) * GAIN;
    if (!raf) { cur = tar = window.scrollY; vel = 0; }
    e.preventDefault();
    tar = clamp(tar + d, 0, maxScroll());
    tar = clamp(tar, cur - window.innerHeight, cur + window.innerHeight);
    start();
  }, { passive: false });

  // Keyboard, scrollbar drag, touch etc. scroll natively; just keep our position in sync.
  window.addEventListener('scroll', function () {
    if (Math.abs(window.scrollY - lastSet) > 2) { cur = tar = window.scrollY; vel = 0; lastSet = cur; }
  }, { passive: true });

  // In-page anchor links glide with the same easing
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href^="#"]');
    if (!a) return;
    var id = a.getAttribute('href').slice(1), el = id && document.getElementById(id);
    if (!el) return;
    e.preventDefault();
    if (!raf) { cur = window.scrollY; vel = 0; }
    tar = clamp(el.getBoundingClientRect().top + window.scrollY - 104, 0, maxScroll());
    start(); history.pushState(null, '', '#' + id);
  });
})();
