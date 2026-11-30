/* Hand-drawn technical doodles. Decorative only. Movement is tied to scroll position. */
(function () {
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  function gear(cx, cy, ro, ri, n) {
    var pts = [], st = 2 * Math.PI / n, i, ang, f = [[ri, -.36], [ro, -.2], [ro, .2], [ri, .36]];
    for (i = 0; i < n; i++) f.forEach(function (q) { ang = i * st + q[1] * st; pts.push((cx + q[0] * Math.cos(ang)).toFixed(1) + ' ' + (cy + q[0] * Math.sin(ang)).toFixed(1)); });
    return 'M' + pts.join(' L') + ' Z';
  }
  var P = ' pathLength="1"';
  var D = {
    book: '<path class="bk-l" d="M50 30 C40 22 24 22 11 26 L12 73 C25 69 40 69 50 77 Z"/><path class="bk-r" d="M50 30 C60 22 76 22 89 26 L88 73 C75 69 60 69 50 77 Z"/><path class="bk-t" d="M20 37 Q32 34 42 38 M20 47 Q32 44 42 48 M20 57 Q30 55 40 58 M58 38 Q68 34 80 37 M58 48 Q68 44 80 47"/><path class="bk-f" d="M50 31 C58 25 70 26 79 30 L79 70 C70 66 58 67 50 75"/>',
    bulb: '<path class="bl-g" d="M50 10 C30 10 21 26 28 40 C32 48 38 52 38 62 L62 62 C62 52 68 48 72 40 C79 26 70 10 50 10 Z"/><path d="M40 69 L60 68 M42 76 L58 76 M45 83 L55 83"/><path class="bl-f" d="M44 52 L44 38 L50 45 L56 38 L56 52"/><path class="bl-r r1"' + P + ' d="M13 17 L20 22"/><path class="bl-r r2"' + P + ' d="M87 17 L80 22"/><path class="bl-r r3"' + P + ' d="M6 42 L14 42"/><path class="bl-r r4"' + P + ' d="M94 42 L86 42"/><path class="bl-r r5"' + P + ' d="M50 0 L50 6"/>',
    laptop: '<g class="lp-lid"><path d="M19 63 L17 29 Q17 25 21 25 L79 26 Q83 26 83 30 L81 63"/><path d="M24 57 L24 32 L76 33 L76 57 Z"/></g><path d="M7 69 L93 68 Q95 77 88 77 L12 77 Q5 77 7 69 Z"/><path class="lp-c c1"' + P + ' d="M33 41 L28 45 L33 50"/><path class="lp-c c2"' + P + ' d="M55 38 L46 52"/><path class="lp-c c3"' + P + ' d="M67 41 L72 45 L67 50"/>',
    terminal: '<path d="M10 18 Q10 14 14 14 L86 14 Q90 14 90 18 L90 79 Q90 83 86 83 L14 83 Q10 83 10 79 Z"/><path d="M10 28 L90 28"/><circle cx="19" cy="21" r="2"/><circle cx="27" cy="21" r="2"/><circle cx="35" cy="21" r="2"/><path class="tm-p"' + P + ' d="M22 42 L33 51 L22 60"/><path class="tm-l"' + P + ' d="M40 62 L62 62"/><path class="tm-l2"' + P + ' d="M40 72 L56 72"/><path class="tm-b" d="M68 55 L68 68"/>',
    mic: '<path d="M40 15 Q40 8 50 8 Q60 8 60 15 L60 42 Q60 52 50 52 Q40 52 40 42 Z"/><path d="M40 22 L60 22 M40 30 L60 31 M40 38 L60 38"/><path d="M31 38 Q31 63 50 63 Q69 63 69 38"/><path d="M50 63 L50 82 M35 85 L65 84"/><path class="mc-w w1" d="M20 30 Q13 40 20 50"/><path class="mc-w w2" d="M10 22 Q-1 40 10 58"/><path class="mc-w w3" d="M80 30 Q87 40 80 50"/><path class="mc-w w4" d="M90 22 Q101 40 90 58"/>',
    cursor: '<path class="cu-p" d="M30 12 L31 79 L45 65 L55 88 L65 83 L55 61 L75 60 Z"/><circle class="cu-r" cx="30" cy="14" r="12"/><circle class="cu-r" style="animation-delay:.4s" cx="30" cy="14" r="12"/>',
    db: '<path d="M20 24 L20 73 C20 85 80 85 80 73 L80 24"/><path class="db-1" d="M20 24 C20 12 80 12 80 24 C80 36 20 36 20 24 Z"/><path class="db-2" d="M20 48 C20 60 80 60 80 48"/><path class="db-3" d="M20 66 C20 78 80 78 80 66"/>',
    html: '<path class="bd"' + P + ' d="M19 12 L81 12 L75 78 L50 88 L25 78 Z"/><path class="gl"' + P + ' d="M64 30 L37 30 L39 47 L60 47 L58 65 L50 68 L42 65"/>',
    css: '<path class="bd"' + P + ' d="M19 12 L81 12 L75 78 L50 88 L25 78 Z"/><path class="gl"' + P + ' d="M38 30 L63 30 L51 47 Q66 49 63 61 Q59 71 38 66"/>',
    js: '<path class="bd"' + P + ' d="M15 15 L85 14 L86 85 L14 86 Z"/><path class="gl"' + P + ' d="M52 34 L52 62 Q52 71 44 71 Q37 71 35 64"/><path class="gl"' + P + ' d="M73 39 Q61 31 60 42 Q60 50 70 54 Q79 58 71 68 Q63 73 56 66"/>',
    py: '<path class="bd"' + P + ' d="M50 12 C30 12 30 20 30 28 L30 38 L52 38 L52 42 L24 42 C14 42 12 50 12 58 C12 66 14 74 22 74 L28 74 L28 62 C28 56 32 52 38 52 L58 52 C64 52 68 48 68 42 L68 28 C68 18 62 12 50 12 Z"/><path class="bd"' + P + ' d="M50 88 C70 88 70 80 70 72 L70 62 L48 62 L48 58 L76 58 C86 58 88 50 88 42 C88 34 86 26 78 26 L72 26 L72 38 C72 44 68 48 62 48 L42 48 C36 48 32 52 32 58 L32 72 C32 82 38 88 50 88 Z"/><circle class="gl" cx="41" cy="23" r="2"/><circle class="gl" cx="60" cy="78" r="2"/>',
    code: '<path class="cd-l" d="M33 30 L12 50 L33 70"/><path class="cd-r" d="M67 30 L88 51 L67 70"/><path class="cd-s"' + P + ' d="M57 22 L43 78"/>',
    braces: '<path class="bc-l" d="M38 14 Q26 14 26 26 L26 38 Q26 48 14 50 Q26 52 26 62 L26 74 Q26 86 38 86"/><path class="bc-r" d="M62 14 Q74 14 74 26 L74 38 Q74 48 86 50 Q74 52 74 62 L74 74 Q74 86 62 86"/>',
    keyboard: '<path d="M10 36 L90 35 Q94 35 94 40 L94 71 Q94 76 90 76 L10 77 Q6 77 6 72 L6 41 Q6 36 10 36 Z"/><path class="kb-k" d="M14 44 h8 v7 h-8 z"/><path class="kb-k" d="M28 44 h8 v7 h-8 z"/><path class="kb-k" d="M42 44 h8 v7 h-8 z"/><path class="kb-k" d="M56 44 h8 v7 h-8 z"/><path class="kb-k" d="M70 44 h8 v7 h-8 z"/><path class="kb-k" d="M20 56 h8 v7 h-8 z"/><path class="kb-k" d="M34 56 h8 v7 h-8 z"/><path class="kb-k" d="M48 56 h8 v7 h-8 z"/><path class="kb-k" d="M62 56 h8 v7 h-8 z"/><path d="M26 69 L74 69"/>',
    monitor: '<path d="M12 19 Q12 14 17 14 L83 14 Q88 14 88 19 L88 61 Q88 66 83 66 L17 66 Q12 66 12 61 Z"/><path d="M40 66 L36 82 M60 66 L64 82 M27 84 L73 84"/><path class="mo-c"' + P + ' d="M22 54 L34 44 L44 49 L58 33 L68 40 L78 26"/><circle class="mo-d" cx="78" cy="26" r="2.5"/>',
    net: '<circle class="nt-n" cx="22" cy="68" r="8"/><circle class="nt-n n2" cx="78" cy="68" r="8"/><circle class="nt-n n3" cx="50" cy="22" r="8"/><path class="nt-l" d="M45 29 L27 61 M55 29 L73 61 M30 69 L70 68"/>',
    server: '<path d="M14 16 L86 15 L86 38 L14 39 Z M14 44 L86 43 L86 66 L14 67 Z M14 72 L86 71 L86 90 L14 91 Z"/><circle class="sv-l" cx="24" cy="27" r="2"/><circle class="sv-l l2" cx="24" cy="55" r="2"/><circle class="sv-l l3" cx="24" cy="81" r="2"/><path class="sv-m" d="M44 27 L76 27 M44 55 L76 55 M44 81 L76 81"/>',
    arrow: '<path class="ar-a"' + P + ' d="M10 74 Q30 14 62 28 Q86 40 70 62 Q58 74 50 58 Q46 42 82 24"/><path class="ar-h" d="M82 24 L68 25 M82 24 L78 38"/>',
    git: '<circle class="gt-n" cx="30" cy="20" r="7"/><circle class="gt-n n2" cx="30" cy="80" r="7"/><circle class="gt-n n3" cx="70" cy="40" r="7"/><path d="M30 27 L30 73"/><path class="gt-b"' + P + ' d="M30 62 C30 46 70 58 70 47"/>',
    cog: '<g class="cg-w"><path d="' + gear(50, 50, 40, 31, 8) + '"/></g><circle cx="50" cy="50" r="11"/>',
    phone: '<path d="M30 10 L70 10 Q74 10 74 14 L74 86 Q74 90 70 90 L30 90 Q26 90 26 86 L26 14 Q26 10 30 10 Z"/><path d="M44 16 L56 16"/><circle cx="50" cy="83" r="2"/><path class="ph-u u1"' + P + ' d="M34 30 L66 30 L66 48 L34 48 Z"/><path class="ph-u u2"' + P + ' d="M34 58 L62 58"/><path class="ph-u u3"' + P + ' d="M34 66 L54 66"/>',
    card: '<path d="M10 24 Q10 18 16 18 L84 18 Q90 18 90 24 L90 70 Q90 76 84 76 L16 76 Q10 76 10 70 Z"/><path d="M10 34 L90 34"/><path d="M20 50 h12 v9 h-12 z"/><path d="M44 66 L50 66 M56 66 L62 66 M68 66 L74 66"/><path class="cw w1" d="M62 46 Q66 50 62 54"/><path class="cw w2" d="M68 43 Q74 50 68 57"/><path class="cw w3" d="M74 40 Q82 50 74 60"/>',
    plane: '<g class="pl-g"><path d="M8 46 L92 10 L66 84 L48 58 Z"/><path d="M48 58 L92 10"/><path d="M48 58 L46 76 L58 68"/></g><path class="pl-t" d="M2 84 Q18 62 36 72"/>',
    pencil: '<g class="pn-g"><path d="M20 78 L26 60 L66 20 L80 34 L40 74 Z"/><path d="M60 26 L74 40"/><path d="M26 60 L40 74"/></g><path class="pn-w"' + P + ' d="M10 92 Q20 84 30 92 T50 92 T70 92 T90 92"/>'
  };

  // Placement per page. in = host element, l/r = side offset, t = top, s = size (px),
  // k = ambient motion (most are 'still'; their scene animation plays when they scroll into view),
  // sp = scroll parallax, rot = scroll rotation, tone: 'soft' = muted white, m = keep on mobile
  var CFG = {
    home: [
      { in: '.hero', d: 'laptop', l: '3%', t: '16%', s: 118, k: 'float', du: 13, sp: -0.08, rot: 4, m: 1 },
      { in: '.hero', d: 'code', r: '4%', t: '12%', s: 96, sp: 0.1, m: 1 },
      { in: '.hero', d: 'cursor', l: '2%', t: '34%', s: 46, trv: 1 },
      { in: '.hero', d: 'bulb', l: '8%', t: '64%', s: 88, sp: -0.06 },
      { in: '.hero', d: 'terminal', r: '6%', t: '56%', s: 120, k: 'float', du: 14, sp: 0.08 },
      { in: '.hero', d: 'git', l: '21%', t: '84%', s: 70, sp: -0.05, tone: 'soft' },
      { in: '#about', d: 'book', r: '1%', t: '5%', s: 112, sp: 0.1 },
      { in: '#about', d: 'mic', r: '7%', t: '80%', s: 80, sp: -0.1, tone: 'soft' },
      { in: '#build .section-head', d: 'db', l: '-38%', t: '-30%', s: 90, sp: 0.1 },
      { in: '#build .section-head', d: 'keyboard', r: '-40%', t: '-40%', s: 120, sp: -0.08, tone: 'soft' },
      { in: '#build', d: 'phone', l: '1%', t: '66%', s: 84, sp: 0.08 },
      { in: '#stack .section-head', d: 'html', l: '-32%', t: '-50%', s: 84, sp: 0.1 },
      { in: '#stack .section-head', d: 'css', r: '-34%', t: '-40%', s: 84, sp: -0.1 },
      { in: '#stack', d: 'cog', l: '4%', t: '74%', s: 90, k: 'still', sp: 0.06, tone: 'soft' },
      { in: '#stack', d: 'py', r: '5%', t: '70%', s: 92, sp: -0.07 },
      { in: '#stack', d: 'js', l: '17%', t: '80%', s: 68, sp: 0.05, tone: 'soft' },
      { in: '#work .section-head', d: 'monitor', l: '-40%', t: '-30%', s: 100, sp: -0.12 },
      { in: '#work .section-head', d: 'net', r: '-40%', t: '-20%', s: 92, sp: 0.1, tone: 'soft' },
      { in: '#work', d: 'card', r: '4%', t: '95%', s: 92, sp: 0.05 },
      { in: '#websetly', d: 'server', r: '3%', t: '6%', s: 86, sp: 0.08 },
      { in: '#websetly', d: 'plane', l: '4%', t: '10%', s: 90, sp: -0.08, tone: 'soft' },
      { in: '#cta', d: 'bulb', l: '4%', t: '12%', s: 100, sp: -0.08 },
      { in: '#cta', d: 'arrow', r: '4%', t: '8%', s: 104, sp: 0.1, rot: 6 }
    ],
    projects: [
      { in: '.page-head', d: 'laptop', l: '-3%', t: '34%', s: 110, sp: -0.1, m: 1 },
      { in: '.page-head', d: 'braces', r: '-2%', t: '26%', s: 90, sp: 0.1, m: 1 },
      { in: '.page-head', d: 'phone', r: '6%', t: '78%', s: 84, sp: 0.06, tone: 'soft' },
      { in: '.page-head', d: 'git', l: '6%', t: '82%', s: 70, sp: -0.06, tone: 'soft' }
    ],
    blog: [
      { in: '.page-head', d: 'book', l: '-3%', t: '30%', s: 110, sp: -0.1, m: 1 },
      { in: '.page-head', d: 'bulb', r: '-1%', t: '22%', s: 92, sp: 0.1, m: 1 },
      { in: '.page-head', d: 'pencil', l: '8%', t: '80%', s: 84, sp: 0.06, tone: 'soft' },
      { in: '.page-head', d: 'mic', r: '6%', t: '80%', s: 76, sp: -0.06 }
    ],
    post: [
      { in: '.post-head', d: 'code', l: '-6%', t: '24%', s: 96, sp: -0.1, m: 1 },
      { in: '.post-head', d: 'laptop', r: '-8%', t: '30%', s: 110, sp: 0.1, m: 1 },
      { in: '.post-head', d: 'pencil', r: '-13%', t: '66%', s: 80, sp: 0.06, tone: 'soft' }
    ],
    contact: [
      { in: '.page-head', d: 'laptop', l: '-3%', t: '34%', s: 110, sp: -0.1, m: 1 },
      { in: '.page-head', d: 'plane', r: '-1%', t: '26%', s: 100, sp: 0.1, m: 1 },
      { in: '.page-head', d: 'cursor', r: '12%', t: '84%', s: 42, tone: 'soft' }
    ],
    thanks: [
      { in: '.page-head', d: 'bulb', l: '-1%', t: '34%', s: 96, sp: -0.08, m: 1 },
      { in: '.page-head', d: 'arrow', r: '0%', t: '30%', s: 96, sp: 0.08, m: 1 }
    ]
  };

  var page = document.body.getAttribute('data-page');
  var list = CFG[page] || [];
  var vh = window.innerHeight, items = [], lines = [], H = 0, W = 0;

  // Shared "hand-drawn wobble" filter for the outlines
  var defs = document.createElement('div');
  defs.setAttribute('aria-hidden', 'true');
  defs.style.cssText = 'position:absolute;width:0;height:0;overflow:hidden';
  defs.innerHTML = '<svg width="0" height="0"><filter id="rough" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency="0.03" numOctaves="2" seed="4" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="2.6"/></filter><filter id="rough-s" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency="0.06" numOctaves="2" seed="2" result="m"/><feDisplacementMap in="SourceGraphic" in2="m" scale="1.6"/></filter></svg>';
  document.body.appendChild(defs);

  list.forEach(function (c) {
    var host = document.querySelector(c.in);
    if (!host || !D[c.d]) return;
    host.classList.add('has-doodles');
    var el = document.createElement('div');
    el.className = 'doodle' + (c.tone === 'soft' ? ' is-soft' : '') + (c.m ? ' m' : '');
    el.setAttribute('aria-hidden', 'true');
    el.style.setProperty('--s', c.s + 'px'); el.style.setProperty('--sw', (150 / c.s).toFixed(2));
    if (c.l != null) el.style.left = c.l;
    if (c.r != null) el.style.right = c.r;
    el.style.top = c.t;
    var inn = document.createElement('div');
    inn.className = 'doodle-in a-' + (c.k || 'still');
    inn.style.animationDuration = (c.du || 9) + 's';
    inn.style.animationDelay = (-Math.random() * 6).toFixed(1) + 's';
    inn.innerHTML = '<svg viewBox="0 0 100 100" focusable="false">' + D[c.d] + '</svg>';
    el.appendChild(inn); host.appendChild(el);
    items.push({ el: el, host: host, sp: c.sp || 0, rot: c.rot || 0, trv: !!c.trv, cy: 0 });
  });

  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { e.target.classList.toggle('is-on', e.isIntersecting); });
    }, { threshold: 0.25 });
    items.forEach(function (it) { io.observe(it.el); });
  }

  // ----- Sketch lines that draw themselves down the page edges as you scroll -----
  var svgNS = 'http://www.w3.org/2000/svg', sk = null;
  function rng(seed) { return function () { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; }; }
  function gen(side, seed) {
    var g = (W - Math.min(W, 1200)) / 2;
    var a = Math.max(10, Math.min(26, g * 0.4));
    var cx = side === 'L' ? Math.max(a + 10, g * 0.5) : W - Math.max(a + 10, g * 0.5);
    var dir = side === 'L' ? 1 : -1, y = side === 'L' ? 140 : 420, r = rng(seed), pts = [], i = 0;
    function P(x, yy) { pts.push(x.toFixed(1) + ' ' + yy.toFixed(1)); }
    P(cx, y);
    while (y < H - 340) {
      var mode = i++ % 3, t, y0 = y;
      if (mode === 0) {                      // loop-the-loop
        var n = 2 + Math.floor(r() * 2), R = a * 1.25, c = a * 1.0;
        for (t = 0.3; t <= n * 6.2832; t += 0.3) P(cx + dir * R * Math.sin(t), y0 + c * t + R * (1 - Math.cos(t)));
        y = y0 + c * n * 6.2832;
        P(cx, y);
      } else if (mode === 1) {               // lazy wave
        for (t = 0.2; t <= 3 * Math.PI; t += 0.2) P(cx + dir * a * Math.sin(t), y0 + t * 30);
        y = y0 + 3 * Math.PI * 30; P(cx, y);
      } else {                               // sharp zigzag
        for (var k = 1; k <= 8; k++) P(cx + (k % 2 ? dir * a : -dir * a * 0.4), y0 + k * 30);
        y = y0 + 8 * 30; P(cx, y);
      }
    }
    P(cx - 9, y - 16); P(cx, y); P(cx + 9, y - 16);   // arrow tip
    return 'M' + pts.join(' L');
  }
  function build() {
    if (sk) { sk.remove(); sk = null; lines = []; }
    if (window.innerWidth < 1000) return;
    W = document.documentElement.clientWidth;
    H = Math.max(document.body.scrollHeight, document.documentElement.scrollHeight);
    sk = document.createElementNS(svgNS, 'svg');
    sk.setAttribute('class', 'sketch'); sk.setAttribute('aria-hidden', 'true');
    sk.setAttribute('width', W); sk.setAttribute('height', H); sk.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
    ['L', 'R'].forEach(function (side, n) {
      var p = document.createElementNS(svgNS, 'path');
      p.setAttribute('d', gen(side, 7 + n * 13)); p.setAttribute('pathLength', '1');
      p.setAttribute('class', 'sk');
      sk.appendChild(p); lines.push({ p: p, lead: n ? 0.45 : 0.9 });
    });
    document.body.appendChild(sk);
  }

  function measure() {
    vh = window.innerHeight;
    items.forEach(function (it) {
      var op = it.el.offsetParent || it.host;
      it.cy = op.getBoundingClientRect().top + window.scrollY + it.el.offsetTop + it.el.offsetHeight / 2;
    });
  }
  function bez(t, a, b, c, d) { var u = 1 - t; return u * u * u * a + 3 * u * u * t * b + 3 * u * t * t * c + t * t * t * d; }
  function clamp(v, a, b) { return Math.min(b, Math.max(a, v)); }

  var raf = 0;
  function frame() {
    raf = 0;
    var y = window.scrollY;
    items.forEach(function (it) {
      var dy = y + vh / 2 - it.cy;
      if (Math.abs(dy) > vh * 1.8) return;
      if (it.trv) {                          // travels along a curve as you scroll
        var p = clamp(y / (vh * 1.1), 0, 1);
        var x = bez(p, 0, 70, -40, 36), yy = bez(p, 0, 170, 340, 520);
        it.el.style.transform = 'translate3d(' + x.toFixed(1) + 'px,' + yy.toFixed(1) + 'px,0) rotate(' + (-12 + p * 24).toFixed(1) + 'deg)';
      } else {
        it.el.style.transform = 'translate3d(0,' + (dy * it.sp).toFixed(1) + 'px,0) rotate(' + (it.rot * dy / vh).toFixed(2) + 'deg)';
      }
    });
    lines.forEach(function (l) {
      var p = clamp((y + vh * l.lead) / H, 0, 1);
      l.p.style.strokeDashoffset = (1 - p).toFixed(4);
    });
  }
  function ask() { if (!raf) raf = requestAnimationFrame(frame); }

  function init() { build(); measure(); if (reduce) { lines.forEach(function (l) { l.p.style.strokeDashoffset = 0; }); return; } frame(); }
  init();
  if (!reduce) window.addEventListener('scroll', ask, { passive: true });
  var rt; function relayout() { clearTimeout(rt); rt = setTimeout(function () { build(); measure(); ask(); }, 200); }
  window.addEventListener('resize', relayout);
  window.addEventListener('load', relayout);
  if ('ResizeObserver' in window) new ResizeObserver(relayout).observe(document.body);
})();
