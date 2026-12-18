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

  /* ---------- sample pages lightbox ---------- */
  var dlg = document.querySelector('dialog.lightbox');
  if (dlg) {
    var big = dlg.querySelector('img');
    document.addEventListener('click', function (e) {
      var btn = e.target.closest ? e.target.closest('[data-sample]') : null;
      if (btn) {
        big.src = btn.getAttribute('data-sample');
        big.alt = btn.getAttribute('data-sample-alt') || '';
        if (typeof dlg.showModal === 'function') dlg.showModal();
        else window.open(btn.getAttribute('data-sample'), '_blank');
        return;
      }
      if (e.target === dlg || (e.target.closest && e.target.closest('[data-close]'))) {
        dlg.close();
      }
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && dlg.open) dlg.close();
    });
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
