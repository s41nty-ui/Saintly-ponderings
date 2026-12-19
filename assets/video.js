// Saintly Ponderings: an article can have a short silent video in place of its photo ("video:" in the article).
// It plays once each time it comes into view. On phones and tablets, tapping it opens it full screen;
// on desktop it is part of the link to the article, like a photo.
(function () {
  var vids = document.querySelectorAll('.row-pic video');
  if (!vids.length) return;
  var still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  function play(v) { var p = v.play(); if (p) p.catch(function () {}); }
  if (!still && 'IntersectionObserver' in window) {
    var seen = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        var v = e.target;
        if (e.isIntersecting && e.intersectionRatio >= .5) { if (v.ended) v.currentTime = 0; play(v); }
        else if (!v.controls && e.intersectionRatio < .1) { v.pause(); if (v.readyState) v.currentTime = 0; }
      });
    }, { threshold: [0, .1, .5] });
    vids.forEach(function (v) { seen.observe(v); });
  }
  document.addEventListener('click', function (e) {
    var hit = e.target.closest && e.target.closest('a.row .row-pic'), v = hit && hit.querySelector('video');
    if (!v) return;
    if (document.fullscreenElement === v) { e.preventDefault(); return; }   // using the full-screen controls
    if (e.ctrlKey || e.metaKey || e.shiftKey || matchMedia('(min-width: 900px)').matches) return;
    var open = v.requestFullscreen || v.webkitEnterFullscreen;
    if (!open) return;
    e.preventDefault();
    if (v.readyState) v.currentTime = 0;
    v.controls = true;
    play(v);
    try { var p = open.call(v); if (p && p.catch) p.catch(function () { v.controls = false; }); } catch (err) { v.controls = false; }
  });
  document.addEventListener('fullscreenchange', function () { if (!document.fullscreenElement) vids.forEach(function (v) { v.controls = false; }); });
  vids.forEach(function (v) { v.addEventListener('webkitendfullscreen', function () { v.controls = false; }); });
})();
