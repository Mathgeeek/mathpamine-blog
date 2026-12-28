(function () {
  var box = document.getElementById('tool-birthday-room');
  if (!box) return;
  var $ = function (s) { return box.querySelector(s); };
  var input = $('[data-size]'), grid = $('[data-people]'), score, used = false;
  var DAYS = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  function date(d) {
    for (var m = 0; d >= DAYS[m]; m++) d -= DAYS[m];
    return (m + 1) + '/' + (d + 1);
  }
  // 방 하나: 생일 목록과, 누구든 겹쳤는지, 첫 사람과 겹쳤는지
  function room(n) {
    var list = [], count = {}, any = false, me = false;
    for (var i = 0; i < n; i++) {
      var d = Math.floor(Math.random() * 365);
      if (count[d]) any = true;
      if (i && d === list[0]) me = true;
      count[d] = (count[d] || 0) + 1;
      list.push(d);
    }
    score.all++;
    if (any) score.any++;
    if (me) score.me++;
    return { list: list, count: count, any: any };
  }
  function show(r) {
    grid.innerHTML = r.list.map(function (d) {
      return '<span' + (r.count[d] > 1 ? ' class="is-same"' : '') + '>' + date(d) + '</span>';
    }).join('');
  }
  function theory(n) {
    for (var i = 0, p = 1; i < n; i++) p *= (365 - i) / 365;
    return { any: 1 - p, me: 1 - Math.pow(364 / 365, n - 1) };
  }
  function draw() {
    var t = theory(+input.value);
    ['any', 'me'].forEach(function (k) {
      $('[data-n="' + k + '"]').textContent = score[k].toLocaleString('ko-KR') + ' / ' + score.all.toLocaleString('ko-KR');
      $('[data-r="' + k + '"]').textContent = score.all ? (100 * score[k] / score.all).toFixed(1) + '%' : '-';
      $('[data-t="' + k + '"]').textContent = (100 * t[k]).toFixed(1) + '%';
    });
  }
  function reset() { score = { all: 0, any: 0, me: 0 }; draw(); }
  function track() {
    if (used) return; used = true;
    if (window.gtag) window.gtag('event', 'tool_use', { tool: 'birthday_room' });
  }
  function one() {
    var r = room(+input.value);
    show(r); draw();
    $('[data-msg]').textContent = r.any ? '같은 생일이 있어요. 색칠한 칸을 보세요.' : '이번 방에는 같은 생일이 없어요.';
  }
  input.addEventListener('input', function () {
    track();
    $('[data-count]').textContent = input.value + '명';
    reset(); one();
  });
  $('[data-act="one"]').addEventListener('click', function () { track(); one(); });
  $('[data-act="many"]').addEventListener('click', function () {
    track();
    for (var i = 0, r; i < 1000; i++) r = room(+input.value);
    show(r); draw();
    $('[data-msg]').textContent = '방 1,000개를 더 만들었어요. 위의 칸은 마지막 방이에요.';
  });
  $('[data-act="reset"]').addEventListener('click', reset);
  reset();
  // 처음 보이는 방은 기록에 넣지 않는다
  show(room(+input.value));
  reset();
})();
