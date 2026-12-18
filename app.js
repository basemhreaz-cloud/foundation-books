/* English Savant Books foundation books store — small, dependency-free behaviour */
(function () {
  'use strict';

  var STORE = window.STORE || {};
  var root = document.documentElement;

  /* ---------- language ---------- */
  function applyLang(lang) {
    var isAr = lang !== 'en';
    root.setAttribute('lang', isAr ? 'ar' : 'en');
    root.setAttribute('dir', isAr ? 'rtl' : 'ltr');
    var btns = document.querySelectorAll('[data-lang-toggle]');
    for (var i = 0; i < btns.length; i++) {
      btns[i].setAttribute('aria-label', isAr ? 'Switch to English' : 'التبديل للعربية');
      var label = btns[i].querySelector('[data-lang-label]');
      if (label) label.textContent = isAr ? 'EN' : 'ع';
    }
    try { localStorage.setItem('es_store_lang', isAr ? 'ar' : 'en'); } catch (e) {}
  }

  var saved = 'ar';
  try { saved = localStorage.getItem('es_store_lang') || 'ar'; } catch (e) {}
  applyLang(saved);

  document.addEventListener('click', function (e) {
    var t = e.target.closest ? e.target.closest('[data-lang-toggle]') : null;
    if (!t) return;
    e.preventDefault();
    applyLang(root.getAttribute('lang') === 'ar' ? 'en' : 'ar');
  });


  /* ---------- order links come from config.js ---------- */
  (function wireOrders() {
    var books = STORE.books || {};
    var links = document.querySelectorAll('[data-order]');
    for (var i = 0; i < links.length; i++) {
      var book = books[links[i].getAttribute('data-order')];
      if (book && book.order && book.order.url) links[i].setAttribute('href', book.order.url);
      links[i].setAttribute('target', '_blank');
      links[i].setAttribute('rel', 'noopener');
    }
  })();

  /* ---------- sample pages lightbox (with prev/next, swipe, counter) ---------- */
  var dlg = document.querySelector('dialog.lightbox');
  if (dlg) {
    var big = dlg.querySelector('img');
    var list = [];
    var idx = 0;
    var prevBtn = null, nextBtn = null, countEl = null;
    var isRtl = (document.documentElement.getAttribute('dir') || 'rtl').toLowerCase() === 'rtl';

    var st = document.createElement('style');
    st.textContent =
      '.lightbox .lb-nav{position:absolute;top:50%;margin-top:-22px;width:44px;height:44px;display:flex;' +
      'align-items:center;justify-content:center;border-radius:999px;border:1px solid rgba(43,27,77,.18);' +
      'background:rgba(255,255,255,.95);color:#2b1b4d;font:700 22px/1 system-ui,sans-serif;cursor:pointer;' +
      'padding:0;box-shadow:0 2px 10px rgba(43,27,77,.16);-webkit-tap-highlight-color:transparent}' +
      '.lightbox .lb-nav:disabled{opacity:.3;cursor:default}' +
      '.lightbox .lb-prev{right:8px}.lightbox .lb-next{left:8px}' +
      '.lightbox .lb-count{position:absolute;bottom:6px;left:50%;transform:translateX(-50%);' +
      'background:rgba(43,27,77,.88);color:#fff;font:600 13px/1 system-ui,sans-serif;padding:6px 12px;' +
      'border-radius:999px;letter-spacing:.02em;pointer-events:none;direction:ltr;unicode-bidi:isolate}' +
      '.lightbox .lb-count[hidden]{display:none}';
    document.head.appendChild(st);

    function ar(n) {
      if (!isRtl) return String(n);
      var d = ['\u0660','\u0661','\u0662','\u0663','\u0664','\u0665','\u0666','\u0667','\u0668','\u0669'];
      return String(n).replace(/[0-9]/g, function (c) { return d[+c]; });
    }

    prevBtn = document.createElement('button');
    prevBtn.type = 'button';
    prevBtn.className = 'lb-nav lb-prev';
    prevBtn.setAttribute('aria-label', '\u0627\u0644\u0635\u0648\u0631\u0629 \u0627\u0644\u0633\u0627\u0628\u0642\u0629');
    prevBtn.textContent = isRtl ? '\u203a' : '\u2039';

    nextBtn = document.createElement('button');
    nextBtn.type = 'button';
    nextBtn.className = 'lb-nav lb-next';
    nextBtn.setAttribute('aria-label', '\u0627\u0644\u0635\u0648\u0631\u0629 \u0627\u0644\u062a\u0627\u0644\u064a\u0629');
    nextBtn.textContent = isRtl ? '\u2039' : '\u203a';

    countEl = document.createElement('div');
    countEl.className = 'lb-count';
    countEl.setAttribute('aria-live', 'polite');

    dlg.appendChild(prevBtn);
    dlg.appendChild(nextBtn);
    dlg.appendChild(countEl);

    function show(i) {
      if (!list.length) return;
      if (i < 0) i = 0;
      if (i > list.length - 1) i = list.length - 1;
      idx = i;
      var it = list[idx];
      big.src = it.src;
      big.alt = it.alt || '';
      prevBtn.disabled = idx === 0;
      nextBtn.disabled = idx === list.length - 1;
      countEl.textContent = '\u2066' + ar(idx + 1) + ' / ' + ar(list.length) + '\u2069';
      countEl.hidden = list.length < 2;
    }

    function collect(btn) {
      var card = btn.closest ? (btn.closest('.samples') || btn.closest('.card') || btn.closest('article')) : null;
      var scope = card || document;
      var btns = Array.prototype.slice.call(scope.querySelectorAll('[data-sample]'));
      if (btns.indexOf(btn) < 0) btns = [btn];
      list = btns.map(function (b) {
        return { src: b.getAttribute('data-sample'), alt: b.getAttribute('data-sample-alt') || '' };
      });
      idx = btns.indexOf(btn);
      if (idx < 0) idx = 0;
    }

    document.addEventListener('click', function (e) {
      var btn = e.target.closest ? e.target.closest('[data-sample]') : null;
      if (btn) {
        collect(btn);
        if (typeof dlg.showModal === 'function') {
          dlg.showModal();
          show(idx);
        } else {
          window.open(btn.getAttribute('data-sample'), '_blank');
        }
        return;
      }
      if (prevBtn.contains(e.target)) { show(idx - 1); return; }
      if (nextBtn.contains(e.target)) { show(idx + 1); return; }
      if (e.target === dlg || (e.target.closest && e.target.closest('[data-close]'))) {
        dlg.close();
      }
    });

    document.addEventListener('keydown', function (e) {
      if (!dlg.open) return;
      if (e.key === 'Escape') { dlg.close(); return; }
      if (e.key === 'ArrowLeft') { e.preventDefault(); show(idx + 1); return; }
      if (e.key === 'ArrowRight') { e.preventDefault(); show(idx - 1); return; }
    });

    var tx = null, ty = null;
    dlg.addEventListener('touchstart', function (e) {
      if (e.touches.length !== 1) return;
      tx = e.touches[0].clientX; ty = e.touches[0].clientY;
    }, { passive: true });
    dlg.addEventListener('touchend', function (e) {
      if (tx === null) return;
      var t = e.changedTouches[0];
      var dx = t.clientX - tx, dy = t.clientY - ty;
      tx = null;
      if (Math.abs(dx) < 40 || Math.abs(dx) < Math.abs(dy)) return;
      if (dx < 0) show(idx + 1); else show(idx - 1);
    }, { passive: true });
  }
})();


/* layout guard: one book per row on desktop (cards carry sample strips) */
(function () {
  var s = document.createElement('style');
  s.textContent = '@media(min-width:821px){.books{grid-template-columns:minmax(0,1fr)!important;margin-top:0!important}}';
  document.head.appendChild(s);
})();

/* ---------- mobile section menu (the four section links are hidden <=900px) ---------- */
(function () {
  var nav = document.querySelector('.topnav');
  if (!nav || document.querySelector('.nav-toggle')) return;
  var links = [].slice.call(nav.querySelectorAll('a:not(.nav-order)'));
  if (!links.length) return;
  var btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'nav-toggle';
  btn.setAttribute('aria-expanded', 'false');
  btn.setAttribute('aria-label', 'القائمة');
  btn.innerHTML = '<span></span><span></span><span></span>';
  var panel = document.createElement('div');
  panel.className = 'nav-drawer';
  links.forEach(function (a) {
    var c = a.cloneNode(true);
    if (a.classList.contains('is-active')) c.classList.add('is-active');
    panel.appendChild(c);
  });
  var order = nav.querySelector('a.nav-order');
  if (order) {
    var cta = order.cloneNode(true);
    cta.className = 'nav-order';
    panel.appendChild(cta);
  }
  var bar = nav.parentNode;
  bar.appendChild(btn);
  bar.parentNode.appendChild(panel);
  function set(open) {
    panel.classList.toggle('is-open', open);
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
  }
  btn.addEventListener('click', function (e) {
    e.stopPropagation();
    set(!panel.classList.contains('is-open'));
  });
  document.addEventListener('click', function (e) {
    if (!panel.classList.contains('is-open')) return;
    if (panel.contains(e.target) || btn.contains(e.target)) return;
    set(false);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') set(false);
  });
})();
