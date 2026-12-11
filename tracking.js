/*
 * tracking.js — imm.creates
 * Mencatat event ke Google Analytics 4 (gtag) dan Meta Pixel (fbq).
 *
 * Event:
 *   whatsapp_click   : klik tautan WhatsApp mana pun (+ Meta Pixel "Contact")
 *   select_package   : klik "Pilih Paket Ini" atau memilih paket di kalkulator
 *   calculator_used  : mengubah add-on atau kecepatan di kalkulator
 *   portfolio_click  : membuka demo portfolio (immanuel11ae.github.io)
 *
 * Dua jalur masuk:
 *   1) Otomatis: klik tautan WhatsApp / portfolio ditangkap lewat pendengar klik.
 *   2) window.immTrack(nama, parameter): dipanggil langsung oleh layanan.html
 *      (selectPackage, toggleAddon, pilihan kecepatan).
 *
 * Aman: tidak error bila GA / Pixel diblokir. Klik dobel dalam 1 detik tidak
 * menggandakan event. Tidak mengumpulkan data pribadi.
 */
(function () {
  'use strict';

  if (window.__immTrackingLoaded) return;
  window.__immTrackingLoaded = true;

  var DEDUPE_MS = 1000;
  var lastSent = {};

  function sendGA(name, params) {
    try {
      if (typeof window.gtag === 'function') window.gtag('event', name, params || {});
    } catch (e) { /* diabaikan */ }
  }

  function sendPixel(type, name, params) {
    try {
      if (typeof window.fbq === 'function') window.fbq(type, name, params || {});
    } catch (e) { /* diabaikan */ }
  }

  function clean(str, max) {
    return String(str == null ? '' : str).replace(/\s+/g, ' ').trim().slice(0, max || 80);
  }

  // Event kembar (nama + detail sama) dalam 1 detik diabaikan
  function allowed(name, params) {
    var key = name + '|' + clean((params && (params.package_id || params.item || params.link_url || params.action)) || '', 120) +
              '|' + clean((params && params.action) || '', 40);
    var now = Date.now();
    if (lastSent[key] && now - lastSent[key] < DEDUPE_MS) return false;
    lastSent[key] = now;
    return true;
  }

  // ---------- Fungsi utama ----------
  function track(name, params) {
    params = params || {};
    if (!allowed(name, params)) return;

    var p = {
      page_path: location.pathname || '/',
      page_title: clean(document.title, 100)
    };
    for (var k in params) {
      if (Object.prototype.hasOwnProperty.call(params, k) && params[k] !== undefined && params[k] !== '') {
        p[k] = params[k];
      }
    }

    sendGA(name, p);

    // Meta Pixel
    if (name === 'whatsapp_click') {
      var pixelData = { content_name: 'whatsapp_click', source: p.source || '', page: p.page_path };
      if (p.package_id) pixelData.content_ids = [p.package_id];
      if (p.value) { pixelData.value = Number(p.value) || 0; pixelData.currency = 'IDR'; }
      sendPixel('track', 'Contact', pixelData);
    } else if (name === 'select_package') {
      sendPixel('trackCustom', 'SelectPackage', { package_id: p.package_id || '', source: p.source || '' });
    } else if (name === 'calculator_used') {
      sendPixel('trackCustom', 'CalculatorUsed', { action: p.action || '', item: p.item || '' });
    } else if (name === 'portfolio_click') {
      sendPixel('trackCustom', 'PortfolioClick', { link_url: p.link_url || '' });
    }
  }

  window.immTrack = track;

  // ---------- Klik tautan (otomatis) ----------
  var WA_RE = /^(https?:)?\/\/(wa\.me|api\.whatsapp\.com|web\.whatsapp\.com|chat\.whatsapp\.com)\b|^whatsapp:\/\//i;
  var PORTFOLIO_RE = /immanuel11ae\.github\.io/i;

  document.addEventListener('click', function (ev) {
    var target = ev.target;
    if (!target || !target.closest) return;
    var link = target.closest('a[href]');
    if (!link) return;

    var href = link.getAttribute('href') || '';
    if (WA_RE.test(href)) {
      var source = link.getAttribute('data-track-source') || 'link';
      var packageId = link.getAttribute('data-package-id') || '';
      var value = link.getAttribute('data-value') || '';
      var text = clean(link.textContent, 60);

      track('whatsapp_click', {
        source: source,
        package_id: packageId,
        value: value,
        link_text: text,
        link_url: href.split('?')[0]
      });

      // Tombol "Pilih Paket Ini" di kartu paket juga dihitung sebagai pilih paket
      if (source === 'package_card' && /pilih\s+paket/i.test(text)) {
        track('select_package', { source: 'package_card', package_id: packageId });
      }
    } else if (PORTFOLIO_RE.test(href)) {
      track('portfolio_click', {
        link_url: href,
        link_text: clean(link.textContent, 60)
      });
    }
  }, true);
})();
