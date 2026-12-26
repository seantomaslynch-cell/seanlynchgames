/* Gameplay clip on the game pages. The video file loads only when it is about to be seen, plays without
   sound while on screen, and stops off screen. People who ask for less motion or less data press Play. */
(function () {
  var d = document, w = window, v = d.querySelector('.clip video'), b = d.querySelector('.clip-b');
  if (!v || !b) return;
  v.removeAttribute('controls'); v.muted = true; b.hidden = false;
  var calm = (w.matchMedia && w.matchMedia('(prefers-reduced-motion: reduce)').matches) || (navigator.connection && navigator.connection.saveData);
  var hold = !!calm; // true once the visitor has paused it, or never wanted it to start
  function show() { b.setAttribute('aria-label', v.paused ? b.dataset.play : b.dataset.pause); b.classList.toggle('on', !v.paused); }
  function play() { var p = v.play(); if (p && p.catch) p.catch(show); }
  b.addEventListener('click', function () { if (v.paused) { hold = false; play(); } else { hold = true; v.pause(); } });
  v.addEventListener('play', show); v.addEventListener('pause', show); show();
  if (!('IntersectionObserver' in w)) return;
  new IntersectionObserver(function (es) {
    var on = es[es.length - 1].intersectionRatio >= .45;
    if (on && !hold && v.paused) play(); else if (!on && !v.paused) v.pause();
  }, { threshold: [0, .45] }).observe(v);
})();
