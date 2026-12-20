// Saintly Ponderings: an article can have a short silent video in place of its photo ("video:" in the article).
// It plays once each time it comes into view. Clicking or tapping it opens it full screen (photo.js).
(function () {
  var vids = document.querySelectorAll('.row-pic video, .art-pic video');
  if (!vids.length) return;
  var still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  function play(v) { var p = v.play(); if (p) p.catch(function () {}); }
  if (!still && 'IntersectionObserver' in window) {
    var seen = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        var v = e.target;
        if (e.isIntersecting && e.intersectionRatio >= .5) { if (v.ended) v.currentTime = 0; play(v); }
        else if (e.intersectionRatio < .1) { v.pause(); if (v.readyState) v.currentTime = 0; }
      });
    }, { threshold: [0, .1, .5] });
    vids.forEach(function (v) { seen.observe(v); });
  }
})();
