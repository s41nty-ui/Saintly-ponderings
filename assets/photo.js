// Saintly Ponderings: on phones and tablets, tapping an article's photo on the homepage or a section
// page shows the whole picture full screen (a video opens the same way, so the phone doesn't turn it sideways). The title and arrow still open the article.
// Desktop (900px and up) is unchanged: the photo is part of the link to the article.
(function () {
  if (!window.HTMLDialogElement) return;   // very old browser: the photo keeps opening the article
  var box, pic, film;

  function build() {
    var css = document.createElement('style');
    css.textContent =
      '.photo-box{position:fixed;inset:0;width:100%;height:100%;max-width:none;max-height:none;margin:0;padding:0;border:0;background:rgba(12,6,7,.94);overflow:hidden}' +
      '.photo-box[open]{display:grid;place-items:center;animation:photo-in .2s ease-out}' +
      '.photo-box::backdrop{background:transparent}' +
      '.photo-box img,.photo-box video{display:block;max-width:100vw;max-height:100vh;max-height:100dvh;width:auto;height:auto;object-fit:contain}' +
      '.photo-box [hidden]{display:none}.photo-box video{width:100vw}' +
      '.photo-box button{position:absolute;top:calc(12px + env(safe-area-inset-top));right:12px;width:48px;height:48px;display:grid;place-items:center;border:0;border-radius:50%;background:rgba(12,6,7,.72);color:#fff;cursor:pointer;transition:transform .2s cubic-bezier(.2,1.4,.4,1),opacity .15s}' +
      '.photo-box button:hover{opacity:.85}.photo-box button:active{transform:scale(.92)}' +
      '.photo-box button:focus-visible{outline:3px solid #fff;outline-offset:2px}' +
      'html.photo-open{overflow:hidden}' +
      '@keyframes photo-in{from{opacity:0}}' +
      '@media (prefers-reduced-motion:reduce){.photo-box[open]{animation:none}.photo-box button{transition:none}}';
    document.head.appendChild(css);
    box = document.createElement('dialog');
    box.className = 'photo-box';
    box.setAttribute('aria-label', 'Picture');
    box.innerHTML = '<img alt=""><video muted loop playsinline hidden></video><button type="button" aria-label="Close picture"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19"/></svg></button>';
    pic = box.querySelector('img');
    film = box.querySelector('video');
    film.muted = true;
    document.body.appendChild(box);
    box.addEventListener('click', function () { box.close(); });   // the X, or anywhere on the screen
    box.addEventListener('close', function () {
      document.documentElement.classList.remove('photo-open');
      film.pause();
      if (history.state && history.state.photo) history.back();
    });
    // The phone's Back button closes the picture instead of leaving the page
    window.addEventListener('popstate', function () { if (box.open) box.close(); });
  }

  document.addEventListener('click', function (e) {
    var hit = e.target.closest && e.target.closest('a.row .row-pic');
    if (!hit || e.ctrlKey || e.metaKey || e.shiftKey || matchMedia('(min-width: 900px)').matches) return;
    var img = hit.querySelector('img'), vid = hit.querySelector('video');
    if (!img && !vid) return;
    e.preventDefault();
    if (!box) build();
    if (box.open) return;
    pic.hidden = !!vid;
    film.hidden = !vid;
    if (vid) {
      vid.pause();
      film.poster = vid.poster;
      film.setAttribute('aria-label', vid.getAttribute('aria-label') || 'Video');
      if (film.src !== vid.src) film.src = vid.src; else film.currentTime = 0;
      var p = film.play();
      if (p) p.catch(function () {});
    } else {
      pic.src = img.currentSrc || img.src;
      pic.alt = img.alt;
    }
    document.documentElement.classList.add('photo-open');
    box.showModal();
    history.pushState({ photo: true }, '');
  });
})();
