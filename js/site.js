/* NeuraUX site behaviour. Vanilla JS, no dependencies.
   Every effect is progressive: without this file the content
   is complete and readable. */
(function () {
  'use strict';

  /* =========================================================
     SITE SETTINGS: change these in one place.
     - BOOKING_URL: the Cal.com booking page. Every "Book a free
       call", "Book a free 30-min call" and "Book a partner call"
       link opens it in a Cal.com pop-up, or in a new tab if
       JavaScript or Cal.com's script isn't available. The same
       link is written into each button's href in the HTML.
     - FOUNDING_PLACES_LEFT / _TOTAL: the "Founding places
       remaining" line on the pricing pages.
     The Web3Forms access key lives in contact.html (search for
     WEB3FORMS_KEY), as Web3Forms expects it inside the form.
     ========================================================= */
  var SETTINGS = {
    BOOKING_URL: 'https://cal.com/neuraux/30min',
    FOUNDING_PLACES_LEFT: 3,
    FOUNDING_PLACES_TOTAL: 3
  };

  var doc = document;
  var root = doc.documentElement;
  var reduceMQ = window.matchMedia('(prefers-reduced-motion: reduce)');
  function reduced() { return reduceMQ.matches; }
  function clamp(v, a, b) { return Math.min(b, Math.max(a, v)); }
  /* Event hooks. No analytics platform is loaded (the Privacy Policy does not
     cover one yet). Events go to window.dataLayer only if a later, approved
     tool creates it, and are always dispatched as a DOM event. */
  function track(name, detail) {
    var data = Object.assign({ event: name }, detail || {});
    if (Array.isArray(window.dataLayer)) window.dataLayer.push(data);
    doc.dispatchEvent(new CustomEvent('neuraux:track', { detail: data }));
  }
  function headerH() { return parseFloat(getComputedStyle(root).getPropertyValue('--header-h')) || 64; }

  /* ---------- Header: transparent at top, charcoal on scroll ---------- */
  var header = doc.querySelector('[data-header]');
  function onHeaderScroll() {
    if (header) header.classList.toggle('is-scrolled', window.scrollY > 8);
  }

  /* ---------- Mobile menu ---------- */
  var toggle = doc.querySelector('[data-menu-toggle]');
  var menu = doc.querySelector('[data-menu]');
  var menuOpen = false;

  function setMenu(open, returnFocus) {
    if (!toggle || !menu || open === menuOpen) return;
    menuOpen = open;
    toggle.setAttribute('aria-expanded', String(open));
    toggle.textContent = open ? 'Close' : 'Menu';
    header.classList.toggle('is-open', open);
    doc.body.classList.toggle('menu-open', open);
    if (open) {
      menu.hidden = false;
      requestAnimationFrame(function () {
        menu.classList.add('is-open');
        var first = menu.querySelector('a');
        if (first) first.focus();
      });
    } else {
      menu.classList.remove('is-open');
      var hide = function () { if (!menuOpen) menu.hidden = true; };
      if (reduced()) hide(); else setTimeout(hide, 260);
      if (returnFocus) toggle.focus();
    }
  }

  if (toggle && menu) {
    toggle.addEventListener('click', function () { setMenu(!menuOpen, false); });
    menu.addEventListener('click', function (e) {
      if (e.target.closest('a')) setMenu(false, false);
    });
    doc.addEventListener('keydown', function (e) {
      if (!menuOpen) return;
      if (e.key === 'Escape') { setMenu(false, true); return; }
      if (e.key === 'Tab') {
        // Keep focus inside the open menu (toggle + menu links)
        var items = [toggle].concat(Array.prototype.slice.call(menu.querySelectorAll('a')));
        var i = items.indexOf(doc.activeElement);
        if (e.shiftKey && i <= 0) { e.preventDefault(); items[items.length - 1].focus(); }
        else if (!e.shiftKey && i === items.length - 1) { e.preventDefault(); items[0].focus(); }
      }
    });
    window.matchMedia('(min-width: 900px)').addEventListener('change', function (mq) {
      if (mq.matches) setMenu(false, false);
    });
  }

  /* ---------- In-view reveals (only on components that opt in) ---------- */
  var revealTargets = doc.querySelectorAll('[data-reveal]');
  if ('IntersectionObserver' in window && !reduced()) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-in');
        io.unobserve(entry.target);
      });
    }, { threshold: 0, rootMargin: '0px 0px -12% 0px' });
    revealTargets.forEach(function (el) { io.observe(el); });
  } else {
    revealTargets.forEach(function (el) { el.classList.add('is-in'); });
  }

  /* ---------- Experience journey: line draws with scroll ---------- */
  var journey = doc.querySelector('[data-journey]');
  var journeyNodes = journey ? journey.querySelectorAll('.journey__node') : [];
  var journeyLive = journey && !reduced();
  function updateJourney() {
    if (!journeyLive) return;
    var rect = journey.getBoundingClientRect();
    var vh = window.innerHeight;
    var p = clamp((vh * 0.85 - rect.top) / (vh * 0.55), 0, 1);
    journey.style.setProperty('--jp', p.toFixed(3));
    var n = journeyNodes.length;
    journeyNodes.forEach(function (node, i) {
      node.classList.toggle('is-on', p >= (i / (n - 1)) * 0.98);
    });
  }
  if (journeyLive) {
    journeyNodes.forEach(function (node) { node.classList.remove('is-on'); });
    journey.style.setProperty('--jp', '0');
  }

  /* ---------- Tabs (WAI-ARIA tabs pattern: arrow keys, Home and End move and select) ---------- */
  doc.querySelectorAll('[data-tabs]').forEach(function (wrap) {
    var list = wrap.querySelector('[role="tablist"]');
    var tabs = Array.prototype.slice.call(wrap.querySelectorAll('[role="tab"]'));
    var panels = tabs.map(function (t) { return doc.getElementById(t.getAttribute('aria-controls')); });
    if (!list || !tabs.length) return;
    // Without JS every panel shows in sequence with its own heading.
    list.hidden = false;
    wrap.classList.add('is-tabbed');
    var select = function (i, focus) {
      tabs.forEach(function (t, k) {
        var on = k === i;
        t.setAttribute('aria-selected', String(on));
        t.tabIndex = on ? 0 : -1;
        panels[k].hidden = !on;
      });
      if (focus) tabs[i].focus();
    };
    var userSelect = function (i, focus) {
      wrap.dispatchEvent(new CustomEvent('nx:user'));
      select(i, focus);
      if (wrap.dataset.track) track(wrap.dataset.track, { tab: tabs[i].id });
    };
    tabs.forEach(function (t, i) {
      t.addEventListener('click', function () { userSelect(i, false); });
      t.addEventListener('keydown', function (e) {
        var n = tabs.length, next = null;
        if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next = (i + 1) % n;
        else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') next = (i - 1 + n) % n;
        else if (e.key === 'Home') next = 0;
        else if (e.key === 'End') next = n - 1;
        if (next !== null) { e.preventDefault(); userSelect(next, true); }
      });
    });
    select(0, false);
    wrap.__nx = { count: tabs.length, select: function (i) { select(i, false); }, panels: panels };
  });

  /* ---------- Scroll reveals ----------
     Headings, leads and grids below the fold rise in as they enter.
     Anything already on screen at load is left alone, so nothing flashes. */
  if ('IntersectionObserver' in window && !reduced()) {
    var vh0 = window.innerHeight;
    var below = function (el) { return el.getBoundingClientRect().top > vh0 * 0.92; };
    // Masked elements are clipped to nothing, which Chrome treats as not
    // intersecting, so we watch their parent and reveal the child.
    var proxies = new Map();
    var mark = function (el, cls, delay) {
      if (!below(el) || el.closest('.hero-scene, [data-tabs] [role=tabpanel][hidden]')) return;
      el.classList.add(cls);
      if (delay) el.style.setProperty('--rv-d', delay + 'ms');
      var watch = cls === 'rv-mask' ? el.parentNode : el;
      if (!proxies.has(watch)) proxies.set(watch, []);
      proxies.get(watch).push(el);
      rvo.observe(watch);
    };
    var rvo = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        (proxies.get(en.target) || []).forEach(function (t) { t.classList.add('is-in'); });
        rvo.unobserve(en.target);
      });
    }, { threshold: 0, rootMargin: '0px 0px -8% 0px' });
    doc.querySelectorAll('main h2:not(.sr-only)').forEach(function (el) { mark(el, 'rv-mask'); });
    doc.querySelectorAll('main .lead, main .sec-lead, main .body, main .svc-intro .body, main .cards__foot, main .split-line, main .terms').forEach(function (el) { mark(el, 'rv', 120); });
    ['.cards', '.trustband', '.inds', '.pgrid', '.fit4', '.reports', '.artefacts', '.pairs', '.list-rows', '.ticks', '.picks', '.notfor', '.options', '.ww', '.faq'].forEach(function (sel) {
      doc.querySelectorAll('main ' + sel).forEach(function (group) {
        Array.prototype.forEach.call(group.children, function (child, i) { mark(child, 'rv', Math.min(i, 8) * 70); });
      });
    });
    doc.querySelectorAll('main .mk:not(.tabs .mk), main .pricebox, main .matrix-wrap, main .versus, main .tabs').forEach(function (el) { mark(el, 'rv', 80); });
  }

  /* ---------- Background drift: scenery moves slower than the page ---------- */
  var drifters = Array.prototype.slice.call(doc.querySelectorAll('.scene, .hero-scene__img'));
  function updateDrift() {
    if (reduced()) return;
    var vh = window.innerHeight;
    drifters.forEach(function (el) {
      var host = el.classList.contains('hero-scene__img') ? el.parentNode : el;
      var r = host.getBoundingClientRect();
      if (r.bottom < 0 || r.top > vh) return;
      var p = (r.top + r.height / 2 - vh / 2) / vh; // -1..1 around the viewport centre
      el.style.setProperty('--drift', (p * -40).toFixed(1) + 'px');
      if (host !== el) host.style.setProperty('--drift', (p * -40).toFixed(1) + 'px');
    });
  }

  /* ---------- Card light follows the pointer (fine pointers only) ---------- */
  if (window.matchMedia('(hover: hover) and (pointer: fine)').matches && !reduced()) {
    doc.querySelectorAll('.card, .pricebox, .tally, .pgrid > li, .ww > div').forEach(function (el) {
      el.classList.add('glow');
      el.addEventListener('pointermove', function (e) {
        var r = el.getBoundingClientRect();
        el.style.setProperty('--mx', (e.clientX - r.left) + 'px');
        el.style.setProperty('--my', (e.clientY - r.top) + 'px');
      });
    });
  }

  /* ---------- Scroll + resize loop (one rAF per frame) ---------- */
  var ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () {
      ticking = false;
      onHeaderScroll();
      updateJourney();
      updateDrift();
    });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  onHeaderScroll();
  updateJourney();
  updateDrift();

  /* ---------- Event hooks: clicks, section views, FAQ opens ---------- */
  doc.addEventListener('click', function (e) {
    var el = e.target.closest('[data-track]');
    if (el && !el.hasAttribute('data-tabs') && !el.hasAttribute('data-explorer')) track(el.getAttribute('data-track'), { label: el.textContent.trim().slice(0, 80) });
  });
  var viewTargets = doc.querySelectorAll('[data-track-view]');
  if ('IntersectionObserver' in window && viewTargets.length) {
    var vio = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        track(en.target.getAttribute('data-track-view'));
        vio.unobserve(en.target);
      });
    }, { threshold: 0.4 });
    viewTargets.forEach(function (el) { vio.observe(el); });
  }
  doc.querySelectorAll('details[data-track-open]').forEach(function (d) {
    d.addEventListener('toggle', function () {
      if (d.open) track(d.getAttribute('data-track-open'), { question: d.querySelector('summary').textContent.trim() });
    });
  });

  /* ---------- Explorer: pick one item, show its detail panel ----------
     Without JS every panel is visible in order. */
  doc.querySelectorAll('[data-explorer]').forEach(function (ex) {
    var picks = Array.prototype.slice.call(ex.querySelectorAll('[data-pick]'));
    var panels = picks.map(function (b) { return doc.getElementById(b.getAttribute('aria-controls')); });
    if (!picks.length) return;
    ex.classList.add('is-live');
    var show = function (i, user) {
      picks.forEach(function (b, k) {
        b.setAttribute('aria-pressed', String(k === i));
        if (panels[k]) panels[k].hidden = k !== i;
      });
      if (user && ex.dataset.track) track(ex.dataset.track, { item: picks[i].getAttribute('data-pick') });
      // On narrow screens the panel sits below the list: bring it into view.
      if (user && panels[i] && window.innerWidth < 900) {
        var r = panels[i].getBoundingClientRect();
        if (r.top > window.innerHeight * 0.75 || r.top < headerH()) {
          window.scrollTo({ top: r.top + window.scrollY - headerH() - 16, behavior: reduced() ? 'auto' : 'smooth' });
        }
      }
    };
    picks.forEach(function (b, i) {
      b.addEventListener('click', function (e) {
        if (e.isTrusted) ex.dispatchEvent(new CustomEvent('nx:user'));
        show(i, true);
      });
    });
    var start = picks.findIndex(function (b) { return b.getAttribute('aria-pressed') === 'true'; });
    show(start < 0 ? 0 : start, false);
    ex.__nx = { count: picks.length, start: start < 0 ? 0 : start, select: function (i) { show(i, false); }, panels: panels };
  });

  /* ---------- Self-check list: count what sounds familiar ---------- */
  doc.querySelectorAll('[data-checklist]').forEach(function (list) {
    var out = doc.getElementById(list.getAttribute('data-checklist'));
    if (!out) return;
    var n = out.querySelector('[data-tally-n]');
    var msg = out.querySelector('[data-tally-msg]');
    var update = function () {
      var c = list.querySelectorAll('input:checked').length;
      n.textContent = String(c);
      msg.textContent = c >= 3
        ? 'Three or more. An Audit is probably worth a conversation.'
        : c > 0 ? 'Keep going. Three or more usually means an Audit is worth investigating.' : 'Tick the ones that sound familiar.';
    };
    list.addEventListener('change', update);
    update();
  });

  /* ---------- Qualification forms on service pages: compose an email ---------- */
  doc.querySelectorAll('[data-qualify]').forEach(function (qf) {
    var key = qf.getAttribute('data-qualify');
    var started = false;
    qf.addEventListener('focusin', function () {
      if (started) return;
      started = true;
      track(key + '_form_start');
    });
    var setErr = function (input, msg) {
      var err = doc.getElementById(input.id + '-err');
      input.setAttribute('aria-invalid', msg ? 'true' : 'false');
      if (err) err.textContent = msg || '';
    };
    qf.addEventListener('submit', function (e) {
      e.preventDefault();
      var firstBad = null;
      qf.querySelectorAll('[required]').forEach(function (input) {
        var v = input.value.trim();
        var bad = input.type === 'email' ? !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) : !v;
        setErr(input, bad ? (input.getAttribute('data-err') || 'Please complete this field.') : '');
        if (bad && !firstBad) firstBad = input;
      });
      if (firstBad) { firstBad.focus(); return; }
      var lines = [];
      qf.querySelectorAll('[data-q]').forEach(function (group) {
        var label = group.getAttribute('data-q');
        var val;
        var boxes = group.querySelectorAll('input[type="checkbox"]:checked, input[type="radio"]:checked');
        if (group.querySelector('input[type="checkbox"], input[type="radio"]')) {
          val = Array.prototype.map.call(boxes, function (b) { return b.value; }).join(', ');
        } else {
          var f = group.querySelector('input, select, textarea');
          val = f ? f.value.trim() : '';
        }
        lines.push(label + ': ' + (val || '(not provided)'));
      });
      var company = qf.querySelector('[name="company"]');
      var subject = qf.getAttribute('data-subject') + (company && company.value.trim() ? ' (' + company.value.trim() + ')' : '');
      window.location.href = 'mailto:hello@neuraux.co.za?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(lines.join('\n'));
      track(key + '_form_complete');
      var st = qf.querySelector('[data-status]');
      if (st) st.textContent = 'Your email app should now open with your answers ready to send. Nothing is sent until you press send. If it didn\'t open, email hello@neuraux.co.za directly.';
    });
  });

  /* ---------- Inline validation on blur (contact, Audit and Blueprint forms) ----------
     A required field is checked when the visitor leaves it, once they've typed something,
     and its error clears as soon as the value becomes valid. Submit still checks everything. */
  doc.querySelectorAll('[data-enquiry] [required], [data-qualify] [required]').forEach(function (input) {
    var err = doc.getElementById(input.id + '-err');
    var isBad = function () {
      var v = input.value.trim();
      return input.type === 'email' ? !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) : !v;
    };
    var show = function (bad) {
      input.setAttribute('aria-invalid', bad ? 'true' : 'false');
      if (err) err.textContent = bad ? (input.getAttribute('data-err') || 'Please complete this field.') : '';
    };
    input.addEventListener('blur', function () { if (input.value.trim()) show(isBad()); });
    input.addEventListener('input', function () { if (input.getAttribute('aria-invalid') === 'true' && !isBad()) show(false); });
  });

  /* ---------- Sticky mobile CTA: shown after the hero, hidden near the form ---------- */
  var sticky = doc.querySelector('[data-sticky-cta]');
  if (sticky && 'IntersectionObserver' in window) {
    var heroEl = doc.querySelector('[data-sticky-after]');
    var hideEls = doc.querySelectorAll('[data-sticky-hide]');
    var pastHero = false, nearForm = false;
    var hidingNow = {};
    var syncSticky = function () {
      var on = pastHero && !nearForm && !menuOpen;
      sticky.classList.toggle('is-on', on);
      sticky.setAttribute('aria-hidden', String(!on));
      sticky.querySelectorAll('a').forEach(function (a) { a.tabIndex = on ? 0 : -1; });
    };
    if (heroEl) new IntersectionObserver(function (en) { pastHero = !en[0].isIntersecting && en[0].boundingClientRect.top < 0; syncSticky(); }).observe(heroEl);
    var hio = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { hidingNow[en.target.id] = en.isIntersecting; });
      nearForm = Object.keys(hidingNow).some(function (k) { return hidingNow[k]; });
      syncSticky();
    });
    hideEls.forEach(function (el) { hio.observe(el); });
    syncSticky();
  }

  /* ---------- Booking: Cal.com pop-up, loaded on first intent ---------- */
  // Each booking link is a real link to SETTINGS.BOOKING_URL in a new tab, so it
  // works without JavaScript. Cal.com's embed.js is loaded only when a visitor
  // first hovers, focuses or touches a booking link; a click then opens the
  // pop-up instead of the new tab.
  var calState = 'idle'; // idle, loading, ready, failed
  var calPending = null;  // link clicked before embed.js arrived
  var bookLinks = doc.querySelectorAll('a[data-book]');
  bookLinks.forEach(function (a) {
    if (/^https:\/\//.test(SETTINGS.BOOKING_URL)) a.href = SETTINGS.BOOKING_URL;
    a.target = '_blank';
    a.rel = 'noopener';
    a.setAttribute('aria-haspopup', 'dialog');
  });

  var calFallback = function (a) {
    var w = window.open(a.href, '_blank', 'noopener');
    if (!w) window.location.href = a.href;
  };
  var loadCal = function () {
    if (calState !== 'idle') return;
    calState = 'loading';
    // Cal.com's official element-click embed snippet (link and namespace unchanged)
    (function (C, A, L) { let p = function (a, ar) { a.q.push(ar); }; let d = C.document; C.Cal = C.Cal || function () { let cal = C.Cal; let ar = arguments; if (!cal.loaded) { cal.ns = {}; cal.q = cal.q || []; d.head.appendChild(d.createElement("script")).src = A; cal.loaded = true; } if (ar[0] === L) { const api = function () { p(api, arguments); }; const namespace = ar[1]; api.q = api.q || []; if(typeof namespace === "string"){cal.ns[namespace] = cal.ns[namespace] || api;p(cal.ns[namespace], ar);p(cal, ["initNamespace", namespace]);} else p(cal, ar); return;} p(cal, ar); }; })(window, "https://app.cal.com/embed/embed.js", "init");
    Cal("init", "30min", {origin:"https://app.cal.com"});
    Cal.config = Cal.config || {};
    Cal.config.forwardQueryParams = true;
    Cal.ns["30min"]("ui", {"theme":"dark","hideEventTypeDetails":false,"layout":"month_view"});

    var tag = doc.querySelector('script[src="https://app.cal.com/embed/embed.js"]');
    if (!tag) { calState = 'failed'; return; }
    tag.addEventListener('load', function () {
      calState = window.Cal && window.Cal.instance ? 'ready' : 'failed';
      if (calPending) { calPending.removeAttribute('aria-busy'); calPending = null; }
    });
    tag.addEventListener('error', function () {
      calState = 'failed';
      if (calPending) { var a = calPending; calPending = null; a.removeAttribute('aria-busy'); calFallback(a); }
    });
  };

  if (bookLinks.length) {
    var intent = function (e) {
      var a = e.target && e.target.closest && e.target.closest('a[data-book]');
      if (a) loadCal();
    };
    ['pointerover', 'focusin', 'touchstart', 'pointerdown'].forEach(function (t) {
      doc.addEventListener(t, intent, { passive: true, capture: true });
    });
    // Capture phase, so this runs before embed.js's own document click listener.
    doc.addEventListener('click', function (e) {
      var a = e.target && e.target.closest && e.target.closest('a[data-book]');
      if (!a) return;
      // Ctrl/Cmd/Shift or middle click: the visitor asked for a new tab, keep it.
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) { e.stopPropagation(); return; }
      if (calState === 'failed') { e.stopPropagation(); return; } // plain link
      e.preventDefault();
      track('booking_open', { label: a.textContent.trim() });
      if (calState === 'ready' || (window.Cal && window.Cal.instance)) return; // embed.js opens the pop-up from the data-cal-* attributes
      loadCal();
      if (calState === 'failed') { calFallback(a); return; }
      // Queue the pop-up; embed.js opens it as soon as it has loaded.
      var cfg = {};
      try { cfg = JSON.parse(a.getAttribute('data-cal-config') || '{}'); } catch (err) { /* keep defaults */ }
      Cal.ns[a.getAttribute('data-cal-namespace') || '30min']('modal', { calLink: a.getAttribute('data-cal-link'), config: cfg });
      calPending = a;
      a.setAttribute('aria-busy', 'true');
    }, true);
  }

  /* ---------- Founding places: one number, shown wherever pricing appears ---------- */
  doc.querySelectorAll('[data-founding]').forEach(function (el) {
    var left = el.querySelector('[data-founding-left]');
    var total = el.querySelector('[data-founding-total]');
    if (left) left.textContent = String(SETTINGS.FOUNDING_PLACES_LEFT);
    if (total) total.textContent = String(SETTINGS.FOUNDING_PLACES_TOTAL);
  });

  /* ---------- Contact form: sends through Web3Forms ---------- */
  var form = doc.querySelector('[data-enquiry]');
  if (form) {
    var labels = {
      audit: 'AI Experience Audit',
      blueprint: 'Conversation Design Blueprint',
      agency: 'Agency partnership',
      unsure: 'Not sure yet'
    };
    var params = new URLSearchParams(window.location.search);
    var pre = params.get('enquiry');
    if (pre && labels[pre]) {
      var radio = form.querySelector('input[name="interest"][value="' + pre + '"]');
      if (radio) radio.checked = true;
    }

    var status = form.querySelector('[data-status]');
    var sendBtn = form.querySelector('[data-send]');
    var sendLabel = sendBtn ? sendBtn.textContent : '';
    var keyInput = form.querySelector('input[name="access_key"]');
    var setError = function (input, msg) {
      var err = doc.getElementById(input.id + '-err');
      input.setAttribute('aria-invalid', msg ? 'true' : 'false');
      if (err) err.textContent = msg || '';
    };
    var say = function (kind, text, withMail) {
      status.textContent = '';
      status.className = 'form__status form__status--' + kind;
      status.appendChild(doc.createTextNode(text));
      if (withMail) {
        status.appendChild(doc.createTextNode(' Please email us instead at '));
        var a = doc.createElement('a');
        a.className = 'link';
        a.href = 'mailto:hello@neuraux.co.za';
        a.textContent = 'hello@neuraux.co.za';
        status.appendChild(a);
        status.appendChild(doc.createTextNode('.'));
      }
    };
    var busy = function (on) {
      form.setAttribute('aria-busy', String(on));
      if (sendBtn) { sendBtn.disabled = on; sendBtn.textContent = on ? 'Sending…' : sendLabel; }
    };

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = form.elements.name;
      var email = form.elements.email;
      var company = form.elements.company;
      var firstBad = null;
      [[name, 'Please add your name.'], [company, 'Please add your company.']].forEach(function (pair) {
        var bad = !pair[0].value.trim();
        setError(pair[0], bad ? pair[1] : '');
        if (bad && !firstBad) firstBad = pair[0];
      });
      var emailBad = !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim());
      setError(email, emailBad ? 'Please add a valid work email.' : '');
      if (emailBad && !firstBad) firstBad = email;
      if (firstBad) { firstBad.focus(); return; }

      var checked = form.querySelector('input[name="interest"]:checked');
      var interest = checked ? labels[checked.value] : labels.unsure;
      var who = name.value.trim();
      var co = company.value.trim();
      var trap = form.querySelector('input[name="botcheck"]');
      var key = keyInput ? keyInput.value.trim() : '';

      // A ticked honeypot means a bot: pretend it worked and send nothing.
      if (trap && trap.checked) { say('ok', 'Thanks, ' + who + ". We've got your note and will reply within one working day."); form.reset(); return; }

      if (!key || key === 'WEB3FORMS_KEY') {
        say('error', "Sorry, the form isn't connected yet, so your note wasn't sent.", true);
        return;
      }

      busy(true);
      status.textContent = '';
      var ctrl = 'AbortController' in window ? new AbortController() : null;
      var timer = setTimeout(function () { if (ctrl) ctrl.abort(); }, 15000);
      fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: key,
          subject: 'NeuraUX enquiry: ' + interest + ' from ' + co,
          from_name: 'NeuraUX website',
          name: who,
          email: email.value.trim(),
          company: co,
          interest: interest,
          message: form.elements.notes.value.trim() || '(not provided)',
          botcheck: false
        }),
        signal: ctrl ? ctrl.signal : undefined
      }).then(function (res) {
        return res.json().catch(function () { return {}; }).then(function (data) {
          if (!res.ok || !data.success) throw new Error(data.message || 'Request failed');
        });
      }).then(function () {
        say('ok', 'Thanks, ' + who + ". We've got your note and will reply within one working day.");
        track('contact_form_sent', { interest: interest });
        form.reset();
        if (pre && labels[pre]) { var r = form.querySelector('input[name="interest"][value="' + pre + '"]'); if (r) r.checked = true; }
      }).catch(function () {
        say('error', "Sorry, your note didn't send. Nothing was lost on your side.", true);
      }).then(function () {
        clearTimeout(timer);
        busy(false);
        status.focus();
      });
    });
  }

  /* =========================================================
     Living layer: theme switch, dot-matrix scenery, auto-playing
     click-throughs and live mockups. Nothing here changes content;
     every motion stops under prefers-reduced-motion, pauses when
     off screen or in a background tab, and hands control back the
     moment a visitor clicks.
     ========================================================= */

  /* ---------- Theme switch: dark (default) and light, remembered ---------- */
  var themeMeta = doc.querySelector('meta[name="theme-color"]');
  function theme() { return root.getAttribute('data-theme') === 'light' ? 'light' : 'dark'; }
  var SUN = '<svg class="i-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.2M12 19.3v2.2M4.6 4.6l1.6 1.6M17.8 17.8l1.6 1.6M2.5 12h2.2M19.3 12h2.2M4.6 19.4l1.6-1.6M17.8 6.2l1.6-1.6"/></svg>';
  var MOON = '<svg class="i-moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" aria-hidden="true"><path d="M20.2 14.6A8.4 8.4 0 0 1 9.4 3.8a8.4 8.4 0 1 0 10.8 10.8Z"/></svg>';
  function syncThemeUI() {
    var t = theme();
    doc.querySelectorAll('[data-theme-toggle]').forEach(function (b) {
      b.setAttribute('aria-label', t === 'light' ? 'Switch to dark theme' : 'Switch to light theme');
      b.setAttribute('title', t === 'light' ? 'Dark theme' : 'Light theme');
    });
    if (themeMeta) themeMeta.setAttribute('content', t === 'light' ? '#F2F2EF' : '#000000');
  }
  function setTheme(t) {
    if (!reduced()) root.classList.add('theme-fade');
    root.setAttribute('data-theme', t);
    try { localStorage.setItem('nx-theme', t); } catch (e) { /* private mode: not remembered */ }
    syncThemeUI();
    doc.dispatchEvent(new CustomEvent('nx:theme', { detail: { theme: t } }));
    setTimeout(function () { root.classList.remove('theme-fade'); }, 450);
  }
  var hdrIn = doc.querySelector('.hdr__in');
  if (hdrIn) {
    var tb = doc.createElement('button');
    tb.type = 'button';
    tb.className = 'theme-btn';
    tb.setAttribute('data-theme-toggle', '');
    tb.innerHTML = SUN + MOON;
    tb.addEventListener('click', function () { setTheme(theme() === 'light' ? 'dark' : 'light'); });
    hdrIn.insertBefore(tb, hdrIn.querySelector('.hdr__cta') || hdrIn.querySelector('.hdr__toggle'));
    syncThemeUI();
  }

  /* ---------- Shared helpers: in-view state and a pausable clock ---------- */
  function watchView(el, threshold, cb) {
    if (!('IntersectionObserver' in window)) { cb(true); return; }
    new IntersectionObserver(function (en) { cb(en[0].isIntersecting); }, { threshold: threshold || 0 }).observe(el);
  }
  var liveOK = !reduced() && 'IntersectionObserver' in window;

  /* ---------- Dot-matrix scenery: rim-light images redrawn as live pixels ---------- */
  function Dots(host, opts) {
    var cv = doc.createElement('canvas');
    cv.className = 'dots';
    cv.setAttribute('aria-hidden', 'true');
    host.insertBefore(cv, host.firstChild);
    var ctx = cv.getContext('2d');
    var img = new Image();
    var cells = null, W = 0, H = 0, cell = 6, dpr = 1, ink = '#fff', alpha = .9;
    var visible = false, raf = 0, last = 0, src = '';

    function fit(iw, ih) {
      var m = opts.mode();
      var dw, dh;
      if (m.size === 'h88') { dh = H * .88; dw = dh * iw / ih; }
      else if (m.size === 'w1400') { dw = Math.max(W, 1400); dh = dw * ih / iw; }
      else { var sc = Math.max(W / iw, H / ih); dw = iw * sc; dh = ih * sc; }
      return [(W - dw) * m.px, (H - dh) * m.py, dw, dh];
    }
    function readInk() {
      ink = getComputedStyle(host).getPropertyValue('--white').trim() || '#fff';
      alpha = (theme() === 'light' ? .62 : .92) * (opts.alpha || 1);
    }
    function layout() {
      W = cv.offsetWidth; H = cv.offsetHeight;
      if (!W || !H || !img.naturalWidth) return;
      dpr = Math.min(2, window.devicePixelRatio || 1);
      cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
      cell = W < 700 ? 5 : 6;
      var cols = Math.ceil(W / cell), rows = Math.ceil(H / cell);
      var off = doc.createElement('canvas');
      off.width = cols; off.height = rows;
      var o = off.getContext('2d');
      o.fillStyle = '#000'; o.fillRect(0, 0, cols, rows);
      var f = fit(img.naturalWidth, img.naturalHeight);
      o.drawImage(img, f[0] / cell, f[1] / cell, f[2] / cell, f[3] / cell);
      var d = o.getImageData(0, 0, cols, rows).data;
      var list = [];
      for (var y = 0; y < rows; y++) {
        for (var x = 0; x < cols; x++) {
          var k = (y * cols + x) * 4;
          var l = (d[k] * .2126 + d[k + 1] * .7152 + d[k + 2] * .0722) / 255;
          l = Math.pow(l, 1.35) * 1.2;       // keep faint haze sparse, rims bright
          if (l > .04) list.push(x * cell, y * cell, Math.min(1, l), Math.random() * 6.283);
        }
      }
      cells = new Float32Array(list);
      readInk();
      draw(performance.now());
    }
    function draw(t) {
      if (!cells) return;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);
      ctx.fillStyle = ink;
      ctx.globalAlpha = alpha;
      var s = t / 1000;
      var band = ((s / 9) % 1) * 1.7 - .35;      // a light sweeps across every 9s
      for (var i = 0; i < cells.length; i += 4) {
        var x = cells[i], y = cells[i + 1], l = cells[i + 2], ph = cells[i + 3];
        var wave = .76 + .24 * Math.sin((x * .9 + y * .55) * .011 - s * 1.5);
        var dx = x / W - band;
        var v = l * wave * (.9 + .1 * Math.sin(s * 2.1 + ph)) * (1 + .55 * Math.exp(-dx * dx * 55));
        var z = cell * Math.min(.94, Math.sqrt(v) * 1.02);
        if (z < .8) continue;
        ctx.fillRect(x + (cell - z) / 2, y + (cell - z) / 2, z, z);
      }
    }
    function loop(t) {
      raf = 0;
      if (!visible || doc.hidden) return;
      if (t - last > 33) { last = t; draw(t); }   // about 30 frames a second is plenty
      raf = requestAnimationFrame(loop);
    }
    function play() { if (!raf && visible && !doc.hidden) raf = requestAnimationFrame(loop); }
    function load() {
      var next = opts.src();
      if (!next || next === src) { layout(); return; }
      src = next;
      img.onload = function () { layout(); cv.classList.add('is-on'); host.classList.add('has-dots'); play(); };
      img.src = src;
    }
    watchView(host, 0, function (on) { visible = on; if (on) play(); });
    doc.addEventListener('visibilitychange', play);
    doc.addEventListener('nx:theme', function () { readInk(); draw(performance.now()); });
    var rt = 0;
    window.addEventListener('resize', function () { clearTimeout(rt); rt = setTimeout(load, 200); });
    load();
  }
  function cssUrl(v) { var m = /url\(["']?([^"')]+)["']?\)/.exec(v || ''); return m ? m[1] : ''; }
  function pct(v, i) {
    var parts = (v || '50% 50%').split(/\s+/);
    var p = parts[i] || '50%';
    if (p === 'left' || p === 'top') return 0;
    if (p === 'right' || p === 'bottom') return 1;
    if (p === 'center') return .5;
    return parseFloat(p) / 100 || 0;
  }
  if (liveOK && window.HTMLCanvasElement) {
    var heroImg = doc.querySelector('.hero-scene__img');
    if (heroImg) {
      var phone = window.matchMedia('(max-width: 640px)');
      Dots(heroImg.parentNode, {
        src: function () { return cssUrl(getComputedStyle(heroImg).backgroundImage); },
        mode: function () { return phone.matches ? { size: 'cover', px: .55, py: .2 } : { size: 'h88', px: 1, py: .58 }; }
      });
    }
    doc.querySelectorAll('.scene').forEach(function (sc) {
      Dots(sc, {
        alpha: .85,
        src: function () { return cssUrl(getComputedStyle(sc, '::before').backgroundImage); },
        mode: function () {
          var cs = getComputedStyle(sc, '::before');
          return { size: /1400/.test(cs.backgroundSize) ? 'w1400' : 'cover', px: pct(cs.backgroundPosition, 0), py: pct(cs.backgroundPosition, 1) };
        }
      });
    });
  }

  /* ---------- Auto-playing click-throughs: tabs and explorers ----------
     Plays only while the component is on screen, pauses while the pointer
     or focus is inside it, and stops for good once the visitor chooses. */
  function evenPanels(panels) {
    var list = panels.filter(Boolean);
    var fix = function () {
      var max = 0;
      list.forEach(function (p) { p.style.minHeight = ''; });
      list.forEach(function (p) {
        var was = p.hidden; p.hidden = false;
        max = Math.max(max, p.offsetHeight);
        p.hidden = was;
      });
      list.forEach(function (p) { p.style.minHeight = max + 'px'; });
    };
    fix();
    var t = 0;
    window.addEventListener('resize', function () { clearTimeout(t); t = setTimeout(fix, 200); });
    return function () { list.forEach(function (p) { p.style.minHeight = ''; }); };
  }
  function Autoplay(host, ctl, ms) {
    if (!ctl || ctl.count < 2) return;
    var i = ctl.start || 0, timer = 0, remaining = ms, started = 0;
    var inView = false, hold = false, stopped = false, running = false;
    var release = evenPanels(ctl.panels || []);
    host.style.setProperty('--ap-ms', ms + 'ms');
    host.classList.add('is-autoplay', 'is-paused');
    var schedule = function (t) { clearTimeout(timer); started = Date.now(); remaining = t; timer = setTimeout(next, t); };
    var next = function () { i = (i + 1) % ctl.count; ctl.select(i); schedule(ms); };
    var sync = function () {
      var go = inView && !hold && !stopped && !doc.hidden;
      if (go && !running) { running = true; host.classList.remove('is-paused'); schedule(remaining); }
      else if (!go && running) {
        running = false; clearTimeout(timer);
        remaining = Math.max(300, remaining - (Date.now() - started));
        host.classList.add('is-paused');
      }
    };
    watchView(host, .35, function (on) { inView = on; sync(); });
    host.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') { hold = true; sync(); } });
    host.addEventListener('pointerleave', function () { hold = false; sync(); });
    host.addEventListener('focusin', function () { hold = true; sync(); });
    host.addEventListener('focusout', function (e) { if (!host.contains(e.relatedTarget)) { hold = false; sync(); } });
    doc.addEventListener('visibilitychange', sync);
    host.addEventListener('nx:user', function () {
      stopped = true; running = false; clearTimeout(timer);
      host.classList.remove('is-autoplay', 'is-paused');
      release();
    });
  }
  if (liveOK) {
    doc.querySelectorAll('[data-tabs]').forEach(function (w) { Autoplay(w, w.__nx, 6500); });
    doc.querySelectorAll('[data-explorer]').forEach(function (x) { Autoplay(x, x.__nx, 5200); });
  }

  /* ---------- Cyclers: one item at a time comes into focus ---------- */
  function Cycle(host, getItems, ms) {
    var i = -1, timer = 0, on = false;
    var tick = function () {
      var items = getItems();
      items.forEach(function (el) { el.classList.remove('is-hot'); });
      if (!items.length) return;
      i = (i + 1) % items.length;
      items[i].classList.add('is-hot');
    };
    var sync = function () {
      clearInterval(timer);
      if (on && !doc.hidden) { tick(); timer = setInterval(tick, ms); }
    };
    watchView(host, .25, function (v) { on = v; sync(); });
    doc.addEventListener('visibilitychange', sync);
  }
  function visibleIn(host, sel) {
    return function () {
      return Array.prototype.filter.call(host.querySelectorAll(sel), function (el) { return el.offsetParent !== null; });
    };
  }
  if (liveOK) {
    var ROWS = '.spec__row, .tx__row, .notes__row, .signals > div, .mini-rows li, .fixlist li, .path li, .audit__row';
    doc.querySelectorAll('main .mk').forEach(function (mk) {
      mk.classList.add('is-live');
      var setH = function () { mk.style.setProperty('--scan-h', (mk.offsetHeight + 100) + 'px'); };
      setH(); window.addEventListener('resize', setH);
      if (!mk.closest('[data-tabs]')) Cycle(mk, visibleIn(mk, ROWS), 1900);
    });
    [['.indx__grid', '.indx__card', 2600], ['.list-rows', ':scope > li', 2200], ['.steps', '.step', 2000],
     ['.pgrid', ':scope > li', 2200], ['.matrix', '.quad li', 1500], ['.versus', 'li', 1300],
     ['.journey__list', '.journey__node', 1400], ['.fit4', ':scope > li', 2200]].forEach(function (c) {
      doc.querySelectorAll('main ' + c[0]).forEach(function (g) { Cycle(g, visibleIn(g, c[1]), c[2]); });
    });
  }

  /* ---------- Sample audit: bars fill, the total counts up, the fix list ticks off ---------- */
  if (liveOK) {
    doc.querySelectorAll('main .seg').forEach(function (seg) { seg.classList.add('is-empty'); });
    doc.querySelectorAll('main .mk').forEach(function (mk) {
      var segs = mk.querySelectorAll('.seg');
      var total = mk.querySelector('.audit__total-n [aria-hidden="true"]');
      var done = false;
      if (!segs.length && !total) return;
      watchView(mk, .3, function (on) {
        if (!on || done) return;
        done = true;
        segs.forEach(function (s, k) { setTimeout(function () { s.classList.remove('is-empty'); }, 250 + k * 160); });
        var node = total && total.firstChild;
        if (node && node.nodeType === 3) {
          var to = parseInt(node.nodeValue, 10) || 0, t0 = performance.now();
          var step = function (t) {
            var p = Math.min(1, (t - t0) / 1400);
            node.nodeValue = String(Math.round(to * (1 - Math.pow(1 - p, 3))));
            if (p < 1) requestAnimationFrame(step);
          };
          requestAnimationFrame(step);
        }
      });
    });
    doc.querySelectorAll('main .chk').forEach(function (list) {
      var items = list.querySelectorAll('li');
      if (!items.length) return;
      list.classList.add('is-live');
      var timers = [], on = false;
      var run = function () {
        timers.forEach(clearTimeout); timers = [];
        items.forEach(function (li) { li.classList.remove('is-done'); });
        if (!on || doc.hidden) return;
        items.forEach(function (li, k) { timers.push(setTimeout(function () { li.classList.add('is-done'); }, 500 + k * 750)); });
        timers.push(setTimeout(run, 500 + items.length * 750 + 4200));
      };
      watchView(list, .5, function (v) { on = v; if (v) run(); else { timers.forEach(clearTimeout); items.forEach(function (li) { li.classList.add('is-done'); }); } });
      doc.addEventListener('visibilitychange', function () { if (!doc.hidden && on) run(); });
    });
  }

  /* ---------- Home FIX card: the prototype plays through its screens ---------- */
  if (liveOK) {
    doc.querySelectorAll('.csx-card__media[data-screens]').forEach(function (media) {
      var urls = media.getAttribute('data-screens').split(',').map(function (u) { return u.trim(); }).filter(Boolean);
      if (!urls.length) return;
      var MS = 3200;
      media.style.setProperty('--ap-ms', MS + 'ms');
      var shots = urls.map(function (u) {
        var im = doc.createElement('img');
        im.className = 'screen'; im.alt = ''; im.setAttribute('aria-hidden', 'true');
        im.width = 390; im.height = 844; im.decoding = 'async'; im.loading = 'lazy';
        im.src = u;
        media.appendChild(im);
        return im;
      });
      var bar = doc.createElement('div');
      bar.className = 'screens-bar'; bar.setAttribute('aria-hidden', 'true');
      for (var k = 0; k <= shots.length; k++) bar.appendChild(doc.createElement('i'));
      media.appendChild(bar);
      var ticks = bar.children, n = shots.length + 1, i = 0, timer = 0, on = false, hold = false;
      var show = function (j) {
        i = j;
        media.classList.toggle('is-off', j > 0);
        shots.forEach(function (im, k) { im.classList.toggle('is-on', k === j - 1); });
        Array.prototype.forEach.call(ticks, function (t, k) {
          t.classList.toggle('is-done', k < j);
          t.classList.remove('is-on');
        });
        void bar.offsetWidth;     // restart the fill animation
        ticks[j].classList.add('is-on');
      };
      var sync = function () {
        clearInterval(timer);
        var go = on && !hold && !doc.hidden;
        media.classList.toggle('is-paused', !go);
        if (go) timer = setInterval(function () { show((i + 1) % n); }, MS);
      };
      media.classList.add('is-playing');
      show(0);
      watchView(media, .4, function (v) { on = v; sync(); });
      media.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') { hold = true; sync(); } });
      media.addEventListener('pointerleave', function () { hold = false; sync(); });
      doc.addEventListener('visibilitychange', sync);
    });
  }
})();
