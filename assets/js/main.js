document.documentElement.classList.add('js');
(function () {
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var rv = [].slice.call(document.querySelectorAll('[data-rv]'));
  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    rv.forEach(function (t) { io.observe(t); });
  } else { rv.forEach(function (t) { t.classList.add('in'); }); }

  var path = document.getElementById('pathList');
  var fill = document.getElementById('pathFill');
  var steps = path ? [].slice.call(path.querySelectorAll('.step')) : [];
  if (steps.length) {
    if (!reduce) {
      var stepIO = new IntersectionObserver(function (es) {
        es.forEach(function (e) { if (e.isIntersecting) e.target.classList.add('in'); });
      }, { threshold: 0.35, rootMargin: '0px 0px -12% 0px' });
      steps.forEach(function (s) { stepIO.observe(s); });
    } else { steps.forEach(function (s) { s.classList.add('in'); }); }

    var ticking = false;
    var update = function () {
      ticking = false;
      var r = path.getBoundingClientRect();
      var vh = window.innerHeight;
      var start = vh * 0.78;
      var p = (start - r.top) / Math.max(r.height, 1);
      p = Math.max(0, Math.min(1, p));
      if (fill) fill.style.setProperty('--p', p.toFixed(4));
      if (fill) fill.style.height = (p * 100).toFixed(2) + '%';
    };
    var onScroll = function () { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    update();
  }

  var hd = document.getElementById('hd');
  if (hd) {
    var s = function () { hd.classList.toggle('is-scrolled', window.scrollY > 8); };
    window.addEventListener('scroll', s, { passive: true });
    s();
  }
})();
