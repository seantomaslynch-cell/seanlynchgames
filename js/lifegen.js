/* Random life generator. The same number always gives the same life, so a link can be shared (?life=123456). */
(function () {
  var root = document.getElementById('lg'); if (!root) return;
  function rng(a) { return function () { a |= 0; a = a + 0x6D2B79F5 | 0; var t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  var FIRST = 'Ava Mia Leo Noah Maya Owen Zara Eli Nora Theo Iris Jude Ruby Omar Lena Felix Priya Marco Hana Diego Freya Kofi Elsa Mateo Amara Hugo Yuki Silas Ines Caleb Tessa Rafael Anika Miles Greta Dante Leila Jonah Wren Tomas'.split(' ');
  var LAST = 'Carter Nguyen Rossi Patel Okafor Silva Novak Kim Murphy Haddad Larsen Reyes Cohen Dubois Tanaka Walsh Mensah Fischer Lopez Barnes Ivanov Quinn Sato Moreau Bennett Costa Ahmed Olsen Park Flores'.split(' ');
  var PLACE = ['Chicago, USA', 'Toronto, Canada', 'Leeds, England', 'Lagos, Nigeria', 'Osaka, Japan', 'Porto, Portugal', 'Austin, USA', 'Mumbai, India', 'Galway, Ireland', 'Sao Paulo, Brazil', 'Cape Town, South Africa', 'Naples, Italy', 'Busan, South Korea', 'Perth, Australia', 'Boise, USA', 'Bergen, Norway', 'Guadalajara, Mexico', 'Lyon, France', 'a farm town in Iowa', 'a fishing village in Iceland'];
  var HOME = [['a rich family with a very quiet house', 3], ['a comfortable family on a leafy street', 2], ['a big, loud family in a small flat', 1], ['a single parent who worked two jobs', 0], ['two teachers who read to you every night', 1], ['your grandparents, above their corner shop', 1], ['a military family that moved every two years', 1], ['parents who ran a failing restaurant', 0]];
  var TRAIT = ['stubborn', 'curious', 'charming', 'anxious', 'fearless', 'kind', 'restless', 'funny', 'competitive', 'dreamy', 'careful', 'loyal'];
  var KID = ['You broke your arm jumping off a shed roof.', 'You won a spelling contest and never let anyone forget it.', 'You found a stray dog and hid it for nine days.', 'You were sent home from school for selling homework.', 'You taught yourself guitar from library books.', 'You spent every summer at the public pool.', 'You got lost on a school trip and ended up on local TV.', 'You read the same book forty times.', 'You started a lemonade stand and undercut the neighbors.'];
  var TEEN = ['You failed your driving test three times.', 'You made one friend you kept for life.', 'You were the captain of a team that never won.', 'You dyed your hair green the night before school photos.', 'You worked weekends at a cinema and saw everything free.', 'You had your heart broken at a bus stop.', 'You got straight As and slept four hours a night.', 'You joined a band with a terrible name.', 'You were caught sneaking out, twice in one night.'];
  /* path: [what happened at 18, jobs: [title, wealth points]] */
  var PATH = [
    ['You went to college and stayed for a second degree', [['a surgeon', 4], ['a lawyer', 4], ['a professor of ancient history', 2], ['an architect', 3], ['a psychologist', 3], ['a marine biologist', 2]]],
    ['You went to college and changed your major twice', [['a high school teacher', 1], ['a software developer', 3], ['a journalist', 1], ['an accountant', 3], ['a nurse', 2], ['a video game designer', 2]]],
    ['You learned a trade', [['an electrician', 2], ['a carpenter', 2], ['a chef', 1], ['a mechanic with your own garage', 3], ['a hairdresser to minor celebrities', 2], ['a plumber who never had a quiet week', 3]]],
    ['You went straight to work', [['a truck driver', 1], ['a shop manager', 1], ['a firefighter', 2], ['a postal worker who knew every dog by name', 1], ['a real estate agent', 3], ['a bartender, then the owner of the bar', 2]]],
    ['You packed a bag and left home', [['a travel photographer', 1], ['a flight attendant', 1], ['a stand-up comedian', 1], ['a ski instructor', 0], ['a working actor nobody can quite name', 2], ['a ghostwriter for famous people', 2]]],
    ['You joined the military', [['a pilot', 3], ['an army medic, then a paramedic', 2], ['an engineer', 3], ['a security consultant', 3]]]];
  var LOVE = ['You married at {a}, and it lasted.', 'You married at {a}, divorced at {b}, and stayed good friends.', 'You never married, and you never seemed to mind.', 'You met someone at {a} on a delayed train and never went home alone again.', 'You married at {a} and again at {b}. The second one stuck.', 'You were engaged at {a}, called it off a week before the wedding, and felt lighter for years.'];
  var KIDS = ['You had no children, but plenty of godchildren.', 'You had one child, who was exactly like you.', 'You had two children, who argued about everything except you.', 'You raised three children and a very old cat.', 'You had twins, which nobody had planned for.', 'You adopted a daughter, the best choice you ever made.'];
  var TWIST = [['You wrote a novel at night. It sold 312 copies, and one reader wrote back.', 0], ['You put your savings into a friend\'s idea and lost nearly all of it.', -2], ['You bought an old painting for $20. It was worth far more.', 3], ['You pulled a stranger out of a river and hated the attention.', 0], ['You got very sick, got better, and quit worrying about small things.', 0], ['A clip of you falling off a stage was seen 40 million times.', 1], ['You started a side business in a garage and sold it ten years later.', 3], ['You were wrongly accused of a crime and cleared after eight months.', -1], ['You ran for mayor and lost by 11 votes.', 0], ['You inherited a house from an aunt you had met once.', 2], ['You moved to a new country without knowing the language.', 0], ['You gambled too much for a few years, then stopped for good.', -2]];
  var OLD = ['You learned to swim at {c}.', 'You took up gardening and became unbearable about tomatoes.', 'You drove across the country in a van.', 'You went back to school and finished top of the class at {c}.', 'You ran your first marathon at {c}, slowly.', 'You wrote down every family story you could remember.', 'You joined a chess club and lost to children every Tuesday.', 'You made up with a brother you had not spoken to in years.'];
  var END = ['in your sleep, with the radio on', 'after a long lunch with your family', 'in a garden chair, mid-story', 'peacefully, a week after a surprise party', 'at home, with a dog on your feet', 'on a trip you had planned for years'];
  var WEALTH = ['You left behind some debts and a lot of friends', 'You left behind a small, tidy savings account', 'You left behind a paid-off house', 'You left behind a house and money for everyone', 'You left behind a fortune and a complicated will'];
  function life(seed) {
    var r = rng(seed), pick = function (a) { return a[Math.floor(r() * a.length)]; }, n = function (lo, hi) { return lo + Math.floor(r() * (hi - lo + 1)); };
    r(); r();
    var home = pick(HOME), t1 = pick(TRAIT), t2 = pick(TRAIT); while (t2 === t1) t2 = pick(TRAIT);
    var path = pick(PATH), job = pick(path[1]), tw = pick(TWIST), a = n(23, 38), b = n(a + 5, a + 13), c = n(62, 71), end = n(74, 98), tAge = n(40, 55);
    var pts = home[1] * 0.5 + job[1] + tw[1], w = pts < 1 ? 0 : pts < 2.5 ? 1 : pts < 4 ? 2 : pts < 6 ? 3 : 4;
    var love = pick(LOVE).replace('{a}', a).replace('{b}', b), kids = pick(KIDS);
    return { name: pick(FIRST) + ' ' + pick(LAST), rows: [
      ['Age 0', 'Born in ' + pick(PLACE) + ', to ' + home[0] + '.'],
      ['Age ' + n(6, 11), pick(KID) + ' Everyone called you ' + t1 + ' and ' + t2 + '.'],
      ['Age ' + n(14, 17), pick(TEEN)],
      ['Age 18', path[0] + '.'],
      ['Career', 'You became ' + job[0] + '.'],
      ['Love', love], ['Family', kids],
      ['Age ' + tAge, tw[0]],
      ['Later on', pick(OLD).replace('{c}', c)],
      ['Age ' + end, 'You died ' + pick(END) + '. ' + WEALTH[w] + '.']] };
  }
  window.slgLife = life; /* used by the tests */
  var out = root.querySelector('.lg-out'), nm = root.querySelector('.lg-name'), go = root.querySelector('.lg-go'), copy = root.querySelector('.lg-copy'), seed = 0, cur;
  function show(s, push) {
    seed = s; cur = life(s); nm.textContent = cur.name; out.textContent = '';
    cur.rows.forEach(function (x) { var d = document.createElement('div'), a = document.createElement('dt'), b = document.createElement('dd'); a.textContent = x[0]; b.textContent = x[1]; d.appendChild(a); d.appendChild(b); out.appendChild(d); });
    copy.textContent = 'Copy this life';
    if (push) try { history.replaceState(null, '', '?life=' + s); } catch (e) {}
  }
  go.addEventListener('click', function () { show(1 + Math.floor(Math.random() * 999999), true); });
  copy.addEventListener('click', function () {
    var t = 'My random life as ' + cur.name + ':\n' + cur.rows.map(function (x) { return x[0] + ': ' + x[1]; }).join('\n') + '\nhttps://seanlynchgames.com/random-life-generator/?life=' + seed;
    function ok() { copy.textContent = 'Copied'; } function no() { copy.textContent = 'Copy did not work'; }
    if (navigator.clipboard) navigator.clipboard.writeText(t).then(ok, no); else no();
  });
  var q = (location.search.match(/[?&]life=(\d{1,6})\b/) || [])[1];
  show(q ? +q : 1 + Math.floor(Math.random() * 999999), false);
})();
