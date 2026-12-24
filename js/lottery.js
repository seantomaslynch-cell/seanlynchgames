/* NBA draft lottery simulator, 2027 to 2029 format: 16 teams, 37 balls, every pick drawn.
   Balls by slot (worst record first): 2,2,2, then 3 x7, then 2 x4, then 1 x2. */
(function () {
  var root = document.getElementById('lot'); if (!root) return;
  var BALLS = [2, 2, 2, 3, 3, 3, 3, 3, 3, 3, 2, 2, 2, 2, 1, 1], FLOOR = 12, KEY = 'slg-lottery';
  var SLOT = ['Worst record', '2nd worst record', '3rd worst record', '4th worst record', '5th worst record', '6th worst record', '7th worst record', '8th worst record', '9th worst record', '10th worst record',
    'Play-In 9 seed, East', 'Play-In 9 seed, West', 'Play-In 10 seed, East', 'Play-In 10 seed, West', '7 v 8 loser, East', '7 v 8 loser, West'];
  var names = [], i; for (i = 0; i < 16; i++) names.push('');
  try { var old = JSON.parse(localStorage.getItem(KEY) || '[]'); if (Array.isArray(old)) for (i = 0; i < 16; i++) names[i] = String(old[i] || '').slice(0, 30); } catch (e) {}
  function rnd() { try { var a = new Uint32Array(1); crypto.getRandomValues(a); return a[0] / 4294967296; } catch (e) { return Math.random(); } }
  function draw() {
    var left = [], order = [], k, j;
    for (k = 0; k < 16; k++) left.push(k);
    for (var pick = 1; pick <= 16; pick++) {
      var pool = left, worst = left.filter(function (t) { return t < 3; });
      /* the three worst records can fall no lower than No. 12 */
      if (worst.length && worst.length === FLOOR - pick + 1) pool = worst;
      var sum = 0; for (j = 0; j < pool.length; j++) sum += BALLS[pool[j]];
      var r = rnd() * sum, t = pool[pool.length - 1];
      for (j = 0; j < pool.length; j++) { r -= BALLS[pool[j]]; if (r < 0) { t = pool[j]; break; } }
      order.push(t); left = left.filter(function (x) { return x !== t; });
    }
    return order;
  }
  window.slgLottery = draw; /* used by tools/lottery_test.mjs */
  function nm(t) { return names[t] || SLOT[t]; }
  function el(tag, cls, txt) { var x = document.createElement(tag); if (cls) x.className = cls; if (txt != null) x.textContent = txt; return x; }
  var form = root.querySelector('.lot-teams'), out = root.querySelector('.lot-out'), go = root.querySelector('.lot-go'), fast = root.querySelector('.lot-fast'), copy = root.querySelector('.lot-copy'), say = root.querySelector('.lot-say');
  for (i = 0; i < 16; i++) (function (t) {
    var l = el('label'), s = el('span', '', SLOT[t]), b = el('i', '', BALLS[t] + (BALLS[t] > 1 ? ' balls' : ' ball') + ', ' + (BALLS[t] / 37 * 100).toFixed(1) + '%'), n = el('input');
    n.type = 'text'; n.maxLength = 30; n.placeholder = 'Team name'; n.value = names[t]; n.autocomplete = 'off';
    n.addEventListener('input', function () { names[t] = n.value.trim(); try { localStorage.setItem(KEY, JSON.stringify(names)); } catch (e) {} });
    l.appendChild(s); l.appendChild(b); l.appendChild(n); form.appendChild(l);
  })(i);
  var timer = 0, last = null;
  function row(o, p) {
    var t = o[p], li = el('li'), move = (t + 1) - (p + 1);
    li.value = p + 1;
    li.appendChild(el('b', '', nm(t)));
    li.appendChild(el('small', move > 0 ? 'up' : move < 0 ? 'down' : '', (names[t] ? SLOT[t] + '. ' : '') + (move > 0 ? 'Up ' + move : move < 0 ? 'Down ' + (-move) : 'Stayed put')));
    return li;
  }
  function done() { clearTimeout(timer); timer = 0; go.textContent = 'Run it again'; fast.hidden = true; copy.hidden = false; say.textContent = nm(last[0]) + ' won the No. 1 pick.'; }
  function finish() { out.textContent = ''; for (var p = 0; p < 16; p++) out.appendChild(row(last, p)); done(); }
  function run() {
    clearTimeout(timer); last = draw(); out.textContent = ''; copy.hidden = true; copy.textContent = 'Copy the results';
    if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return finish();
    var p = 15; go.textContent = 'Start over'; fast.hidden = false; say.textContent = 'Counting down from pick 16.';
    (function next() { out.insertBefore(row(last, p), out.firstChild); if (p-- === 0) return done(); timer = setTimeout(next, p < 3 ? 1100 : 420); })();
  }
  go.addEventListener('click', run);
  fast.addEventListener('click', finish);
  copy.addEventListener('click', function () {
    var t = 'My NBA draft lottery:\n' + last.map(function (x, p) { return (p + 1) + '. ' + nm(x); }).join('\n') + '\nhttps://seanlynchgames.com/nba-draft-lottery-simulator/';
    function ok() { copy.textContent = 'Copied'; } function no() { copy.textContent = 'Copy did not work'; }
    if (navigator.clipboard) navigator.clipboard.writeText(t).then(ok, no); else no();
  });
})();
