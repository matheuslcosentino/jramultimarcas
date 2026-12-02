/* ==========================================================================
   JRA MULTIMARCAS — app
   ========================================================================== */
(function () {
  'use strict';
  var C = window.SITE_CONFIG;
  var root = document.documentElement;
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s).replace(/[&<>"']/g, function (m) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]; }); };
  var set = function (sel, txt) { $$(sel).forEach(function (el) { el.textContent = txt; }); };
  var hasGSAP = !!(window.gsap && window.ScrollTrigger);
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches && !root.classList.contains('force-motion');
  var motion = hasGSAP && root.classList.contains('motion-ok') && !reduce;
  var icon = function (name) { return '<svg aria-hidden="true"><use href="#i-' + esc(name) + '"/></svg>'; };

  /* ---------- links e textos ---------- */
  var wa = function (msg) { return 'https://wa.me/' + C.contact.whatsapp.number + '?text=' + encodeURIComponent(msg); };
  $$('[data-wa]').forEach(function (a) { a.href = wa(C.messages.general); });
  $$('[data-facebook]').forEach(function (a) { a.href = C.contact.facebook.url; });
  set('[data-wa-display]', C.contact.whatsapp.display);
  var A = C.address;
  var fullAddr = A.street + ' – ' + A.district + ', ' + A.city + ' – ' + A.state + ', ' + A.zip;
  set('[data-address]', fullAddr);
  set('[data-address-short]', A.district + ', ' + A.city + ' – ' + A.state);
  var route = 'https://www.google.com/maps/dir/?api=1&destination=' + A.geo.lat + ',' + A.geo.lng;
  $$('[data-route]').forEach(function (a) { a.href = route; });
  set('[data-legal]', C.business.legalName);
  set('[data-cnpj]', C.business.cnpj);
  set('[data-year]', new Date().getFullYear());
  set('[data-since]', C.business.since);
  set('[data-since-years]', new Date().getFullYear() - C.business.since);
  set('[data-rating]', C.rating.value);
  set('[data-rating-count]', C.rating.count);
  set('[data-hours-note]', C.hoursNote || '');

  /* ---------- horários e status ---------- */
  var DAYS = ['domingo', 'segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado'];
  var toMin = function (t) { var p = t.split(':'); return +p[0] * 60 + +p[1]; };
  var fmt = function (m) { var h = Math.floor(m / 60), mi = m % 60; return h + 'h' + (mi ? (mi < 10 ? '0' : '') + mi : ''); };
  var now = function () {
    var p = new Intl.DateTimeFormat('en-US', { timeZone: 'America/Sao_Paulo', weekday: 'short', hour: '2-digit', minute: '2-digit', hour12: false }).formatToParts(new Date());
    var g = function (t) { return (p.find(function (x) { return x.type === t; }) || {}).value; };
    return { day: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(g('weekday')), min: (+g('hour') % 24) * 60 + +g('minute') };
  };
  var rangesOf = function (d) { for (var i = 0; i < C.hours.length; i++) if (C.hours[i].days.indexOf(d) > -1) return C.hours[i].ranges.map(function (r) { return [toMin(r[0]), toMin(r[1])]; }); return []; };
  var status = function () {
    var n = now(), today = rangesOf(n.day);
    for (var i = 0; i < today.length; i++) {
      if (n.min >= today[i][0] && n.min < today[i][1]) return { open: true, text: 'Aberto · até ' + fmt(today[i][1]) };
      if (n.min < today[i][0]) return { open: false, text: 'Fechado · abre às ' + fmt(today[i][0]) };
    }
    for (var k = 1; k <= 7; k++) { var d = (n.day + k) % 7, r = rangesOf(d); if (r.length) return { open: false, text: 'Fechado · abre ' + (k === 1 ? 'amanhã' : DAYS[d]) + ' ' + fmt(r[0][0]) }; }
    return { open: false, text: 'Fechado' };
  };
  var paintStatus = function () {
    var s = status();
    $$('[data-status]').forEach(function (el) { el.classList.toggle('is-open', s.open); el.classList.toggle('is-closed', !s.open); });
    set('[data-status-text]', s.text);
  };
  paintStatus(); setInterval(paintStatus, 60000);
  var hoursList = $('[data-render="hours"]');
  var today = now().day;
  var hoursText = C.hours.map(function (h) { return h.label + ': ' + (h.ranges.length ? h.ranges.map(function (r) { return fmt(toMin(r[0])) + ' às ' + fmt(toMin(r[1])); }).join(' e ') : 'fechado'); }).join('; ') + '.';
  if (hoursList) hoursList.innerHTML = C.hours.map(function (h) {
    var t = h.ranges.length ? h.ranges.map(function (r) { return fmt(toMin(r[0])) + ' – ' + fmt(toMin(r[1])); }).join(' · ') : 'Fechado';
    return '<li' + (h.days.indexOf(today) > -1 ? ' class="is-today"' : '') + '><span>' + esc(h.label) + '</span><span>' + esc(t) + '</span></li>';
  }).join('');

  /* ---------- serviços ---------- */
  var svc = $('[data-render="services"]');
  if (svc) svc.innerHTML = C.services.map(function (s) {
    return '<li data-anim><a class="svc" href="' + wa(C.messages.service.replace('{servico}', s.name.toLowerCase())) + '" target="_blank" rel="noopener"><span class="svc__icon">' + icon(s.icon) + '</span><h3>' + esc(s.name) + '</h3><p>' + esc(s.text) + '</p><span class="svc__cta">Pedir orçamento' + icon('arrow') + '</span></a></li>';
  }).join('') + '<li data-anim><a class="svc svc--cta" href="' + wa(C.messages.general) + '" target="_blank" rel="noopener"><span class="svc__icon">' + icon('wa') + '</span><h3>Precisa de outro serviço?</h3><p>Mecânica multimarcas: conte o que o seu carro precisa.</p><span class="svc__cta">Falar no WhatsApp' + icon('arrow') + '</span></a></li>';

  var ribbon = $('[data-ribbon]');
  if (ribbon) {
    var one = ['Mecânica multimarcas'].concat(C.services.map(function (s) { return s.name; })).concat(['Agende pelo WhatsApp']).map(function (t) { return '<span>' + esc(t) + '</span><i></i>'; }).join('');
    ribbon.innerHTML = one + one + one + one;
  }

  /* ---------- sintomas ---------- */
  var sym = $('[data-render="symptoms"]');
  if (sym) sym.innerHTML = C.symptoms.map(function (s) {
    return '<li data-anim><a class="sym" href="' + wa(C.messages.symptom.replace('{sintoma}', s.title.toLowerCase())) + '" target="_blank" rel="noopener"><span class="sym__icon">' + icon(s.icon) + '</span><div><h3>' + esc(s.title) + '</h3><p>' + esc(s.text) + '</p></div><svg class="wa-mini" aria-hidden="true"><use href="#i-wa"/></svg></a></li>';
  }).join('');

  /* ---------- formulário de orçamento ---------- */
  var form = $('[data-quote-form]');
  if (form) {
    var chipsBox = $('[data-render="service-chips"]', form);
    var opts = C.services.map(function (s) { return s.name; }).concat(['Não sei / outro']);
    chipsBox.innerHTML = opts.map(function (o) { return '<button type="button" class="chip" aria-pressed="false">' + esc(o) + '</button>'; }).join('');
    chipsBox.addEventListener('click', function (e) {
      var b = e.target.closest('.chip'); if (!b) return;
      b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') === 'true' ? 'false' : 'true');
    });
    var err = $('[data-form-error]', form);
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var f = form.elements, ok = true;
      ['carro', 'problema'].forEach(function (n) {
        var empty = !f[n].value.trim();
        f[n].closest('.field').classList.toggle('is-invalid', empty);
        if (empty) ok = false;
      });
      err.hidden = ok;
      if (!ok) { (f.carro.value.trim() ? f.problema : f.carro).focus(); return; }
      var picked = $$('.chip[aria-pressed="true"]', chipsBox).map(function (b) { return b.textContent; });
      var lines = ['Olá! Vim pelo site da JRA Multimarcas e gostaria de um orçamento.'];
      if (f.nome.value.trim()) lines.push('Nome: ' + f.nome.value.trim());
      lines.push('Carro: ' + f.carro.value.trim() + (f.ano.value.trim() ? ' (' + f.ano.value.trim() + ')' : ''));
      if (picked.length) lines.push('Serviço: ' + picked.join(', '));
      lines.push('O que está acontecendo: ' + f.problema.value.trim());
      window.open(wa(lines.join('\n')), '_blank', 'noopener');
    });
    $$('input, textarea', form).forEach(function (el) { el.addEventListener('input', function () { el.closest('.field').classList.remove('is-invalid'); }); });
  }

  /* ---------- avaliações e comodidades ---------- */
  var star = icon('star');
  var revs = $('[data-render="reviews"]');
  if (revs) revs.innerHTML = C.reviews.map(function (r) {
    return '<li data-anim><blockquote class="rev"><p>' + esc(r.text) + '</p><footer><b>' + esc(r.author) + '</b><span class="mini-stars" aria-label="5 estrelas">' + star + star + star + star + star + '</span>Google</footer></blockquote></li>';
  }).join('');
  var am = $('[data-render="amenities"]');
  if (am) am.innerHTML = C.amenities.map(function (a) { return '<li data-anim>' + icon(a.icon) + esc(a.text) + '</li>'; }).join('');

  /* ---------- FAQ + JSON-LD ---------- */
  var faq = $('[data-render="faq"]');
  if (faq) {
    var tokens = { '{whatsapp}': C.contact.whatsapp.display, '{horarios}': hoursText, '{endereco}': fullAddr };
    var items = C.faq.map(function (f) { return { q: f.q, a: f.a.replace(/\{[a-z]+\}/g, function (t) { return tokens[t] || t; }) }; });
    faq.innerHTML = items.map(function (f, i) { return '<details data-anim' + (i === 0 ? ' open' : '') + '><summary>' + esc(f.q) + '</summary><p>' + esc(f.a) + '</p></details>'; }).join('');
    var ld = document.createElement('script');
    ld.type = 'application/ld+json';
    ld.textContent = JSON.stringify({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: items.map(function (f) { return { '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } }; }) });
    document.head.appendChild(ld);
  }

  /* ---------- mapa (carrega só quando chega perto) ---------- */
  var map = $('[data-map]');
  if (map) {
    var loadMap = function () {
      if (map.dataset.loaded) return; map.dataset.loaded = '1';
      map.innerHTML = '<iframe title="Mapa: JRA Multimarcas em Navegantes" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="https://www.google.com/maps?q=' + encodeURIComponent(A.mapsQuery) + '&z=16&output=embed"></iframe>';
    };
    if ('IntersectionObserver' in window) new IntersectionObserver(function (en, o) { if (en[0].isIntersecting) { loadMap(); o.disconnect(); } }, { rootMargin: '400px' }).observe(map);
    else loadMap();
  }

  /* ---------- nav ---------- */
  var nav = $('[data-nav]');
  var onScroll = function () { nav.classList.toggle('is-scrolled', window.scrollY > 10); };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- animações ---------- */
  if (!motion) { root.classList.remove('motion-ok'); return; }
  root.classList.add('motion-ready');
  gsap.registerPlugin(ScrollTrigger);

  if (window.Lenis) {
    var lenis = new Lenis({ lerp: .11 });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(function (t) { lenis.raf(t * 1000); });
    gsap.ticker.lagSmoothing(0);
    $$('a[href^="#"]').forEach(function (a) {
      a.addEventListener('click', function (e) {
        var id = a.getAttribute('href'); if (id.length < 2) return;
        var el = $(id); if (!el) return;
        e.preventDefault();
        lenis.scrollTo(el, { offset: -parseInt(getComputedStyle(root).getPropertyValue('--nav-h'), 10) - 8 });
      });
    });
  }

  // carro "entra" na tela e o título sobe
  var years = $('[data-since-years]'), yTarget = +years.textContent, counter = { v: 0 };
  gsap.timeline({ defaults: { ease: 'expo.out' } })
    .to('[data-hero-visual] .car', { opacity: 1, x: 0, duration: 1.6, ease: 'power4.out' })
    .to('.hero__title .line > span', { y: 0, duration: 1.2, stagger: .1 }, '-=1.3')
    .to('[data-hero]:not(.hero__title)', { opacity: 1, y: 0, duration: .9, stagger: .07 }, '-=.9')
    .to(counter, { v: yTarget, duration: 1.6, ease: 'power2.out', onUpdate: function () { years.textContent = Math.round(counter.v); } }, '-=.6');

  gsap.to('.car', { y: -8, duration: 1.8, ease: 'sine.inOut', yoyo: true, repeat: -1 });
  gsap.to('.hero__visual', { yPercent: 12, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });

  ScrollTrigger.batch('[data-anim]', {
    start: 'top 88%',
    once: true,
    onEnter: function (els) { gsap.to(els, { opacity: 1, y: 0, duration: 1, stagger: .07, ease: 'expo.out', overwrite: true }); },
  });

  gsap.from('.final__car', { x: -200, opacity: 0, duration: 1.6, ease: 'power4.out', scrollTrigger: { trigger: '.final', start: 'top 80%' } });
})();
