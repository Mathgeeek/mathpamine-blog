(function () {
  var box = document.getElementById('tool-prisoners-loop');
  if (!box) return;
  var $ = function (s) { return box.querySelector(s); };
  var N = 100, OPEN = 50, score, used = false;
  var grid = $('[data-boxes]'), cells = [];
  for (var i = 0; i < N; i++) {
    var c = document.createElement('span');
    c.textContent = i + 1;
    grid.appendChild(c);
    cells.push(c);
  }
  function shuffle() {
    var a = [], i, j, t;
    for (i = 0; i < N; i++) a.push(i);
    for (i = N - 1; i > 0; i--) { j = Math.floor(Math.random() * (i + 1)); t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }
  // 가장 긴 고리에 든 상자들
  function longest(a) {
    var seen = [], best = [];
    for (var i = 0; i < N; i++) {
      for (var loop = [], k = i; !seen[k]; k = a[k]) { seen[k] = true; loop.push(k); }
      if (loop.length > best.length) best = loop;
    }
    return best;
  }
  // 아무거나 50개를 열면 한 사람이 찾을 확률은 저마다 따로 1/2
  function freeWin() {
    for (var i = 0; i < N; i++) if (Math.random() >= OPEN / N) return false;
    return true;
  }
  function play() {
    var loop = longest(shuffle());
    score.all++;
    if (loop.length <= OPEN) score.loop++;
    if (freeWin()) score.free++;
    return loop;
  }
  function draw() {
    ['loop', 'free'].forEach(function (k) {
      $('[data-n="' + k + '"]').textContent = score[k].toLocaleString('ko-KR') + ' / ' + score.all.toLocaleString('ko-KR');
      $('[data-r="' + k + '"]').textContent = score.all ? (100 * score[k] / score.all).toFixed(1) + '%' : '-';
    });
  }
  function show(loop) {
    var ok = loop.length <= OPEN;
    cells.forEach(function (c) { c.className = ''; });
    loop.forEach(function (k) { cells[k].className = ok ? 'is-loop' : 'is-long'; });
    $('[data-msg]').textContent = '가장 긴 고리의 길이는 ' + loop.length + '이에요. ' +
      (ok ? '50을 넘지 않으니 100명이 모두 자기 번호를 찾습니다.' : '이 고리에 걸린 ' + loop.length + '명이 한꺼번에 실패해요.');
  }
  function track() {
    if (used) return; used = true;
    if (window.gtag) window.gtag('event', 'tool_use', { tool: 'prisoners_loop' });
  }
  function reset() { score = { all: 0, loop: 0, free: 0 }; draw(); }
  $('[data-act="one"]').addEventListener('click', function () { track(); show(play()); draw(); });
  $('[data-act="many"]').addEventListener('click', function () {
    track();
    for (var n = 0, loop; n < 1000; n++) loop = play();
    show(loop); draw();
    $('[data-msg]').textContent = '1,000판을 더 했어요. 그림은 마지막 판이고, 가장 긴 고리의 길이는 ' + loop.length + '이에요.';
  });
  $('[data-act="reset"]').addEventListener('click', reset);
  reset();
  show(longest(shuffle()));
})();
