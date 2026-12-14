// Work-in-progress note at the top of every page
(function () {
  var b = document.createElement('div');
  b.className = 'wip'; b.setAttribute('role', 'note');
  b.textContent = 'Work in progress: I\u2019m still optimizing and improving this portfolio.';
  document.body.insertBefore(b, document.body.firstChild);
})();
document.documentElement.classList.add('js');
(function () {
  // Draw gear outlines for any <path data-gear="teeth,rootRadius,tipRadius">
  function gear(n, rRoot, rTip) {
    var p = 2 * Math.PI / n, d = '', pts = [[-.5, rRoot], [-.26, rRoot], [-.13, rTip], [.13, rTip], [.26, rRoot]];
    for (var i = 0; i < n; i++) pts.forEach(function (q) {
      var a = (i + q[0]) * p;
      d += (d ? 'L' : 'M') + (q[1] * Math.cos(a)).toFixed(2) + ' ' + (q[1] * Math.sin(a)).toFixed(2);
    });
    return d + 'Z';
  }
  document.querySelectorAll('[data-gear]').forEach(function (el) {
    var a = el.getAttribute('data-gear').split(',').map(Number);
    el.setAttribute('d', gear(a[0], a[1], a[2]));
  });

  // Rocket cutaway toggle (home page only)
  var r = document.getElementById('rk'), b = document.getElementById('tg'), s = document.getElementById('rsvg');
  if (r && b && s) {
    var t = function () { r.classList.toggle('xray'); };
    b.addEventListener('click', t);
    s.addEventListener('click', t);
    s.addEventListener('mouseenter', function () { r.classList.add('xray'); });
    s.addEventListener('mouseleave', function () { r.classList.remove('xray'); });
  }

  // Photo and video slots: a slot whose file isn't uploaded yet is hidden, and so is a gallery with nothing in it
  document.querySelectorAll('.shot img, .shot video').forEach(function (el) {
    var fig = el.closest('.shot'), grid = fig.parentNode, sec = grid.closest('section');
    function empty() {
      if (!fig.parentNode) return;
      fig.remove();
      if (!grid.querySelector('.shot') && sec) sec.style.display = 'none';
    }
    // check right away (gallery images lazy-load, so their own error would fire late and shift the page)
    var probe = new Image(); probe.onerror = empty; probe.src = el.tagName === 'VIDEO' ? el.poster : el.src;
    el.addEventListener('error', empty);
  });

  // Reveal-on-scroll
  var all = document.querySelectorAll('.card,.ol,.sg > div');
  if (!('IntersectionObserver' in window)) { all.forEach(function (n) { n.classList.add('on'); }); return; }
  var io = new IntersectionObserver(function (es) {
    es.filter(function (e) { return e.isIntersecting; })
      .sort(function (a, b) { return a.target.getBoundingClientRect().left - b.target.getBoundingClientRect().left; })
      .forEach(function (e, i) { e.target.style.setProperty('--d', (i * 0.45) + 's'); e.target.classList.add('on'); io.unobserve(e.target); });
  }, { threshold: .2 });
  all.forEach(function (n) { io.observe(n); });
})();
