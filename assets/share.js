// Saintly Ponderings: the Share button on each article. Phones open their own share menu;
// computers copy the link. The button stays hidden if JavaScript is off.
(function () {
  var b = document.querySelector('[data-share]');
  if (!b) return;
  var label = b.querySelector('span'), words = label.textContent, timer;
  var link = document.querySelector('link[rel="canonical"]').href;
  function say(t) { label.textContent = t; clearTimeout(timer); timer = setTimeout(function () { label.textContent = words; }, 2500); }
  function copy() {
    var ask = function () { window.prompt('Copy this link:', link); };
    if (navigator.clipboard) navigator.clipboard.writeText(link).then(function () { say('Link copied'); }, ask); else ask();
  }
  b.hidden = false;
  b.addEventListener('click', function () {
    if (navigator.share && matchMedia('(pointer: coarse)').matches)
      navigator.share({ title: b.getAttribute('data-share'), url: link }).catch(function (e) { if (e.name !== 'AbortError') copy(); });
    else copy();
  });
})();
