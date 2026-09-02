(function () {
  var burger = document.getElementById('burger');
  var links = document.getElementById('navLinks');
  if (burger && links) {
    burger.addEventListener('click', function () { links.classList.toggle('open'); });
    links.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () { links.classList.remove('open'); });
    });
  }

  var hidden = document.querySelectorAll('.reveal');
  var showAll = function () {
    hidden.forEach(function (el) { el.classList.add('in'); });
  };
  if (!('IntersectionObserver' in window)) {
    showAll();
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { threshold: 0.12 });
    hidden.forEach(function (el) { io.observe(el); });
    // Content must never stay invisible if the observer misses an element.
    setTimeout(showAll, 4000);
  }

  // Thumbnail stands in for the player until clicked, so the page stays fast
  // and the video plays with sound instead of as a silent background loop.
  document.querySelectorAll('.video-play').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var id = btn.dataset.video;
      var watchUrl = 'https://www.youtube.com/watch?v=' + id;

      // YouTube refuses to embed on a file:// page, so open the real tab instead
      // of swapping in a frame that can only fail.
      if (location.protocol === 'file:') {
        window.open(watchUrl, '_blank', 'noopener');
        return;
      }

      var card = btn.closest('.video-card');
      var frame = document.createElement('iframe');
      frame.src = 'https://www.youtube-nocookie.com/embed/' + id +
        '?autoplay=1&playsinline=1&rel=0&modestbranding=1';
      frame.title = btn.dataset.title || 'Video';
      frame.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
      frame.setAttribute('allowfullscreen', '');

      var loaded = false;
      frame.addEventListener('load', function () { loaded = true; });
      btn.replaceWith(frame);

      // Blockers and strict privacy settings can silently swallow the embed.
      setTimeout(function () {
        if (loaded || !card) return;
        var note = document.createElement('a');
        note.className = 'video-blocked';
        note.href = watchUrl;
        note.target = '_blank';
        note.rel = 'noopener';
        note.textContent = 'Having trouble? Watch on YouTube';
        card.appendChild(note);
      }, 5000);
    });
  });
})();

// Blog topic filter. Progressive enhancement: with JS off every post stays visible.
(function () {
  var filters = document.getElementById('blogFilters');
  var grid = document.getElementById('blogGrid');
  if (!filters || !grid) return;

  var chips = filters.querySelectorAll('.f-chip');
  var cards = grid.querySelectorAll('.post-card');
  var empty = document.getElementById('noPosts');

  function apply(cat) {
    var shown = 0;
    cards.forEach(function (card) {
      var match = cat === 'all' || card.dataset.cat === cat;
      card.hidden = !match;
      if (match) { shown++; card.classList.add('in'); }
    });
    chips.forEach(function (c) {
      c.setAttribute('aria-pressed', String(c.dataset.filter === cat));
    });
    if (empty) empty.hidden = shown > 0;
  }

  chips.forEach(function (chip) {
    chip.addEventListener('click', function () { apply(chip.dataset.filter); });
  });
})();
