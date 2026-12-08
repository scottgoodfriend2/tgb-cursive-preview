// reveal on scroll
(function () {
  var els = document.querySelectorAll('.rv');
  if (!('IntersectionObserver' in window)) { els.forEach(function (el) { el.classList.add('in'); }); return; }
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target); } });
  }, { threshold: 0.08 });
  els.forEach(function (el, i) { el.style.transitionDelay = (i % 4) * 0.06 + 's'; io.observe(el); });
  // anything already on screen (or a tall element that never hits the threshold) shows after a beat
  setTimeout(function () { els.forEach(function (el) { if (el.getBoundingClientRect().top < innerHeight) el.classList.add('in'); }); }, 600);
})();
// mobile menu
(function () {
  var b = document.querySelector('.burger'), n = document.getElementById('navlinks');
  if (!b || !n) return;
  b.addEventListener('click', function () {
    var open = n.classList.toggle('open');
    b.setAttribute('aria-expanded', String(open));
  });
})();
// links to other sites: the mockup pages sit in a frame inside the preview, where a new-tab link can be
// swallowed. Hand the click to the outer page so it opens the same way a top-level link does.
(function () {
  document.addEventListener('click', function (ev) {
    var a = ev.target && ev.target.closest ? ev.target.closest('a[href]') : null;
    if (!a) return;
    var href = a.getAttribute('href') || '';
    if (!/^https?:\/\//i.test(href)) return;
    if (window.parent === window) return;
    try {
      var d = window.parent.document, p = d.createElement('a');
      p.href = href; p.target = '_blank'; p.rel = 'noopener';
      p.style.display = 'none';
      d.body.appendChild(p);
      ev.preventDefault();
      p.click();
      setTimeout(function () { p.remove(); }, 0);
    } catch (e) { /* different origin: let the normal link run */ }
  });
})();
