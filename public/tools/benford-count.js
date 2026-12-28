(function () {
  var box = document.getElementById('tool-benford-count');
  if (!box) return;
  var $ = function (s) { return box.querySelector(s); };
  var MAX = 50; // 막대 끝이 나타내는 비율(%)
  var mode = '2', count, total, step, used = false;
  var law = [];
  for (var d = 1; d <= 9; d++) law.push(100 * Math.log10(1 + 1 / d));
  $('[data-rows]').innerHTML = law.map(function (p, i) {
    return '<tr><th scope="row">' + (i + 1) + '</th><td data-r="' + i + '">-</td>' +
      '<td><span class="tool-bar"><i data-b="' + i + '" style="width:0"></i><u style="left:' + (100 * p / MAX) + '%"></u></span></td>' +
      '<td>' + p.toFixed(1) + '%</td></tr>';
  }).join('');
  // 거듭 곱한 수의 맨 앞자리는 로그의 소수 부분으로 알 수 있다
  function digit() {
    if (mode === 'flat') return +String(1 + Math.floor(Math.random() * 999))[0];
    step++;
    var x = step * Math.log10(+mode);
    return Math.floor(Math.pow(10, x - Math.floor(x)) + 1e-9);
  }
  function draw() {
    count.forEach(function (c, i) {
      var p = total ? 100 * c / total : 0;
      $('[data-r="' + i + '"]').textContent = total ? p.toFixed(1) + '%' : '-';
      $('[data-b="' + i + '"]').style.width = Math.min(100, 100 * p / MAX) + '%';
    });
  }
  function reset() {
    count = [0, 0, 0, 0, 0, 0, 0, 0, 0]; total = 0; step = 0; draw();
  }
  function track() {
    if (used) return; used = true;
    if (window.gtag) window.gtag('event', 'tool_use', { tool: 'benford_count' });
  }
  function add(n) {
    for (var i = 0; i < n; i++) count[digit() - 1]++;
    total += n;
    draw();
    var what = mode === 'flat' ? '아무거나 뽑은 수' : mode === '1.1' ? '100에서 10%씩 늘린 수' : mode + '씩 거듭 곱한 수';
    $('[data-msg]').textContent = what + ' ' + total.toLocaleString('ko-KR') + '개 가운데 1로 시작하는 것은 ' + count[0].toLocaleString('ko-KR') + '개예요.';
  }
  box.querySelectorAll('[data-add]').forEach(function (b) {
    b.addEventListener('click', function () { track(); add(+b.getAttribute('data-add')); });
  });
  box.querySelectorAll('[data-mode]').forEach(function (b) {
    b.addEventListener('click', function () {
      track();
      mode = b.getAttribute('data-mode');
      box.querySelectorAll('[data-mode]').forEach(function (o) { o.setAttribute('aria-pressed', o === b ? 'true' : 'false'); });
      reset(); add(100);
    });
  });
  $('[data-act="reset"]').addEventListener('click', function () { reset(); $('[data-msg]').textContent = '지웠어요. 다시 세어 보세요.'; });
  reset();
  add(10);
})();
