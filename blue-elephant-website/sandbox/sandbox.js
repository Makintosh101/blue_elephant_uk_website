/* Sandbox view switching. Each page template is a view; the address after # says which one is showing. */
(function () {
  var views = Array.prototype.slice.call(document.querySelectorAll('.view'));
  var jump = document.getElementById('sandbox-jump');
  var intro = null;
  function show(id, scroll) {
    var found = views.some(function (v) { return v.dataset.view === id; });
    if (!found) return;
    views.forEach(function (v) { v.hidden = v.dataset.view !== id; });
    jump.value = id;
    document.querySelectorAll('details.site-menu, details.mobile-menu').forEach(function (m) { m.open = false; });
    if (scroll) window.scrollTo(0, 0);
    if (intro) { intro.destroy(); intro = null; }
    var hero = document.querySelector('.view:not([hidden]) .hero--intro'); if (hero) intro = initHeroIntro(hero);
    var video = document.querySelector('.view:not([hidden]) video'); if (video && video.paused) { var p = video.play(); if (p && p.catch) p.catch(function () {}); }
  }
  function fromHash(scroll) { show((location.hash || '#home').slice(1), scroll); }
  window.addEventListener('hashchange', function () { fromHash(true); });
  jump.addEventListener('change', function () { location.hash = jump.value; });
  // Forms and filters are for show in the sandbox: nothing is sent.
  document.addEventListener('submit', function (e) { e.preventDefault(); });
  document.addEventListener('click', function (e) {
    var chip = e.target.closest ? e.target.closest('.chip') : null; if (!chip) return;
    chip.parentNode.parentNode.querySelectorAll('.chip').forEach(function (c) { c.setAttribute('aria-pressed', c === chip ? 'true' : 'false'); });
  });
  // Says which concept this window is getting, so a surprise can be explained at a glance.
  var mode = document.getElementById('sandbox-mode');
  var phoneMq = window.matchMedia('(max-width: 760px)'), reduceMq = window.matchMedia('(prefers-reduced-motion: reduce)');
  function describe() {
    mode.textContent = (phoneMq.matches ? 'PHONE CONCEPT' : 'DESKTOP CONCEPT') + ' / ' + window.innerWidth + ' WIDE' + (reduceMq.matches ? ' / REDUCED MOTION ON' : '');
  }
  window.addEventListener('resize', describe); describe();
  fromHash(false);
})();
