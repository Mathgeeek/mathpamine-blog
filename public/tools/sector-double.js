(function () {
  var box = document.getElementById('tool-sector-double');
  if (!box) return;
  var $ = function (s) { return box.querySelector(s); };
  var R = 6, input = $('[data-angle]'), used = false;
  var f = function (x) { return x.toFixed(2); };
  // 부채꼴 하나: 중심 (cx, 110), 반지름 90, 위쪽을 가운데로 해서 그린다
  function sector(cx, deg) {
    var r = 90, h = deg * Math.PI / 360;
    var x = r * Math.sin(h), y = r * Math.cos(h), cy = 110;
    var A = (cx - x).toFixed(1) + ' ' + (cy - y).toFixed(1), B = (cx + x).toFixed(1) + ' ' + (cy - y).toFixed(1);
    var arc = 'A' + r + ' ' + r + ' 0 ' + (deg > 180 ? 1 : 0) + ' 1 ' + B;
    return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="none" stroke="#efe6dc" stroke-width="2"/>' +
      '<path d="M' + cx + ' ' + cy + 'L' + A + arc + 'Z" fill="#fff0e8"/>' +
      '<path d="M' + A + arc + '" fill="none" stroke="#f0643c" stroke-width="5"/>' +
      '<path d="M' + A + 'L' + B + '" stroke="#1f7a5a" stroke-width="4"/>' +
      '<path d="M' + A + 'L' + cx + ' ' + cy + 'L' + B + '" fill="none" stroke="#22252b" stroke-width="2"/>' +
      '<text x="' + cx + '" y="226" text-anchor="middle" font-size="18" font-weight="700" fill="#22252b">' + deg + '°</text>';
  }
  function values(deg) {
    return { arc: 2 * Math.PI * R * deg / 360, area: Math.PI * R * R * deg / 360, ch: 2 * R * Math.sin(deg * Math.PI / 360) };
  }
  function draw() {
    var d = +input.value, a = values(d), b = values(2 * d);
    $('[data-deg]').textContent = d + '°';
    $('[data-h="1"]').textContent = d + '°';
    $('[data-h="2"]').textContent = 2 * d + '°';
    $('[data-pic]').innerHTML = '<svg viewBox="0 0 440 236" role="img" aria-label="중심각이 ' + d + '도인 부채꼴과 ' + 2 * d + '도인 부채꼴. 호는 주황색, 현은 초록색">' + sector(110, d) + sector(330, 2 * d) + '</svg>';
    ['arc', 'area', 'ch'].forEach(function (k) {
      $('[data-v="' + k + '1"]').textContent = f(a[k]);
      $('[data-v="' + k + '2"]').textContent = f(b[k]);
      $('[data-v="' + k + 'r"]').textContent = f(b[k] / a[k]) + '배';
    });
  }
  input.addEventListener('input', function () {
    if (!used) { used = true; if (window.gtag) window.gtag('event', 'tool_use', { tool: 'sector_double' }); }
    draw();
  });
  draw();
})();
