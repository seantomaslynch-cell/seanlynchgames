/* Playable demos. Every choice is a <details>, so the page already works without this file.
   This adds the matching gameplay clip, one open answer at a time, replay, share and simple counts. */
(function () {
  var d = document, w = window, seen = {};
  var calm = w.matchMedia && w.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var data = navigator.connection && navigator.connection.saveData;
  /* a.js turns these into cookieless events. Each one counts once per page view. */
  function count(name, demo, choice) {
    var k = name + demo + (choice || '');
    if (seen[k]) return; seen[k] = 1;
    d.dispatchEvent(new CustomEvent('slg', { detail: { name: name, demo: demo, choice: choice || '', first: name === 'play_choice' && !seen['f' + demo] } }));
    if (name === 'play_choice') seen['f' + demo] = 1;
  }
  [].forEach.call(d.querySelectorAll('[data-demo]'), function (box) {
    var demo = box.dataset.demo, all = [].slice.call(box.querySelectorAll('.ch2 details')), frame = box.querySelector('.gs-v'), v = null;
    var tools = box.querySelector('.play-b'), again = box.querySelector('[data-again]'), share = box.querySelector('[data-share]');
    /* the explanation would give the answer away, so it waits for a choice */
    var after = [].slice.call(box.querySelectorAll('[data-after]'));
    after.forEach(function (x) { x.hidden = true; });
    function clip(dt) {
      if (!frame || !dt.dataset.clip) return;
      if (!v) {
        v = d.createElement('video');
        v.addEventListener('error', function () { still(); });
        v.muted = true; v.playsInline = true; v.preload = 'auto'; v.setAttribute('playsinline', '');
        frame.appendChild(v);
      }
      v.hidden = false;
      v.setAttribute('aria-label', dt.dataset.alt || '');
      v.poster = calm || data ? dt.dataset.clip + '.webp' : frame.querySelector('img').currentSrc;
      v.src = dt.dataset.clip + '.mp4';
      v.preload = calm || data ? 'none' : 'auto';
      v.controls = !!(calm || data);
      if (!calm && !data) run();
    }
    /* no video on this device or connection: show the last picture of the run instead */
    function still() { var o = all.filter(function (x) { return x.open; })[0]; if (o && v) { v.removeAttribute('src'); v.load(); v.controls = false; v.poster = o.dataset.clip + '.webp'; } }
    function run() { v.currentTime = 0; var p = v.play(); if (p && p.catch) p.catch(function () { v.controls = true; }); }
    all.forEach(function (dt) {
      dt.addEventListener('toggle', function () {
        if (!dt.open) return;
        all.forEach(function (o) { if (o !== dt) o.open = false; });
        if (tools) tools.hidden = false;
        after.forEach(function (x) { x.hidden = false; });
        count('play_choice', demo, dt.dataset.choice);
        clip(dt);
        /* on a phone the picture sits above the buttons: bring it back into view so the outcome is not missed */
        if (frame && frame.getBoundingClientRect().top < 0) frame.scrollIntoView({ block: 'start', behavior: calm ? 'auto' : 'smooth' });
        if ('IntersectionObserver' in w) new IntersectionObserver(function (es, o) { if (es[es.length - 1].isIntersecting) { count('play_result', demo, dt.dataset.choice); o.disconnect(); } }, { threshold: .1 }).observe(dt.querySelector('.r'));
      });
    });
    if (again) again.addEventListener('click', function () {
      all.forEach(function (o) { o.open = false; });
      if (v) { v.pause(); v.hidden = true; }
      tools.hidden = true;
      all[0].querySelector('summary').focus({ preventScroll: true });
      if (box.getBoundingClientRect().top < 0) box.scrollIntoView({ block: 'start', behavior: calm ? 'auto' : 'smooth' });
    });
    if (share) share.addEventListener('click', function () {
      var url = 'https://seanlynchgames.com' + share.dataset.share, t = share.dataset.text;
      function done(s) { share.textContent = s; setTimeout(function () { share.textContent = 'Share this one'; }, 2500); }
      if (navigator.share) { navigator.share({ title: t, url: url }).catch(function () {}); return; }
      if (navigator.clipboard) navigator.clipboard.writeText(url).then(function () { done('Link copied'); }, function () { done(url); });
      else done(url);
    });
    if ('IntersectionObserver' in w) new IntersectionObserver(function (es, o) { if (es[es.length - 1].isIntersecting) { count('play_seen', demo); o.disconnect(); } }, { threshold: .4 }).observe(all[0].parentNode);
  });
})();
