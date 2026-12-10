/* imm.creates — pelacak event ringan (Google Analytics 4 + Meta Pixel)
   Dimuat otomatis oleh nav.js di semua halaman.
   Event yang dikirim:
     whatsapp_click   — klik tautan WhatsApp mana pun (+ Meta Pixel "Contact")
     select_package   — memilih paket (tombol "Pilih Paket Ini" atau di kalkulator)
     calculator_used  — mengubah add-on / kecepatan di kalkulator
     portfolio_click  — membuka demo portfolio (tautan ke immanuel11ae.github.io)
   Aman dipakai: tidak error bila GA/Pixel diblokir, dan tidak mengirim event dobel. */
(function () {
  'use strict';
  if (window.__immTracking) return;
  window.__immTracking = true;

  var recent = {};
  function isDuplicate(key) {
    var now = Date.now();
    if (recent[key] && now - recent[key] < 1000) return true;
    recent[key] = now;
    return false;
  }

  function sendGA(name, params) {
    try {
      if (typeof window.gtag === 'function') window.gtag('event', name, params);
    } catch (e) {}
  }
  function sendPixel(kind, name, params) {
    try {
      if (typeof window.fbq === 'function') window.fbq(kind, name, params || {});
    } catch (e) {}
  }

  // Bisa dipanggil dari halaman: window.immTrack('nama_event', { ...parameter })
  window.immTrack = function (name, params) {
    params = params || {};
    params.page_path = location.pathname;
    if (isDuplicate(name + '|' + JSON.stringify(params))) return;
    sendGA(name, params);
    if (name === 'whatsapp_click') {
      sendPixel('track', 'Contact');
    } else if (name === 'select_package') {
      sendPixel('trackCustom', 'SelectPackage', { package_id: params.package_id });
    } else if (name === 'calculator_used') {
      sendPixel('trackCustom', 'CalculatorUsed');
    } else if (name === 'portfolio_click') {
      sendPixel('trackCustom', 'PortfolioClick', { project: params.project });
    }
  };

  function locationOf(a) {
    var explicit = a.getAttribute('data-track-source');
    if (explicit) return explicit;
    if (a.closest('footer')) return 'footer';
    if (a.closest('header, nav, #mobile-drawer')) return 'navbar';
    return 'content';
  }

  // Fase capture: beberapa tombol memakai onclick="event.stopPropagation()",
  // yang akan menahan listener biasa di document.
  document.addEventListener('click', function (e) {
    var a = e.target && e.target.closest ? e.target.closest('a[href]') : null;
    if (!a) return;
    var href = a.getAttribute('href') || '';

    if (/^https?:\/\/(wa\.me|api\.whatsapp\.com)\//i.test(href)) {
      var source = locationOf(a);
      var pkg = a.getAttribute('data-package-id');
      var value = parseInt(a.getAttribute('data-value'), 10);
      var params = {
        source: source,
        link_text: (a.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 60)
      };
      if (pkg) params.package_id = pkg;
      if (value > 0) { params.value = value; params.currency = 'IDR'; }
      window.immTrack('whatsapp_click', params);
      if (pkg && source === 'package_card') {
        window.immTrack('select_package', { package_id: pkg, source: 'package_card' });
      }
      return;
    }

    var demo = href.match(/^https?:\/\/immanuel11ae\.github\.io\/([^\/?#]+)/i);
    if (demo) {
      window.immTrack('portfolio_click', { project: demo[1] });
    }
  }, true);
})();
