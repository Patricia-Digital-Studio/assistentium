(function () {
  document.addEventListener('DOMContentLoaded', function () {
    /* Menü */
    var nav = document.getElementById('nav');
    var btn = document.querySelector('.menu-btn');
    var desktop = window.matchMedia('(min-width: 1040px)');
    function setMenu(open) {
      btn.setAttribute('aria-expanded', String(open));
      btn.textContent = open ? 'Schließen' : 'Menü';
      nav.hidden = !open && !desktop.matches;
    }
    btn.addEventListener('click', function () { setMenu(btn.getAttribute('aria-expanded') !== 'true'); });
    desktop.addEventListener('change', function () { setMenu(false); });
    nav.addEventListener('click', function (e) { if (e.target.closest('a') && !desktop.matches) setMenu(false); });
    setMenu(false);

    /* Untermenü (Desktop: Klick auf Pfeil, Hover; Escape schließt) */
    document.querySelectorAll('.has-sub').forEach(function (li) {
      var tg = li.querySelector('.sub-toggle');
      function setSub(open) { li.classList.toggle('open', open); tg.setAttribute('aria-expanded', String(open)); }
      tg.addEventListener('click', function () { setSub(!li.classList.contains('open')); });
      li.addEventListener('keydown', function (e) { if (e.key === 'Escape' && li.classList.contains('open')) { setSub(false); tg.focus(); } });
      li.addEventListener('focusout', function (e) { if (!li.contains(e.relatedTarget)) setSub(false); });
      document.addEventListener('click', function (e) { if (!li.contains(e.target)) setSub(false); });
    });

    /* Imagefilm: Zwei-Klick-Lösung, YouTube lädt erst nach Klick */
    var video = document.getElementById('video');
    var start = document.getElementById('video-start');
    if (video && start) {
      start.addEventListener('click', function () {
        var f = document.createElement('iframe');
        f.src = 'https://www.youtube-nocookie.com/embed/' + video.getAttribute('data-yt') + '?autoplay=1&rel=0&modestbranding=1';
        f.title = 'Imagefilm ASSISTENTIUM';
        f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
        f.allowFullscreen = true;
        f.referrerPolicy = 'strict-origin-when-cross-origin';
        video.innerHTML = '';
        video.appendChild(f);
        f.focus();
      });
    }

    /* Sprungmarken: aktiven Abschnitt markieren */
    var jumpLinks = document.querySelectorAll('.jump a[href^="#"]');
    if (jumpLinks.length && 'IntersectionObserver' in window) {
      var map = {};
      jumpLinks.forEach(function (a) { var s = document.querySelector(a.getAttribute('href')); if (s) map[s.id] = a; });
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) {
            jumpLinks.forEach(function (a) { a.removeAttribute('aria-current'); });
            var a = map[en.target.id]; if (a) { a.setAttribute('aria-current', 'true'); a.scrollIntoView({ block: 'nearest', inline: 'nearest' }); }
          }
        });
      }, { rootMargin: '-40% 0px -55% 0px' });
      Object.keys(map).forEach(function (id) { io.observe(document.getElementById(id)); });
    }

    /* Stellenanzeige per Anker öffnen */
    function openFromHash() {
      var t = location.hash && document.getElementById(location.hash.slice(1));
      if (t && t.tagName === 'DETAILS') { t.open = true; t.scrollIntoView(); }
    }
    window.addEventListener('hashchange', openFromHash);
    openFromHash();

    /* IBAN kopieren */
    document.querySelectorAll('[data-copy]').forEach(function (b) {
      b.addEventListener('click', function () {
        var text = b.getAttribute('data-copy');
        var done = function () { var t = b.textContent; b.textContent = 'Kopiert'; setTimeout(function () { b.textContent = t; }, 1600); };
        if (navigator.clipboard) navigator.clipboard.writeText(text).then(done, function () {});
      });
    });
  });
})();
