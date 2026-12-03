// Home page scroll storytelling: elements rise into view, numbers count up,
// and the research areas turn over one sheet at a time.
(function () {
  var root = document.documentElement;
  var home = document.querySelector('.lab-home');
  if (!home || window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;
  root.classList.add('motion');

  // Rise into view. Items that share a parent follow one another.
  var groups = ['.home-stats dl > div', '.home-glance', '.section-heading', '.home-join > *', '.spotlight-intro > *', '.spotlight-paper', '.student-highlights > li', '.people-link', '.home-news > div:first-child', '.news-item'];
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
  }, { rootMargin: '0px 0px -12% 0px', threshold: 0.08 });
  targets.forEach(function (el) { revealer.observe(el); });

  // Numbers count up once.
  var counter = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      counter.unobserve(entry.target);
      var el = entry.target, goal = parseInt(el.textContent, 10), began = 0;
      if (!goal) return;
      function tick(now) {
        if (!began) began = now;
        var p = Math.min(1, (now - began) / 1300);
        el.textContent = Math.round(goal * (1 - Math.pow(1 - p, 3)));
        if (p < 1) requestAnimationFrame(tick);
      }
      el.textContent = '0';
      requestAnimationFrame(tick);
    });
  }, { threshold: 0.6 });
  home.querySelectorAll('.home-stats dd').forEach(function (el) { counter.observe(el); });

  // Research areas: each sheet stays in place while the next one slides over it.
  var deck = home.querySelector('.research-stories');
  var cards = deck ? Array.prototype.slice.call(deck.children) : [];
  var wide = window.matchMedia('(min-width: 901px) and (min-height: 620px)');
  var hero = home.querySelector('.home-hero');
  var queued = false;
  function setDeck() { if (deck) deck.classList.toggle('is-deck', wide.matches); update(); }
  function update() {
    queued = false;
    if (hero) {
      var p = Math.max(0, Math.min(1, window.scrollY / (hero.offsetHeight * 0.75)));
      hero.style.setProperty('--hero-p', p.toFixed(3));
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
