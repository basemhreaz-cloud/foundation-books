/* English Seventh Books foundation books store — small, dependency-free behaviour */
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

  /* ---------- prices and shipping (from config.js) ---------- */
  function money(n) {
    var cur = STORE.currency || { ar: 'ج.م', en: 'EGP' };
    return n + ' ' + (root.getAttribute('lang') === 'ar' ? cur.ar : cur.en);
  }

  function paintCommerce() {
    var books = STORE.books || {};
    var slots = document.querySelectorAll('[data-price]');
    for (var i = 0; i < slots.length; i++) {
      var id = slots[i].getAttribute('data-price');
      var book = books[id];
      var on = book && typeof book.price === 'number' && book.price > 0;
      slots[i].setAttribute('data-has-price', on ? 'yes' : 'no');
      var amount = slots[i].querySelector('[data-price-amount]');
      if (amount) amount.textContent = on ? money(book.price) : '';
    }

    var fee = STORE.shipping && STORE.shipping.fee;
    var fees = document.querySelectorAll('[data-shipping-fee]');
    for (var j = 0; j < fees.length; j++) {
      fees[j].textContent = typeof fee === 'number' && fee > 0 ? money(fee) : '';
      fees[j].hidden = !(typeof fee === 'number' && fee > 0);
    }
  }
  paintCommerce();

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
