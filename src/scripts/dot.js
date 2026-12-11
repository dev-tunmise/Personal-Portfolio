// The blue dot drops out of the navbar name, bounces like a ball and lands as the full stop
// after the hero name. Plays once when the home page loads.
(function () {
  var body = document.body;
  if (body.dataset.page !== 'home') return;
  var finish = function () { body.classList.add('dot-done'); };
  var brand = document.querySelector('.brand');
  var target = document.querySelector('.h1-dot');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!brand || !target || reduce || !target.animate || window.scrollY > 40) { finish(); return; }

  var wait = function (ms) { return new Promise(function (r) { setTimeout(r, ms); }); };
  Promise.race([document.fonts ? document.fonts.ready : Promise.resolve(), wait(1500)])
    .then(function () { return wait(350); })
    .then(function () { try { play(); } catch (e) { finish(); } });

  function play() {
    if (window.scrollY > 40) { finish(); return; }
    var b = brand.getBoundingClientRect(), t = target.getBoundingClientRect();
    var S = t.width;                                          // size of the final full stop
    var nx = b.right - 3.5, ny = b.top + b.height / 2 + 3;    // centre of the navbar dot
    var tx = t.left + S / 2, ty = t.top + t.height / 2;       // where it lands
    var D = Math.max(60, ty - ny) + (S - 7) / 2;              // fall distance
    var h1 = Math.min(D * 0.42, 150), h2 = h1 * 0.42, h3 = h2 * 0.42, s0 = 7 / S;
    var T = 2300;

    var ball = document.createElement('div'), inner = document.createElement('div');
    ball.className = 'dot-ball'; inner.className = 'dot-ball-in';
    ball.style.width = ball.style.height = S + 'px';
    ball.appendChild(inner); document.body.appendChild(ball);

    var fall = 'cubic-bezier(.5,0,1,.5)', rise = 'cubic-bezier(0,.5,.5,1)';
    var y = function (v, sx, sy) { return 'translateY(' + v + 'px) scale(' + sx + ',' + sy + ')'; };
    ball.animate([
      { transform: 'translate(' + (nx - S / 2) + 'px,' + (ty - S / 2) + 'px)', offset: 0 },
      { transform: 'translate(' + (tx - S / 2) + 'px,' + (ty - S / 2) + 'px)', offset: 0.62 },
      { transform: 'translate(' + (tx - S / 2) + 'px,' + (ty - S / 2) + 'px)', offset: 1 }
    ], { duration: T, easing: 'linear', fill: 'forwards' });

    var run = inner.animate([
      { offset: 0,    transform: y(-D, s0, s0),   easing: fall },
      { offset: 0.30, transform: y(0, 1.3, 0.7),  easing: rise },
      { offset: 0.50, transform: y(-h1, 0.94, 1.08), easing: fall },
      { offset: 0.66, transform: y(0, 1.18, 0.82), easing: rise },
      { offset: 0.76, transform: y(-h2, 0.97, 1.04), easing: fall },
      { offset: 0.84, transform: y(0, 1.08, 0.92), easing: rise },
      { offset: 0.90, transform: y(-h3, 1, 1),    easing: fall },
      { offset: 1,    transform: y(0, 1, 1) }
    ], { duration: T, fill: 'forwards' });

    run.onfinish = function () { finish(); ball.remove(); };
  }
})();
