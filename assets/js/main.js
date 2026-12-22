/* Roaa Ahmed — portfolio interactions
   No dependencies. Everything degrades gracefully if this file fails to load. */

(function () {
  var root = document.documentElement;
  root.classList.remove('no-js');
  root.classList.add('js');

  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---- stagger delays from data-d ---- */
  document.querySelectorAll('[data-d]').forEach(function (el) {
    el.style.setProperty('--d', el.getAttribute('data-d'));
  });

  /* ---- sticky nav ---- */
  var nav = document.getElementById('nav');
  function onScroll() {
    if (window.scrollY > 24) nav.classList.add('is-stuck');
    else nav.classList.remove('is-stuck');
  }
  if (nav) { onScroll(); window.addEventListener('scroll', onScroll, { passive: true }); }

  /* ---- footer year ---- */
  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  /* ==========================================================================
     LIGHTBOX — one viewer for videos and images, built on demand
     ========================================================================== */
  var box = document.getElementById('lightbox');
  var lastFocus = null;

  function openViewer(html, label, autoplay) {
    if (!box) return;
    lastFocus = document.activeElement;
    box.innerHTML = html + '<button class="lightbox__close" aria-label="Close">✕</button>';
    box.hidden = false;
    document.body.style.overflow = 'hidden';
    var media = box.querySelector('video, img');
    if (autoplay && media && media.play) {
      var p = media.play();
      if (p && p.catch) p.catch(function () {});
    }
    var close = box.querySelector('.lightbox__close');
    if (close) close.focus();
  }

  function closeViewer() {
    if (!box || box.hidden) return;
    var v = box.querySelector('video');
    if (v) { v.pause(); v.removeAttribute('src'); v.load(); }
    box.hidden = true;
    box.innerHTML = '';
    document.body.style.overflow = galleryOpen ? 'hidden' : '';
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  if (box) {
    box.addEventListener('click', function (e) {
      if (e.target === box || e.target.classList.contains('lightbox__close')) closeViewer();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key !== 'Escape') return;
      if (box && !box.hidden) { closeViewer(); return; }
      if (galleryOpen) closeGroup();
    });
  }

  /* ==========================================================================
     VIDEO GRID — built from window.PORTFOLIO_VIDEOS (assets/js/data.js)
     ========================================================================== */
  var vGrid = document.getElementById('video-grid');
  var clips = window.PORTFOLIO_VIDEOS || [];

  if (vGrid && clips.length) {
    if (clips.length === 1) vGrid.classList.add('grid-video--single');
    if (clips.length === 2) vGrid.classList.add('grid-video--pair');
    if (clips.length === 5) vGrid.classList.add('grid-video--five');
    clips.forEach(function (clip, i) {
      var card = document.createElement('article');
      card.className = 'video reveal';
      card.style.setProperty('--d', String(i % 3));

      var frame;
      if (clip.src) {
        frame = document.createElement('button');
        frame.type = 'button';
        frame.className = 'video__frame';
        frame.setAttribute('aria-label', 'Play ' + (clip.title || 'video'));
        frame.innerHTML =
          '<img src="' + clip.poster + '" alt="" loading="lazy" />' +
          (clip.label ? '<span class="video__label">' + clip.label + '</span>' : '') +
          '<span class="play" aria-hidden="true">▶</span>';
        frame.addEventListener('click', function () {
          openViewer(
            '<video src="' + clip.src + '" controls playsinline preload="auto" aria-label="' +
            (clip.title || 'Video') + '"></video>',
            clip.title, true
          );
        });
      } else {
        frame = document.createElement('div');
        frame.className = 'video__frame slot';
        frame.innerHTML =
          '<span class="slot__label">' + (clip.label || 'Video') + '</span>' +
          '<span class="slot__hint">' + (clip.slot || 'add a clip') + '</span>' +
          '<span class="play" aria-hidden="true">▶</span>';
      }
      card.appendChild(frame);

      var h = document.createElement('h3');
      h.className = 'video__title';
      h.textContent = clip.title || '';
      card.appendChild(h);

      if (clip.meta) {
        var m = document.createElement('p');
        m.className = 'video__meta';
        m.textContent = clip.meta;
        card.appendChild(m);
      }
      vGrid.appendChild(card);
    });
  }

  /* ==========================================================================
     DESIGN — one card per category, built from window.PORTFOLIO_DESIGN.
     A card shows the group's cover piece and how many pieces it holds.
     Clicking it opens the whole set; any piece in the set opens full size.
     ========================================================================== */
  var dRoot = document.getElementById('design-grid');
  var groups = window.PORTFOLIO_DESIGN || [];
  var gallery = null;
  var galleryOpen = false;
  var galleryReturn = null;

  function closeGroup() {
    if (!gallery || gallery.hidden) return;
    gallery.hidden = true;
    gallery.innerHTML = '';
    galleryOpen = false;
    document.body.style.overflow = '';
    if (galleryReturn && galleryReturn.focus) galleryReturn.focus();
  }

  function openGroup(group, opener) {
    if (!gallery) {
      gallery = document.createElement('div');
      gallery.className = 'gallery';
      gallery.hidden = true;
      document.body.appendChild(gallery);
      gallery.addEventListener('click', function (e) {
        if (e.target === gallery) closeGroup();
      });
    }

    var count = group.items.length;
    var pieces = group.items.map(function (piece, i) {
      var caption = '<strong>' + (piece.title || '') + '</strong>' +
        (piece.meta ? '<span>' + piece.meta + '</span>' : '');
      if (!piece.src) {
        return '<div class="gallery__item">' + caption + '</div>';
      }
      return '<button type="button" class="gallery__item" data-i="' + i + '">' +
        '<img src="' + piece.src + '" alt="' + (piece.alt || piece.title || '') + '" loading="lazy" />' +
        caption + '</button>';
    }).join('');

    /* columns: one per piece up to four, and three when that fills the rows */
    var cols = count <= 4 ? count : (count % 3 === 0 ? 3 : 4);
    if (count === 0) cols = 1;

    gallery.innerHTML =
      '<div class="gallery__panel" role="dialog" aria-modal="true" aria-label="' + group.kind + '"' +
        ' style="--n:' + cols + '; max-width: min(1120px, ' + (cols * 300) + 'px)">' +
        '<header class="design-group__head">' +
          '<h3 class="design-group__title">' + group.kind + '</h3>' +
          '<span class="design-group__count">' + count + (count === 1 ? ' piece' : ' pieces') + '</span>' +
          '<button type="button" class="gallery__close" aria-label="Close">✕</button>' +
        '</header>' +
        '<div class="gallery__grid">' + pieces + '</div>' +
      '</div>';

    gallery.hidden = false;
    galleryOpen = true;
    galleryReturn = opener || null;
    document.body.style.overflow = 'hidden';

    gallery.querySelectorAll('.gallery__item[data-i]').forEach(function (btn) {
      var piece = group.items[Number(btn.getAttribute('data-i'))];
      btn.addEventListener('click', function () {
        openViewer('<img src="' + piece.src + '" alt="' + (piece.alt || piece.title || '') + '" />',
          piece.title, false);
      });
    });
    var closeBtn = gallery.querySelector('.gallery__close');
    if (closeBtn) { closeBtn.addEventListener('click', closeGroup); closeBtn.focus(); }
  }

  if (dRoot && groups.length) {
    groups.forEach(function (group, gi) {
      var cover = group.cover;
      if (!cover) {
        group.items.some(function (piece) { if (piece.src) { cover = piece.src; return true; } return false; });
      }
      var count = group.items.length;
      var card = document.createElement('button');
      card.type = 'button';
      card.className = 'design-card reveal';
      card.style.setProperty('--d', String(gi % 3));
      card.setAttribute('aria-label', 'Open the ' + group.kind + ' set, ' + count +
        (count === 1 ? ' piece' : ' pieces'));
      card.innerHTML =
        '<span class="design-card__cover">' +
          (cover ? '<img src="' + cover + '" alt="" loading="lazy" />' : '') +
        '</span>' +
        '<span class="design-card__body">' +
          '<span class="design-card__name">' + group.kind + '</span>' +
          '<span class="design-card__count">' + count + (count === 1 ? ' piece' : ' pieces') + '</span>' +
        '</span>' +
        '<span class="design-card__hint">View the set ↗</span>';
      card.addEventListener('click', function () { openGroup(group, card); });
      dRoot.appendChild(card);
    });
  }

  /* ==========================================================================
     SCROLL REVEALS — last, so the built cards are included
     ========================================================================== */
  var revealEls = document.querySelectorAll('.reveal');
  if (reduce || !('IntersectionObserver' in window)) {
    revealEls.forEach(function (el) { el.classList.add('is-in'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -12% 0px', threshold: 0.08 });
    revealEls.forEach(function (el) { io.observe(el); });
  }

  /* ---- gentle parallax on the portrait (desktop only) ---- */
  var frameEl = document.querySelector('.portrait__frame');
  if (frameEl && !reduce && window.matchMedia('(min-width: 861px)').matches) {
    var ticking = false;
    window.addEventListener('scroll', function () {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(function () {
        var rect = frameEl.getBoundingClientRect();
        var progress = (rect.top + rect.height / 2 - window.innerHeight / 2) / window.innerHeight;
        frameEl.style.transform = 'translateY(' + (progress * -10).toFixed(2) + 'px)';
        ticking = false;
      });
    }, { passive: true });
  }
})();
