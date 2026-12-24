/* Holiday look. js/a.js loads this file only while the season is on, so it costs nothing the rest of the year.
   Decoration only: no layout shift, no clicks caught, and nothing moves for visitors who ask for reduced motion. */
(function () {
  var d = document, w = window, ny = w.__holiday === 'ny', now = new Date();
  var still = w.matchMedia && w.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var top = d.querySelector('.top'), brand = d.querySelector('.brand');
  if (!top) return;

  /* lights on the header */
  function tile(a, b, wire) {
    var s = '<svg xmlns="http://www.w3.org/2000/svg" width="96" height="26">' +
      (wire ? '<path d="M0 1Q24 15 48 1T96 1" fill="none" stroke="#3b4650" stroke-width="1.5"/><path d="M48 1Q72 15 96 1" fill="none" stroke="#3b4650" stroke-width="1.5"/>' : '') +
      [[a, wire ? 12 : 36], [b, wire ? 60 : 84]].map(function (c) {
        return '<circle cx="' + c[1] + '" cy="15" r="7.5" fill="' + c[0] + '" opacity=".28"/><rect x="' + (c[1] - 2) + '" y="6" width="4" height="4" fill="#3b4650"/><ellipse cx="' + c[1] + '" cy="14.5" rx="3.6" ry="5" fill="' + c[0] + '"/>';
      }).join('') + '</svg>';
    return 'url("data:image/svg+xml,' + encodeURIComponent(s) + '")';
  }
  var css = '.top{position:relative;z-index:19}' +
    '.hl{position:absolute;left:0;right:0;top:100%;height:26px;overflow:hidden;pointer-events:none}' +
    '.hl i{position:absolute;inset:0;background-repeat:repeat-x}' +
    '.hl i:first-child{background-image:' + (ny ? tile('#ffc21a', '#ffffff', 1) : tile('#ff4d4d', '#ffc21a', 1)) + '}' +
    '.hl i:last-child{background-image:' + (ny ? tile('#ffe08a', '#9ecbff', 0) : tile('#3ee08a', '#5bb0ff', 0)) + '}' +
    '.brand{position:relative}.hh{position:absolute;left:-4px;top:' + (ny ? -10 : -12) + 'px;width:46px;height:30px;overflow:visible;pointer-events:none}' +
    '.hs{position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:15}' +
    '.hm{position:fixed;left:50%;bottom:calc(88px + env(safe-area-inset-bottom));z-index:29;width:max-content;max-width:calc(100vw - 32px);box-sizing:border-box;padding:12px 20px;border-radius:18px;background:#101418;color:#f1f3f2;border:2px solid #ffc21a;font-weight:700;font-size:16px;line-height:1.35;text-align:center;pointer-events:none;opacity:0;transform:translate(-50%,16px);transition:opacity .5s,transform .5s}' +
    '.hm.on{opacity:1;transform:translate(-50%,0)}' +
    (still ? '.hm{transition:none}' : '.hl i{animation:hb 2.4s ease-in-out infinite alternate}.hl i:last-child{animation-delay:-2.4s}@keyframes hb{from{opacity:1}to{opacity:.45}}') +
    '@media print{.hl,.hh,.hs,.hm{display:none}}';
  var st = d.createElement('style');
  st.textContent = css;
  d.head.appendChild(st);
  var l = d.createElement('div');
  l.className = 'hl';
  l.setAttribute('aria-hidden', 'true');
  l.innerHTML = '<i></i><i></i>';
  top.appendChild(l);

  /* a hat on the logo */
  if (brand) {
    var t = d.createElement('span');
    t.setAttribute('aria-hidden', 'true');
    /* drawn on a 46 x 30 box centred over the 38px logo; the brim lies along the logo's top edge */
    t.innerHTML = ny
      ? '<svg class="hh" viewBox="0 0 46 30"><path d="M23 1 32 25H14z" fill="#5bb0ff"/><path d="M20.400 8h5.200l1.500 4h-8.200zM17.400 16h11.200l1.500 4H15.900z" fill="#ffc21a"/><rect x="12" y="23" width="22" height="4" rx="2" fill="#fff"/><circle cx="23" cy="2" r="3.500" fill="#ff4d4d"/></svg>'
      : '<svg class="hh" viewBox="0 0 46 30"><path d="M7 23C8 10 15 1 25 1c8 0 14 5 16 14-3-3-5-4-7-4 3 3 5 7 5 12z" fill="#e02d2d"/><path d="M34 11c-2-2-5-3-8-3 4 2 7 7 8 15h5c0-5-2-9-5-12z" fill="#b81f1f"/><rect x="3" y="20" width="40" height="8" rx="4" fill="#fff"/><circle cx="41" cy="16" r="4" fill="#fff"/></svg>';
    brand.appendChild(t);
  }

  /* a short greeting on the home page, for people who just arrived */
  if (d.getElementById('railIn') && d.referrer.indexOf(location.origin + '/') !== 0) {
    var day = now.getMonth() === 11 ? now.getDate() : 0;
    var m = d.createElement('div');
    m.className = 'hm';
    m.setAttribute('role', 'status');
    d.body.appendChild(m);
    setTimeout(function () {
      m.textContent = (ny ? 'Happy New Year!' : day > 25 ? 'Happy holidays!' : 'Merry Christmas!') + ' Thanks for playing my games. Sean';
      m.classList.add('on');
    }, 1800);
    setTimeout(function () { m.classList.remove('on'); }, 8300);
    setTimeout(function () { m.remove(); }, 9000);
  }

  /* snow (Christmas) or confetti and fireworks (New Year) on the home and game pages; scrolling stirs it up */
  if (still || !d.querySelector('.chapter')) return;
  var c = d.createElement('canvas'), x = c.getContext('2d');
  if (!x) return;
  c.className = 'hs';
  c.setAttribute('aria-hidden', 'true');
  d.body.appendChild(c);
  var W, H, P = [], S = [], wind = 0, lastY = w.scrollY, last = 0, raf = 0, nextBoom = 0;
  var gold = ['#ffc21a', '#ffffff', '#5bb0ff', '#ff6b6b', '#3ee08a'];
  function size() { W = c.width = w.innerWidth; H = c.height = w.innerHeight; }
  function make(y) {
    var z = Math.random();
    return { x: Math.random() * W, y: y, r: 1.2 + z * 2.4, v: 18 + z * 34, a: .4 + z * .45, p: Math.random() * 6.3, c: gold[Math.random() * 5 | 0] };
  }
  function boom(px, py) {
    var col = gold[Math.random() * 5 | 0];
    for (var i = 0; i < 26; i++) {
      var g = i / 26 * 6.283, s = 70 + Math.random() * 90;
      S.push({ x: px, y: py, vx: Math.cos(g) * s, vy: Math.sin(g) * s, t: 1.1, c: i % 4 ? col : '#ffffff' });
    }
  }
  function frame(t) {
    raf = w.requestAnimationFrame(frame);
    if (t - last < 30) return; /* about 30 frames a second is plenty */
    var k = Math.min((t - last) / 1000, .06), i, p;
    last = t;
    wind *= .93;
    x.clearRect(0, 0, W, H);
    for (i = 0; i < P.length; i++) {
      p = P[i];
      p.p += k * 1.6;
      p.y += (p.v - wind * p.r * .5) * k;
      p.x += (Math.sin(p.p) * 14 + wind * Math.cos(p.p) * .35) * k;
      if (p.y > H + 6) { P[i] = make(-6); continue; }
      if (p.y < -12) p.y = H + 4;
      if (p.x < -8) p.x = W + 6; else if (p.x > W + 8) p.x = -6;
      x.globalAlpha = p.a;
      if (ny) {
        x.fillStyle = p.c;
        x.fillRect(p.x, p.y, p.r * 2, p.r * 2 * Math.abs(Math.sin(p.p * 1.7)) + .6);
      } else {
        x.fillStyle = '#ffffff';
        x.beginPath(); x.arc(p.x, p.y, p.r, 0, 6.283); x.fill();
      }
    }
    for (i = S.length; i--;) {
      p = S[i];
      p.t -= k;
      if (p.t <= 0) { S.splice(i, 1); continue; }
      p.vx *= .97; p.vy = p.vy * .97 + 60 * k;
      p.x += p.vx * k; p.y += p.vy * k;
      x.globalAlpha = Math.min(1, p.t);
      x.fillStyle = p.c;
      x.fillRect(p.x - 1.5, p.y - 1.5, 3, 3);
    }
  }
  function go() { if (!raf && !d.hidden) { last = w.performance.now(); raf = w.requestAnimationFrame(frame); } }
  function start() {
    size();
    for (var i = 0, n = W < 720 ? 26 : 56; i < n; i++) P.push(make(Math.random() * H));
    if (ny) boom(W * .7, H * .3);
    go();
  }
  w.addEventListener('resize', size);
  w.addEventListener('scroll', function () {
    var y = w.scrollY, t = Date.now();
    wind = Math.max(-260, Math.min(260, wind + (y - lastY) * .9));
    if (ny && Math.abs(y - lastY) > 4 && t > nextBoom) {
      nextBoom = t + 900;
      boom(W * (.15 + Math.random() * .7), H * (.18 + Math.random() * .35));
    }
    lastY = y;
  }, { passive: true });
  d.addEventListener('visibilitychange', function () {
    if (d.hidden) { w.cancelAnimationFrame(raf); raf = 0; } else go();
  });
  if (d.readyState === 'complete') setTimeout(start, 400); else w.addEventListener('load', function () { setTimeout(start, 400); });
})();
