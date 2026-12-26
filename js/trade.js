/* NFL draft pick trade value calculator. Two public charts, picks 1 to 262.
   MODERN: Rich Hill chart as listed in nflverse/nfldata (pick 64 there is below pick 65, so it is set equal to 65).
   CLASSIC: Jimmy Johnson chart, which stops at pick 224.
   Future picks: valued as the middle of the round one lower for each year of waiting. */
(function () {
  var MODERN = [1000, 717.17, 514.33, 490.52, 467.81, 446.15, 425.5, 405.8, 387.01, 369.09, 357.62, 346.51, 335.74, 325.31, 315.2, 305.41, 295.92, 286.72, 277.81, 269.18, 260.82, 252.71, 244.86, 237.25, 229.88, 222.74, 215.81, 209.11, 202.61, 196.31, 190.21, 184.3, 179.54, 174.89, 170.37, 165.97, 161.67, 157.49, 153.42, 149.45, 145.59, 141.82, 138.15, 134.58, 131.1, 127.71, 124.41, 121.19, 118.06, 115, 112.03, 109.13, 106.31, 103.56, 100.88, 98.27, 95.73, 93.26, 90.84, 88.49, 86.21, 83.98, 81.81, 77.95, 77.95, 76.25, 74.59, 72.97, 71.38, 69.82, 68.3, 66.81, 65.36, 63.93, 62.54, 61.18, 59.85, 58.54, 57.27, 56.02, 54.8, 53.6, 52.44, 51.29, 50.18, 49.08, 48.01, 46.97, 45.94, 44.94, 43.96, 43.01, 42.07, 41.15, 40.26, 39.38, 38.52, 37.68, 36.86, 36.06, 35.26, 34.49, 33.73, 32.98, 32.26, 31.55, 30.85, 30.17, 29.51, 28.86, 28.22, 27.6, 27, 26.4, 25.82, 25.25, 24.7, 24.15, 23.62, 23.41, 22.59, 22.09, 21.61, 21.13, 20.67, 20.21, 19.77, 19.33, 18.91, 18.49, 18.08, 17.68, 17.29, 16.91, 16.54, 16.18, 15.82, 15.47, 15.13, 14.8, 14.47, 14.15, 13.84, 13.54, 13.24, 12.95, 12.66, 12.38, 12.11, 11.85, 11.58, 11.33, 11.08, 10.84, 10.6, 10.36, 10.14, 9.91, 9.69, 9.48, 9.27, 9.07, 8.87, 8.67, 8.48, 8.3, 8.11, 7.93, 7.76, 7.59, 7.42, 7.26, 7.1, 6.94, 6.79, 6.64, 6.49, 6.35, 6.21, 6.07, 5.94, 5.81, 5.68, 5.56, 5.43, 5.31, 5.2, 5.08, 4.97, 4.86, 4.75, 4.65, 4.55, 4.45, 4.35, 4.25, 4.16, 4.07, 3.98, 3.89, 3.81, 3.72, 3.64, 3.56, 3.48, 3.4, 3.33, 3.26, 3.18, 3.11, 3.05, 2.98, 2.91, 2.85, 2.79, 2.73, 2.67, 2.61, 2.55, 2.49, 2.44, 2.38, 2.33, 2.28, 2.23, 2.18, 2.13, 2.09, 2.04, 2, 1.95, 1.91, 1.87, 1.83, 1.79, 1.75, 1.71, 1.67, 1.63, 1.6, 1.56, 1.53, 1.49, 1.46, 1.43, 1.4, 1.37, 1.34, 1.31, 1.28, 1.25, 1.22, 1.2, 1.17, 1.14, 1.12, 1.1, 1.08, 1.06, 1.04, 1.02, 1],
    CLASSIC = [3000, 2600, 2200, 1800, 1700, 1600, 1500, 1400, 1350, 1300, 1250, 1200, 1150, 1100, 1050, 1000, 950, 900, 875, 850, 800, 780, 760, 740, 720, 700, 680, 660, 640, 620, 600, 590, 580, 560, 550, 540, 530, 520, 510, 500, 490, 480, 470, 460, 450, 440, 430, 420, 410, 400, 390, 380, 370, 360, 350, 340, 330, 320, 310, 300, 292, 284, 276, 270, 265, 260, 255, 250, 245, 240, 235, 230, 225, 220, 215, 210, 205, 200, 195, 190, 185, 180, 175, 170, 165, 160, 155, 150, 145, 140, 136, 132, 128, 124, 120, 116, 112, 108, 104, 100, 96, 92, 88, 86, 84, 82, 80, 78, 76, 74, 72, 70, 68, 66, 64, 62, 60, 58, 56, 54, 52, 50, 49, 48, 47, 46, 45, 44, 43, 42, 41, 40, 40, 39, 39, 38, 38, 37, 37, 36, 36, 35, 35, 34, 34, 33, 33, 32, 32, 31, 31, 31, 30, 30, 29, 29, 29, 28, 28, 27, 27, 27, 26, 26, 25, 25, 25, 24, 24, 23, 23, 23, 22, 22, 21, 21, 21, 20, 20, 19, 19, 19, 18, 18, 17, 17, 17, 16, 16, 15, 15, 15, 14, 14, 13, 13, 13, 12, 12, 11, 11, 11, 10, 10, 9, 9, 9, 8, 8, 7, 7, 7, 6, 6, 5, 5, 5, 4, 4, 3, 3, 3, 2, 2];
  while (CLASSIC.length < MODERN.length) CLASSIC.push(0);
  var MAX = MODERN.length, SIDE_MAX = 12, NTH = ['', '1st', '2nd', '3rd', '4th', '5th', '6th', '7th'];
  function slot(id) { /* "20" = pick 20, "n1" = next year's round 1, "t1" = the year after */
    var m = /^([nt])([1-7])$/.exec(id);
    if (m) return Math.min((+m[2] - 1 + (m[1] === 'n' ? 1 : 2)) * 32 + 16, MAX);
    return /^[1-9]\d{0,2}$/.test(id) && +id <= MAX ? +id : 0;
  }
  function value(id) { var s = slot(id); return s ? { modern: MODERN[s - 1], classic: CLASSIC[s - 1] } : null; }
  function total(ids) { var t = { modern: 0, classic: 0 }; ids.forEach(function (i) { var v = value(i); t.modern += v.modern; t.classic += v.classic; }); return t; }
  function nearest(points, chart) { var best = 1, k; for (k = 1; k <= chart.length; k++) if (chart[k - 1] > 0 && Math.abs(chart[k - 1] - points) < Math.abs(chart[best - 1] - points)) best = k; return best; }
  function judge(give, get, key) {
    var a = total(give)[key], b = total(get)[key], d = b - a, top = Math.max(a, b);
    return { give: a, get: b, diff: d, even: top > 0 && Math.abs(d) / top <= 0.05, pick: nearest(Math.abs(d), key === 'modern' ? MODERN : CLASSIC) };
  }
  window.slgTrade = { value: value, judge: judge };
  var root = document.getElementById('tc'); if (!root) return;
  var now = new Date(), year = now.getFullYear() + (now.getMonth() >= 4 ? 1 : 0); /* the next draft, held in late April */
  var S = { give: [], get: [] }, say = root.querySelector('.tc-say'), res = root.querySelector('.tc-res'), copy = root.querySelector('.tc-copy'), clear = root.querySelector('.tc-clear'), err = root.querySelector('.tc-err');
  function el(tag, cls, txt) { var x = document.createElement(tag); if (cls) x.className = cls; if (txt != null) x.textContent = txt; return x; }
  function fmt(n) { return (n >= 100 || n === Math.round(n) ? Math.round(n) : n.toFixed(1)).toLocaleString('en-US'); }
  function label(id) { return /^\d/.test(id) ? 'Pick ' + id : (year + (id[0] === 'n' ? 1 : 2)) + ' ' + NTH[+id[1]] + '-round pick'; }
  function add(side, id) {
    err.textContent = '';
    if (!value(id)) { err.textContent = 'Type a pick from 1 to ' + MAX + '.'; return false; }
    if (/^\d/.test(id) && (S.give.indexOf(id) > -1 || S.get.indexOf(id) > -1)) { err.textContent = 'Pick ' + id + ' is already in this trade.'; return false; }
    if (S[side].length >= SIDE_MAX) { err.textContent = 'That side is full. Remove a pick first.'; return false; }
    S[side].push(id); return true;
  }
  function line(name, r) {
    var li = el('li'), w = el('b', '', name), t = el('span');
    t.textContent = 'You give ' + fmt(r.give) + ', you get ' + fmt(r.get) + '. ' + (r.diff === 0 ? 'Dead even.' : (r.even ? 'Close to even, ' : '') + (r.diff > 0 ? 'you' : 'they') + ' come out ' + fmt(Math.abs(r.diff)) + ' ahead, about the value of pick ' + r.pick + '.');
    if (r.even && r.diff) t.textContent = t.textContent.replace('Close to even, they', 'Close to even. They').replace('Close to even, you', 'Close to even. You');
    else if (r.diff) t.textContent = t.textContent.replace('. you ', '. You ').replace('. they ', '. They ');
    li.appendChild(w); li.appendChild(t); return li;
  }
  function verdict(m, c) {
    if (m.even && c.even) return 'Fair trade. Both charts call it close to even.';
    if (!m.even && !c.even && (m.diff > 0) === (c.diff > 0)) return m.diff > 0 ? 'You win this trade on both charts.' : 'You lose this trade on both charts.';
    if (m.even || c.even) { var x = m.even ? c : m; return 'Close call. One chart says even, the other likes ' + (x.diff > 0 ? 'your side.' : 'their side.'); }
    return 'The charts disagree on this one.';
  }
  function render() {
    ['give', 'get'].forEach(function (side) {
      var ul = root.querySelector('.tc-' + side + ' .tc-list'); ul.textContent = '';
      S[side].forEach(function (id, k) {
        var li = el('li'), b = el('button', 'tc-x', '×'), v = value(id);
        li.appendChild(el('span', '', label(id))); li.appendChild(el('small', '', 'Modern ' + fmt(v.modern)));
        b.type = 'button'; b.setAttribute('aria-label', 'Remove ' + label(id));
        b.addEventListener('click', function () { S[side].splice(k, 1); err.textContent = ''; render(); root.querySelector('.tc-' + side + ' input').focus({ preventScroll: true }); });
        li.appendChild(b); ul.appendChild(li);
      });
    });
    var ready = S.give.length && S.get.length; res.textContent = ''; copy.hidden = !ready; copy.textContent = 'Copy this trade'; clear.hidden = !(S.give.length || S.get.length);
    if (ready) { var m = judge(S.give, S.get, 'modern'), c = judge(S.give, S.get, 'classic'); say.textContent = verdict(m, c); res.appendChild(line('Modern chart', m)); res.appendChild(line('Classic chart', c)); }
    else say.textContent = S.give.length || S.get.length ? 'Now add a pick to the other side.' : 'Add at least one pick to each side.';
  }
  ['give', 'get'].forEach(function (side) {
    var box = root.querySelector('.tc-' + side), f = box.querySelectorAll('form'), n = box.querySelector('input'), sel = box.querySelector('select');
    ['n', 't'].forEach(function (y) { for (var r = 1; r <= 7; r++) { var o = el('option', '', label(y + r)); o.value = y + r; sel.appendChild(o); } });
    f[0].addEventListener('submit', function (ev) { ev.preventDefault(); if (add(side, String(parseInt(n.value, 10) || ''))) { n.value = ''; render(); } n.focus({ preventScroll: true }); });
    f[1].addEventListener('submit', function (ev) { ev.preventDefault(); if (add(side, sel.value)) render(); });
  });
  root.querySelector('.tc-eg').addEventListener('click', function () { S = { give: ['20', '51'], get: ['11'] }; err.textContent = ''; render(); });
  clear.addEventListener('click', function () { S = { give: [], get: [] }; err.textContent = ''; render(); });
  copy.addEventListener('click', function () {
    var t = 'I give: ' + S.give.map(label).join(', ') + '\nI get: ' + S.get.map(label).join(', ') + '\n' + say.textContent + '\nhttps://seanlynchgames.com/nfl-draft-trade-value-calculator/?give=' + S.give.join('.') + '&get=' + S.get.join('.');
    function ok() { copy.textContent = 'Copied'; } function no() { copy.textContent = 'Copy did not work'; }
    if (navigator.clipboard) navigator.clipboard.writeText(t).then(ok, no); else no();
  });
  var q = new URLSearchParams(location.search);
  ['give', 'get'].forEach(function (side) { (q.get(side) || '').split('.').slice(0, SIDE_MAX).forEach(function (id) { if (id) add(side, id); }); });
  err.textContent = ''; render();
})();
