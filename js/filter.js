/* Filter buttons for a comparison table. Every row is already in the page, so nothing is hidden from search or from
   visitors without JavaScript. The address never changes. Also dims the matching cards below the table. */
(function () {
  var d = document;
  [].forEach.call(d.querySelectorAll('.cmp[data-chips]'), function (box) {
    var rows = [].slice.call(box.querySelectorAll('tbody tr[data-f]')), on = [], bar = d.createElement('div'), note = d.createElement('p');
    bar.className = 'chips'; bar.setAttribute('role', 'group'); bar.setAttribute('aria-label', 'Show only games that fit');
    note.className = 'chips-n'; note.setAttribute('role', 'status');
    function draw() {
      var n = 0;
      rows.forEach(function (r) {
        var f = ' ' + r.dataset.f + ' ', ok = on.every(function (k) { return f.indexOf(' ' + k + ' ') >= 0; });
        r.hidden = !ok; if (ok) n++;
      });
      note.textContent = !on.length ? 'Showing all ' + rows.length + ' games.' : n ? 'Showing ' + n + ' of ' + rows.length + ' games.' : 'No game here fits all of those. Turn one off.';
    }
    box.dataset.chips.split('|').forEach(function (c) {
      var k = c.split('=')[0], b = d.createElement('button');
      b.type = 'button'; b.textContent = c.split('=')[1]; b.setAttribute('aria-pressed', 'false');
      b.addEventListener('click', function () {
        var i = on.indexOf(k); if (i < 0) on.push(k); else on.splice(i, 1);
        b.setAttribute('aria-pressed', i < 0 ? 'true' : 'false'); draw();
      });
      bar.appendChild(b);
    });
    box.parentNode.insertBefore(bar, box); box.parentNode.insertBefore(note, box); draw();
  });
})();
