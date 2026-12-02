/* Polyduck Tech – Interaktion: Mobilmenü, 3D-Neigung der Karten, Hero-Parallax. Keine externen Abhängigkeiten. */
(function () {
  var btn = document.getElementById('menu-btn');
  var nav = document.getElementById('mobile-nav');
  if (btn && nav) {
    var close = function () { nav.classList.remove('is-open'); btn.setAttribute('aria-expanded', 'false'); };
    btn.addEventListener('click', function () {
      var open = nav.classList.toggle('is-open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    nav.addEventListener('click', function (e) { if (e.target.closest('a, button')) close(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
  }

  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  if (reduce || !fine) return;

  // 3D-Neigung (nur kleine Karten, keine großen Bedienflächen wie Demo/Rechner)
  var cards = Array.prototype.slice.call(document.querySelectorAll('main .neu-card'));
  function markCards() {
    cards.forEach(function (c) { c.classList.toggle('tilt', c.offsetWidth <= 600); });
  }
  markCards();
  var rt; window.addEventListener('resize', function () { clearTimeout(rt); rt = setTimeout(markCards, 150); });

  cards.forEach(function (card) {
    card.addEventListener('pointermove', function (e) {
      if (!card.classList.contains('tilt')) return;
      var r = card.getBoundingClientRect();
      var px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
      card.style.setProperty('--mx', (px * 100) + '%');
      card.style.setProperty('--my', (py * 100) + '%');
      card.style.transform = 'perspective(900px) rotateX(' + ((0.5 - py) * 9) + 'deg) rotateY(' + ((px - 0.5) * 11) + 'deg) translateY(-4px)';
      card.classList.add('is-tilting');
    });
    card.addEventListener('pointerleave', function () {
      card.classList.remove('is-tilting');
      card.style.transform = '';
    });
  });

  // Hero-Würfel folgt der Maus
  var tilt = document.querySelector('.cube-tilt');
  if (tilt) {
    window.addEventListener('pointermove', function (e) {
      var x = e.clientX / window.innerWidth - 0.5, y = e.clientY / window.innerHeight - 0.5;
      tilt.style.transform = 'rotateX(' + (-y * 22) + 'deg) rotateY(' + (x * 34) + 'deg)';
    }, { passive: true });
  }
})();
