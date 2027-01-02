/* One "Get the game" button at the bottom of the screen on phones, for guides, articles and game pages.
   Built from the first download box, or from the store buttons of a game page. It hides only while store buttons are fully on screen, so a cut-off button never leaves a phone without one. */
(function () {
  var d = document, box = d.querySelector('.dlbox') || d.querySelector('.getrow'), ua = navigator.userAgent || '';
  if (!box || d.querySelector('.bar') || !('IntersectionObserver' in window)) return;
  var links = [].slice.call(box.querySelectorAll('a.dl-a,a.store'));
  var mine = links.filter(function (a) { return (/Android/.test(ua) ? /play\.google/ : /iPhone|iPad|iPod/.test(ua) ? /apps\.apple/ : /./).test(a.href); });
  if (!mine.length) return;
  var bar = d.createElement('div'), t = box.querySelector('.dl-t b') || d.querySelector('h1').firstChild;
  var name = t.textContent.trim(), img = box.querySelector('.dl-t') ? box.querySelector('img') : d.querySelector('.appicon');
  if (!img) return;
  var es = d.documentElement.lang.indexOf('es') === 0;
  bar.className = 'getbar off';
  bar.setAttribute('role', 'region');
  bar.setAttribute('aria-label', (es ? 'Descargar ' : 'Get ') + name);
  var i = d.createElement('img'), b = d.createElement('b');
  i.src = img.src; i.alt = ''; i.width = i.height = 40;
  b.textContent = name;
  bar.appendChild(i); bar.appendChild(b);
  mine.forEach(function (a) {
    var n = d.createElement('a');
    n.className = 'dl-a';
    n.rel = 'noopener';
    n.href = a.href.replace(/([?&]ct=)[\w-]+/, '$1site-bar').replace(/utm_medium%3D[\w-]+(%26utm_campaign%3D[\w-]+)?/i, 'utm_medium%3Dbar%26utm_campaign%3Dsite-bar');
    n.textContent = mine.length === 1 ? (es ? 'Descargar' : 'Download') : /play\.google/.test(a.href) ? 'Google Play' : 'App Store';
    bar.appendChild(n);
  });
  d.body.appendChild(bar);
  var seen = [];
  var io = new IntersectionObserver(function (es2) {
    es2.forEach(function (e) {
      var k = seen.indexOf(e.target);
      var on = e.target.className === 'site-foot' ? e.isIntersecting : e.intersectionRatio >= .99;
      if (on && k < 0) seen.push(e.target);
      if (!on && k >= 0) seen.splice(k, 1);
    });
    var hide = seen.length > 0;
    bar.classList.toggle('off', hide);
    bar.inert = hide;
  }, { threshold: [0, .99] });
  [].slice.call(d.querySelectorAll('.dl-b,.getrow .stores,.site-foot')).forEach(function (n) { io.observe(n); });
})();
