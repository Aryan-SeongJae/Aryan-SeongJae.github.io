/* Aryan Jain portfolio: navigation, scroll reveals and the hero night sky. */
(function () {
  'use strict';

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Mobile navigation ---------- */
  var nav = document.querySelector('.nav');
  var toggle = document.querySelector('.nav__toggle');
  if (nav && toggle) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    nav.querySelectorAll('.nav__links a').forEach(function (a) {
      a.addEventListener('click', function () {
        nav.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ---------- Scroll reveals ---------- */
  var revealEls = document.querySelectorAll('.reveal, .reveal-scale');
  if (!reduceMotion && 'IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px -10% 0px', threshold: 0.08 });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('is-in'); });
  }

  /* ---------- Footer year ---------- */
  document.querySelectorAll('[data-year]').forEach(function (el) { el.textContent = new Date().getFullYear(); });

  /* ---------- Hero sky: click to plant a star ----------
     A small homage to Constellation of Touch. Each click plants a star that
     links to the previous one and fades over about 20 seconds. With sound on,
     each star plays a note from a pentatonic scale (left = low, right = high). */
  var canvas = document.getElementById('sky');
  if (!canvas || !canvas.getContext) return;
  var ctx = canvas.getContext('2d');
  var dpr = Math.min(window.devicePixelRatio || 1, 2);
  var W = 0, H = 0;
  var stars = [];
  var dust = [];
  var FADE_MS = 20000, LINK_MS = 6000;
  var colours = ['#f5f1e6', '#9fc3ff', '#c9a7ff', '#ffc98a', '#a8f0d0', '#ffb3c7'];
  var colourIndex = 0;
  var visible = true;

  function resize() {
    var r = canvas.getBoundingClientRect();
    W = r.width; H = r.height;
    canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    dust = [];
    var n = Math.round(W * H / 5000);
    for (var i = 0; i < n; i++) dust.push({ x: Math.random() * W, y: Math.random() * H, r: Math.random() * 1.1 + .2, p: Math.random() * 6.28 });
    if (reduceMotion) draw(performance.now());
  }

  /* Sound (off until the visitor turns it on) */
  var audio = null, soundOn = false;
  var scale = [0, 2, 4, 7, 9, 12, 14, 16, 19, 21, 24, 26, 28, 31, 33]; // C major pentatonic, 15 keys
  var soundBtn = document.getElementById('sky-sound');
  if (soundBtn) {
    soundBtn.addEventListener('click', function () {
      soundOn = !soundOn;
      if (soundOn && !audio) {
        var AC = window.AudioContext || window.webkitAudioContext;
        if (AC) audio = new AC();
      }
      if (audio && audio.state === 'suspended') audio.resume();
      soundBtn.setAttribute('aria-pressed', soundOn ? 'true' : 'false');
      soundBtn.textContent = soundOn ? 'Sound on' : 'Sound off';
    });
  }
  function ping(xNorm, yNorm) {
    if (!soundOn || !audio) return;
    var key = Math.max(0, Math.min(14, Math.floor(xNorm * 15)));
    var freq = 261.63 * Math.pow(2, scale[key] / 12);
    var t = audio.currentTime;
    var vel = 0.05 + (1 - yNorm) * 0.08;
    [1, 2.01].forEach(function (mult, i) {
      var o = audio.createOscillator(), g = audio.createGain();
      o.type = i ? 'triangle' : 'sine';
      o.frequency.value = freq * mult;
      g.gain.setValueAtTime(0, t);
      g.gain.linearRampToValueAtTime(vel / (i + 1), t + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 2.2);
      o.connect(g).connect(audio.destination);
      o.start(t); o.stop(t + 2.3);
    });
  }

  function plant(x, y, t, silent) {
    var prev = stars[stars.length - 1];
    var s = { x: x, y: y, t: t, c: colours[colourIndex], link: prev && (t - prev.t) < LINK_MS ? prev : null };
    stars.push(s);
    if (!silent) ping(x / W, y / H);
    if (stars.length > 80) stars.shift();
  }

  function draw(now) {
    ctx.clearRect(0, 0, W, H);
    // faint dust
    for (var i = 0; i < dust.length; i++) {
      var d = dust[i];
      var a = reduceMotion ? .35 : .2 + .2 * Math.sin(now / 1400 + d.p);
      ctx.fillStyle = 'rgba(255,255,255,' + a + ')';
      ctx.fillRect(d.x, d.y, d.r, d.r);
    }
    stars = stars.filter(function (s) { return now - s.t < FADE_MS; });
    // links
    ctx.lineWidth = 1;
    stars.forEach(function (s) {
      if (!s.link || stars.indexOf(s.link) < 0) return;
      var life = Math.min(1 - (now - s.t) / FADE_MS, 1 - (now - s.link.t) / FADE_MS);
      ctx.globalAlpha = Math.max(0, life) * .55;
      ctx.strokeStyle = s.c;
      ctx.beginPath(); ctx.moveTo(s.link.x, s.link.y); ctx.lineTo(s.x, s.y); ctx.stroke();
    });
    // stars
    stars.forEach(function (s) {
      var age = now - s.t;
      var life = 1 - age / FADE_MS;
      var bloom = age < 400 ? age / 400 : 1;
      ctx.globalAlpha = Math.max(0, life);
      var g = ctx.createRadialGradient(s.x, s.y, 0, s.x, s.y, 16 * bloom);
      g.addColorStop(0, s.c); g.addColorStop(.25, s.c); g.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(s.x, s.y, 16 * bloom, 0, 6.283); ctx.fill();
    });
    ctx.globalAlpha = 1;
  }

  function loop(now) {
    if (visible) draw(now);
    requestAnimationFrame(loop);
  }

  function pointer(e) {
    var r = canvas.getBoundingClientRect();
    plant(e.clientX - r.left, e.clientY - r.top, performance.now());
    if (reduceMotion) draw(performance.now());
  }
  canvas.addEventListener('pointerdown', pointer);
  canvas.addEventListener('keydown', function (e) {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      plant(W * (.15 + Math.random() * .7), H * (.15 + Math.random() * .7), performance.now());
      if (reduceMotion) draw(performance.now());
    }
  });
  // Turning the "card": change the colour of new stars
  var modeBtn = document.getElementById('sky-mode');
  if (modeBtn) modeBtn.addEventListener('click', function () {
    colourIndex = (colourIndex + 1) % colours.length;
    modeBtn.style.setProperty('--c', colours[colourIndex]);
  });

  window.addEventListener('resize', resize);
  resize();

  // Seed a first constellation so the sky is never empty on arrival
  var t0 = performance.now();
  var seed = [[.18, .62], [.27, .45], [.38, .52], [.47, .3], [.58, .38], [.66, .6], [.77, .48], [.85, .66]];
  seed.forEach(function (p, i) { plant(p[0] * W, p[1] * H, t0 - FADE_MS * .35 + i * 500, true); });

  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (e) { visible = e[0].isIntersecting; }).observe(canvas);
  }
  if (reduceMotion) { draw(performance.now()); } else { requestAnimationFrame(loop); }
})();
