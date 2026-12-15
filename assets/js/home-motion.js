// Home page scroll storytelling: the hero recedes, a statement lights up word by word,
// sections rise into view, research areas turn over one sheet at a time, and papers sit in a swipeable row.
(function () {
  var root = document.documentElement;
  var home = document.querySelector('.ax-home');
  if (!home) return;

  // Paper gallery: the buttons move one tile at a time; touch and trackpads scroll it directly.
  home.querySelectorAll('.ax-gallery').forEach(function (gallery) {
    var track = gallery.querySelector('.ax-gallery-track');
    var buttons = gallery.querySelectorAll('.ax-gallery-nav button');
    function step() { var tile = track.querySelector('li'); return tile ? tile.getBoundingClientRect().width + 20 : 320; }
    function sync() {
      var max = track.scrollWidth - track.clientWidth - 2;
      if (gallery.classList.contains('is-flowing')) return;
      buttons[0].disabled = track.scrollLeft <= 2;
      buttons[1].disabled = track.scrollLeft >= max;
      gallery.classList.toggle('is-static', max <= 2);
    }
    buttons.forEach(function (button) {
      button.addEventListener('click', function () { track.scrollBy({ left: step() * Number(button.dataset.dir), behavior: 'smooth' }); });
    });
    track.addEventListener('scroll', sync, { passive: true });
    window.addEventListener('resize', sync);
    sync();

    // Flow: the tiles drift from left to right without end, like the collaborator logos.
    // The list is doubled so the loop has no seam. It waits while the pointer or keyboard focus is on the
    // gallery and while it is off screen; with reduced motion it stays a plain scrolling list.
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;
    var originals = Array.prototype.slice.call(track.children);
    if (originals.length < 2) return;
    originals.forEach(function (tile) {
      var copy = tile.cloneNode(true);
      copy.setAttribute('aria-hidden', 'true');
      copy.querySelectorAll('a').forEach(function (link) { link.tabIndex = -1; });
      track.appendChild(copy);
    });
    gallery.classList.add('is-flowing');
    gallery.classList.remove('is-static');
    buttons.forEach(function (button) { button.disabled = false; });
    function span() { return track.children[originals.length].offsetLeft - track.children[0].offsetLeft; }
    function wrap(x) { var w = span(); while (x <= 0) x += w; while (x > w) x -= w; return x; }
    var pos = span(), holds = 0, visible = false, last = 0;
    track.scrollLeft = pos;
    function hold() { holds += 1; }
    function release() { holds = Math.max(0, holds - 1); pos = wrap(track.scrollLeft); track.scrollLeft = pos; }
    gallery.addEventListener('pointerenter', function (event) { if (event.pointerType === 'mouse') hold(); });
    gallery.addEventListener('pointerleave', function (event) { if (event.pointerType === 'mouse') release(); });
    gallery.addEventListener('focusin', hold);
    gallery.addEventListener('focusout', release);
    gallery.addEventListener('touchstart', hold, { passive: true });
    gallery.addEventListener('touchend', function () { setTimeout(release, 4000); }, { passive: true });
    // Keep manual scrolling endless too.
    track.addEventListener('scroll', function () {
      if (!holds) return;
      var max = track.scrollWidth - track.clientWidth - 2;
      if (track.scrollLeft <= 1) track.scrollLeft += span();
      else if (track.scrollLeft >= max) track.scrollLeft -= span();
    }, { passive: true });
    new IntersectionObserver(function (entries) { visible = entries[0].isIntersecting; }, { threshold: 0.2 }).observe(gallery);
    function flow(now) {
      var dt = Math.min(64, now - (last || now)); last = now;
      if (!holds && visible && !document.hidden) { pos = wrap(pos - dt * 0.045); track.scrollLeft = pos; }
      requestAnimationFrame(flow);
    }
    requestAnimationFrame(flow);
  });

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;
  root.classList.add('motion');

  // Rise into view. Items that share a parent follow one another.
  var groups = ['.ax-head > *', '.ax-gallery', '.student-highlights > li', '.ax-news-item', '.ax-more', '.ax-note', '.ax-cta > *', '.home-collaborators'];
  var targets = [];
  groups.forEach(function (selector) {
    var seen = new Map();
    home.querySelectorAll(selector).forEach(function (el) {
      var order = seen.get(el.parentNode) || 0;
      seen.set(el.parentNode, order + 1);
      el.classList.add('reveal');
      el.style.setProperty('--reveal-delay', Math.min(order, 5) * 0.09 + 's');
      targets.push(el);
    });
  });
  var revealer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-in');
      revealer.unobserve(entry.target);
    });
  }, { rootMargin: '0px 0px -10% 0px', threshold: 0.06 });
  targets.forEach(function (el) { revealer.observe(el); });

  // Statement: split into words that brighten as the paragraph crosses the window.
  var statement = home.querySelector('.ax-statement-text');
  var words = [];
  if (statement) {
    var text = statement.textContent.trim();
    statement.setAttribute('aria-label', text);
    statement.textContent = '';
    text.split(/\s+/).forEach(function (word, i) {
      if (i) statement.appendChild(document.createTextNode(' '));
      var span = document.createElement('span');
      span.textContent = word;
      span.setAttribute('aria-hidden', 'true');
      statement.appendChild(span);
      words.push(span);
    });
  }

  var deck = home.querySelector('.research-stories');
  var cards = deck ? Array.prototype.slice.call(deck.children) : [];
  var wide = window.matchMedia('(min-width: 901px) and (min-height: 620px)');
  var hero = home.querySelector('.ax-hero');
  var queued = false;
  function setDeck() { if (deck) deck.classList.toggle('is-deck', wide.matches); update(); }
  function update() {
    queued = false;
    var vh = window.innerHeight;
    if (hero) {
      var p = Math.max(0, Math.min(1, window.scrollY / (hero.offsetHeight * 0.8)));
      hero.style.setProperty('--hero-p', p.toFixed(3));
    }
    if (statement && words.length) {
      var box = statement.getBoundingClientRect();
      // Starts as the block enters the viewport and finishes just before it is vertically centred.
      var progress = (vh * 0.92 - box.top) / (vh * 0.37 + box.height / 2);
      var lit = Math.max(0, Math.min(1, progress)) * (words.length + 1);
      words.forEach(function (word, i) { word.style.opacity = (0.16 + 0.84 * Math.max(0, Math.min(1, lit - i))).toFixed(2); });
    }
    if (!deck || !deck.classList.contains('is-deck')) return;
    cards.forEach(function (card, i) {
      var next = cards[i + 1], cover = 0;
      if (next) {
        var a = card.getBoundingClientRect(), b = next.getBoundingClientRect();
        cover = Math.max(0, Math.min(1, (a.bottom - b.top) / a.height));
      }
      card.style.setProperty('--cover', cover.toFixed(3));
    });
  }
  function queue() { if (!queued) { queued = true; requestAnimationFrame(update); } }
  window.addEventListener('scroll', queue, { passive: true });
  window.addEventListener('resize', queue);
  if (wide.addEventListener) wide.addEventListener('change', setDeck);
  setDeck();
})();
