/* imm.creates - wave background (palet: Cyan dan Oranye)
   Ringan untuk HP: tanpa partikel, tanpa blur, fps dibatasi,
   berhenti saat tab/area tidak terlihat, diam jika "kurangi gerakan" aktif.
   Cara pakai: elemen dengan class "wave-bg-host" otomatis diberi canvas. */
(function () {
  'use strict';

  var COLORS = ['#22d3ee', '#f97316', '#67e8f9']; // ganti di sini jika ingin palet lain

  // Kekuatan garis (0 = hilang, 1 = pekat). Turunkan jika garis masih mengganggu teks.
  var LINE_ALPHA = { desktop: 0.42, eco: 0.34 };
  var GLOW_ALPHA = 0.06;

  // Kontrol jeda dari luar (dipakai ai-ugc.html saat video diputar).
  // Dibuat sebelum cek host supaya pemanggilnya tidak pernah menemui fungsi kosong.
  var paused = false;
  var controllers = [];
  window.pauseWaveBackground = function () {
    paused = true;
    for (var i = 0; i < controllers.length; i++) controllers[i].stop();
  };
  window.resumeWaveBackground = function () {
    paused = false;
    for (var i = 0; i < controllers.length; i++) controllers[i].start();
  };

  var hosts = document.querySelectorAll('.wave-bg-host');
  if (!hosts.length) return;

  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function isEco() { return window.innerWidth < 768; }
  function cfg() {
    return isEco()
      ? { n: 3, step: 14, dpr: 1, fps: 24, alpha: LINE_ALPHA.eco }
      : { n: 4, step: 6, dpr: Math.min(window.devicePixelRatio || 1, 1.5), fps: 40, alpha: LINE_ALPHA.desktop };
  }

  function init(host) {
    var old = host.querySelector('canvas');
    if (old) old.parentNode.removeChild(old);

    var cv = document.createElement('canvas');
    cv.className = 'wave-bg-canvas';
    cv.setAttribute('aria-hidden', 'true');
    cv.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;display:block;pointer-events:none;z-index:-1';
    if (getComputedStyle(host).position === 'static') host.style.position = 'relative';
    host.style.isolation = 'isolate';
    host.insertBefore(cv, host.firstChild);

    var ctx = cv.getContext('2d');
    var w = 0, h = 0, last = 0, raf = 0, visible = true;

    function size() {
      var c = cfg(), r = host.getBoundingClientRect();
      w = r.width; h = r.height;
      cv.width = Math.round(w * c.dpr);
      cv.height = Math.round(h * c.dpr);
      ctx.setTransform(c.dpr, 0, 0, c.dpr, 0, 0);
      draw(1200);
    }

    function draw(t) {
      var c = cfg(), i, x;
      ctx.clearRect(0, 0, w, h);
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      for (i = 0; i < c.n; i++) {
        var base = h * (0.55 + (i - (c.n - 1) / 2) * 0.07);
        var amp = Math.min(h * 0.1, 70) * (1 + i * 0.15);
        var f = 0.004 + i * 0.001;
        var ph = t * 0.0006 * (1 + i * 0.25) + i * 1.3;
        ctx.beginPath();
        for (x = 0; x <= w + c.step; x += c.step) {
          var y = base + amp * Math.sin(x * f + ph) + amp * 0.4 * Math.sin(x * f * 2.3 - ph * 0.7);
          if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = COLORS[i % COLORS.length];
        ctx.lineWidth = 7;   ctx.globalAlpha = GLOW_ALPHA; ctx.stroke(); // efek cahaya tanpa blur
        ctx.lineWidth = 1.8; ctx.globalAlpha = c.alpha;    ctx.stroke();
      }
      ctx.globalAlpha = 1;
    }

    function loop(ts) {
      raf = requestAnimationFrame(loop);
      if (ts - last < 1000 / cfg().fps) return;
      last = ts;
      draw(ts);
    }
    function start() { if (!raf && !paused && !reduce && visible && !document.hidden) raf = requestAnimationFrame(loop); }
    function stop() { if (raf) { cancelAnimationFrame(raf); raf = 0; } }

    var timer;
    function onResize() { clearTimeout(timer); timer = setTimeout(size, 150); }
    window.addEventListener('resize', onResize);
    document.addEventListener('visibilitychange', function () { document.hidden ? stop() : start(); });
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (e) {
        visible = e[0].isIntersecting;
        visible ? start() : stop();
      }).observe(host);
    }

    controllers.push({ start: start, stop: stop });
    size();
    start();
  }

  for (var k = 0; k < hosts.length; k++) init(hosts[k]);
})();
