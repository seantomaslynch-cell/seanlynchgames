/* One "Get the game" button at the bottom of the screen on phones, for guides and articles.
   Built from the first download box on the page. It hides while a download box is in view. */
(function () {
  var d = document, box = d.querySelector('.dlbox'), ua = navigator.userAgent || '';
  if (!box || d.querySelector('.bar') || !('IntersectionObserver' in window)) return;
  var links = [].slice.call(box.querySelectorAll('a.dl-a'));
  var mine = links.filter(function (a) { return (/Android/.test(ua) ? /play\.google/ : /iPhone|iPad|iPod/.test(ua) ? /apps\.apple/ : /./).test(a.href); });
  if (!mine.length) return;
  var bar = d.createElement('div'), name = box.querySelector('.dl-t b').textContent, img = box.querySelector('img');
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
    n.href = a.href.replace(/([?&]ct=)[\w-]+/, '$1site-bar').replace(/utm_medium%3D[\w-]+/i, 'utm_medium%3Dbar');
    n.textContent = mine.length === 1 ? (es ? 'Descargar' : 'Download') : a.textContent;
    bar.appendChild(n);
  });
  d.body.appendChild(bar);
  var seen = [];
  var io = new IntersectionObserver(function (es2) {
    es2.forEach(function (e) {
      var k = seen.indexOf(e.target);
      if (e.isIntersecting && k < 0) seen.push(e.target);
      if (!e.isIntersecting && k >= 0) seen.splice(k, 1);
    });
    var hide = seen.length > 0;
    bar.classList.toggle('off', hide);
    bar.inert = hide;
  });
  [].slice.call(d.querySelectorAll('.dlbox,.site-foot')).forEach(function (n) { io.observe(n); });
})();
