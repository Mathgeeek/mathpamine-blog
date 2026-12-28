(function () {
  var box = document.getElementById('tool-monty-hall');
  if (!box) return;
  var $ = function (s) { return box.querySelector(s); };
  var doors = Array.prototype.slice.call(box.querySelectorAll('[data-door]'));
  var msg = $('[data-msg]'), blind = $('[data-blind]');
  var score, car, pick, open, used = false;
  var rand = function (n) { return Math.floor(Math.random() * n); };
  var NAME = ['A', 'B', 'C'];

  // 고른 문(p)과 차(c)를 뺀 문 가운데 하나를 연다. 모르는 사회자는 고른 문만 빼고 아무 문이나 연다.
  function hostOpens(c, p) {
    var rest = [0, 1, 2].filter(function (d) { return d !== p && (blind.checked || d !== c); });
    return rest[rand(rest.length)];
  }
  function draw() {
    ['switch', 'stay'].forEach(function (k) {
      var s = score[k];
      $('[data-n="' + k + '"]').textContent = s.win + ' / ' + s.all;
      $('[data-r="' + k + '"]').textContent = s.all ? Math.round(100 * s.win / s.all) + '%' : '-';
    });
  }
  function acts(sw, st, nx) {
    $('[data-act="switch"]').disabled = !sw;
    $('[data-act="stay"]').disabled = !st;
    $('[data-act="next"]').disabled = !nx;
  }
  function show(d, text) { doors[d].querySelector('span').textContent = text; doors[d].classList.add('is-open'); }
  function round() {
    car = rand(3); pick = open = null;
    doors.forEach(function (b) { b.disabled = false; b.className = ''; b.querySelector('span').textContent = ''; });
    acts(false, false, false);
    msg.textContent = '문을 하나 골라 보세요. 차는 한 곳에만 있어요.';
  }
  function reset() { score = { switch: { win: 0, all: 0 }, stay: { win: 0, all: 0 } }; draw(); round(); }
  function finish(kind) {
    var last = kind === 'switch' ? 3 - pick - open : pick;
    var won = last === car;
    score[kind].all++; if (won) score[kind].win++;
    [0, 1, 2].forEach(function (d) { show(d, d === car ? '자동차' : '염소'); });
    doors.forEach(function (x) { x.classList.remove('is-picked'); });
    doors[last].classList.add('is-picked');
    msg.textContent = NAME[last] + ' 문을 골랐고, 차는 ' + NAME[car] + ' 문에 있었어요. ' + (won ? '이겼어요!' : '아쉽게 졌어요.');
    acts(false, false, true);
    draw();
  }
  function track() {
    if (used) return; used = true;
    if (window.gtag) window.gtag('event', 'tool_use', { tool: 'monty_hall' });
  }

  doors.forEach(function (b, i) {
    b.addEventListener('click', function () {
      if (pick !== null) return;
      track();
      pick = i; open = hostOpens(car, pick);
      doors.forEach(function (x) { x.disabled = true; });
      doors[pick].classList.add('is-picked');
      if (open === car) {
        show(open, '자동차');
        msg.textContent = '사회자가 차가 있는 문을 열어 버렸어요. 이번 판은 세지 않아요.';
        acts(false, false, true);
        return;
      }
      show(open, '염소');
      msg.textContent = '사회자가 ' + NAME[open] + ' 문을 열었고 염소가 있어요. ' + NAME[3 - pick - open] + ' 문으로 바꿀까요?';
      acts(true, true, false);
    });
  });
  $('[data-act="switch"]').addEventListener('click', function () { finish('switch'); });
  $('[data-act="stay"]').addEventListener('click', function () { finish('stay'); });
  $('[data-act="next"]').addEventListener('click', round);
  $('[data-act="reset"]').addEventListener('click', reset);
  $('[data-act="auto"]').addEventListener('click', function () {
    track();
    // 바꾸기 100판과 그대로 두기 100판. 모르는 사회자가 차를 연 판은 버리고 다시 한다.
    ['switch', 'stay'].forEach(function (k) {
      for (var n = 0; n < 100;) {
        var c = rand(3), p = rand(3), o = hostOpens(c, p);
        if (o === c) continue;
        score[k].all++; n++;
        if ((k === 'switch' ? 3 - p - o : p) === c) score[k].win++;
      }
    });
    draw();
  });
  blind.addEventListener('change', reset);
  reset();
})();
