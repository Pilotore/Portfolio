(function () {
  window.__ok = 1;
  function $(id) { return document.getElementById(id); }
  var root = document.documentElement;
  var rv = document.querySelectorAll('.rv');
  function showAll() { for (var i = 0; i < rv.length; i++) rv[i].className += rv[i].className.indexOf(' on') < 0 ? ' on' : ''; }
  setTimeout(showAll, 2500);

  try {
    var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    if ('IntersectionObserver' in window && !reduce) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) { en.target.className += ' on'; io.unobserve(en.target); }
        });
      }, { threshold: 0.1 });
      for (var i = 0; i < rv.length; i++) io.observe(rv[i]);
    } else { showAll(); }
  } catch (e) { showAll(); }

  try {
    var menu = $('menu'), nav = $('nav');
    var setMenu = function (open) {
      nav.className = open ? 'open' : '';
      menu.setAttribute('aria-expanded', open ? 'true' : 'false');
    };
    menu.addEventListener('click', function () { setMenu(nav.className.indexOf('open') < 0); });
    nav.addEventListener('click', function (e) { if (e.target.tagName === 'A') setMenu(false); });
  } catch (e) {}

  try {
    $('theme').addEventListener('click', function () {
      var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      try { localStorage.setItem('theme', next); } catch (e) {}
    });
    $('yr').textContent = new Date().getFullYear();
  } catch (e) {}

  try {
    var counters = document.querySelectorAll('[data-count]');
    var run = function (el) {
      var end = parseFloat(el.getAttribute('data-count'));
      var dec = parseInt(el.getAttribute('data-dec') || '0', 10);
      var suffix = el.getAttribute('data-suffix') || '';
      var start = null;
      var step = function (t) {
        if (start === null) start = t;
        var p = Math.min((t - start) / 1400, 1);
        var v = end * (1 - Math.pow(1 - p, 3));
        el.textContent = v.toFixed(dec).replace(/\B(?=(\d{3})+(?!\d))/g, ',') + (p === 1 ? suffix : '');
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };
    if ('IntersectionObserver' in window) {
      var co = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) { run(en.target); co.unobserve(en.target); }
        });
      }, { threshold: 0.6 });
      for (var j = 0; j < counters.length; j++) co.observe(counters[j]);
    }
  } catch (e) {}

  try {
    var tabs = document.querySelectorAll('[role=tab]');
    for (var k = 0; k < tabs.length; k++) {
      (function (t) {
        t.addEventListener('click', function () {
          for (var m = 0; m < tabs.length; m++) {
            var o = tabs[m], on = o === t, p = $(o.getAttribute('aria-controls'));
            o.setAttribute('aria-selected', on ? 'true' : 'false');
            o.tabIndex = on ? 0 : -1;
            if (on) p.removeAttribute('hidden'); else {
              p.setAttribute('hidden', '');
              var vs = p.querySelectorAll('video');
              for (var n = 0; n < vs.length; n++) vs[n].pause();
            }
          }
        });
      })(tabs[k]);
    }
  } catch (e) {}

  try {
    var lb = $('lb'), lbImg = lb.getElementsByTagName('img')[0];
    var close = function () { lb.setAttribute('hidden', ''); };
    var shots = document.querySelectorAll('.gallery button');
    for (var q = 0; q < shots.length; q++) {
      (function (b) {
        b.addEventListener('click', function () {
          var im = b.getElementsByTagName('img')[0];
          lbImg.src = im.src; lbImg.alt = im.alt;
          lb.removeAttribute('hidden');
        });
      })(shots[q]);
    }
    lb.addEventListener('click', function (e) { if (e.target !== lbImg) close(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
  } catch (e) {}
})();
