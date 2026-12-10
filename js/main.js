/* UkrainiX homepage: a few small helpers.
   The page still shows all its content without them; they add
   1) the phone menu, the see-through header at the top of the page and the highlighted menu link,
   2) tabs, 3) slider arrows, 4) the running line of achievements and its pause button.
   You don't need to change this file to update text, news or photos. */
(function () {
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* 1. Phone menu */
  var header = document.querySelector('.site-header');
  var menuBtn = document.querySelector('.menu-btn');
  if (header && menuBtn) {
    var setMenu = function (open) {
      header.classList.toggle('is-open', open);
      menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Menu');
    };
    menuBtn.addEventListener('click', function () {
      setMenu(!header.classList.contains('is-open'));
    });
    header.querySelectorAll('.nav a').forEach(function (link) {
      link.addEventListener('click', function () { setMenu(false); });
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && header.classList.contains('is-open')) {
        setMenu(false);
        menuBtn.focus();
      }
    });
  }

  /* 1b. Phones and tablets: the header is see-through over the blue top of the page
     and turns solid blue as soon as you scroll. */
  if (header) {
    var onScroll = function () { header.classList.toggle('is-top', window.scrollY < 10); };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* 1c. Highlights the menu link of the section you are looking at (yellow mark in the sidebar). */
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.nav a[href^="#"]'));
  if (navLinks.length && 'IntersectionObserver' in window) {
    var linkFor = {};
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        navLinks.forEach(function (a) { a.removeAttribute('aria-current'); });
        if (linkFor[entry.target.id]) linkFor[entry.target.id].setAttribute('aria-current', 'location');
      });
    }, { rootMargin: '-45% 0px -54% 0px' }); // a thin line across the middle of the screen
    navLinks.forEach(function (a) {
      var section = document.getElementById(a.getAttribute('href').slice(1));
      if (section) { linkFor[section.id] = a; spy.observe(section); }
    });
    var top = document.getElementById('top');
    if (top) spy.observe(top); // back at the top: no link highlighted
  }

  /* 2. Tabs: any element with data-tabs. Each tab button names its panel in aria-controls. */
  document.querySelectorAll('[data-tabs]').forEach(function (box) {
    var tabs = Array.prototype.slice.call(box.querySelectorAll('[role="tab"]'));

    function select(tab, moveFocus) {
      tabs.forEach(function (t, i) {
        var on = t === tab;
        t.setAttribute('aria-selected', on ? 'true' : 'false');
        t.tabIndex = on ? 0 : -1;
        document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
        if (on) box.style.setProperty('--active', i); // moves the timeline arrow
      });
      if (moveFocus) tab.focus();
    }

    tabs.forEach(function (tab, i) {
      tab.addEventListener('click', function () { select(tab, false); });
      tab.addEventListener('keydown', function (e) {
        var next = null;
        if (e.key === 'ArrowRight') next = tabs[(i + 1) % tabs.length];
        if (e.key === 'ArrowLeft') next = tabs[(i - 1 + tabs.length) % tabs.length];
        if (e.key === 'Home') next = tabs[0];
        if (e.key === 'End') next = tabs[tabs.length - 1];
        if (next) { e.preventDefault(); select(next, true); }
      });
    });
  });

  /* 3. Sliders: arrows scroll one slide. After the last slide, "next" goes back to the first. */
  document.querySelectorAll('[data-slider]').forEach(function (slider) {
    var track = slider.querySelector('.slider__track');
    var behavior = reduceMotion ? 'auto' : 'smooth';
    function go(direction) {
      var max = track.scrollWidth - track.clientWidth - 4;
      if (direction > 0 && track.scrollLeft >= max) {
        track.scrollTo({ left: 0, behavior: behavior });
      } else if (direction < 0 && track.scrollLeft <= 4) {
        track.scrollTo({ left: track.scrollWidth, behavior: behavior });
      } else {
        track.scrollBy({ left: direction * track.clientWidth, behavior: behavior });
      }
    }
    slider.querySelector('[data-prev]').addEventListener('click', function () { go(-1); });
    slider.querySelector('[data-next]').addEventListener('click', function () { go(1); });
  });

  /* 4. Running line: copies the awards once so the row loops without a gap.
     Hovering pauses it, and so does the pause button next to the title.
     Skipped for people who turned on "reduce motion": they get a row they can scroll. */
  var ticker = document.querySelector('.ticker');
  var pauseBtn = document.querySelector('.ticker-toggle');
  if (ticker && !reduceMotion) {
    var row = ticker.querySelector('.ticker__track');
    Array.prototype.slice.call(row.children).forEach(function (item) {
      var copy = item.cloneNode(true);
      copy.setAttribute('aria-hidden', 'true');
      row.appendChild(copy);
    });
    ticker.classList.add('is-ready');
    if (pauseBtn) {
      pauseBtn.hidden = false;
      pauseBtn.addEventListener('click', function () {
        var paused = ticker.classList.toggle('is-paused');
        pauseBtn.setAttribute('aria-pressed', paused ? 'true' : 'false');
      });
    }
  }
})();
