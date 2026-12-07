/* Come Achieve: site behaviour (no dependencies).
   - mobile menu (focus trap, Escape, closes on resize)
   - FAQ accordions
   - course filters (level + search) and career-path search
   - enquiry form: validation + POST /api/contact (same contract as before)
*/
(function () {
  'use strict';

  var PHONE = { display: '+91 91212 90393', href: 'tel:+919121290393' };
  var EMAIL = 'comeachieve@gmail.com';

  var root = document.documentElement;
  root.classList.add('js');

  /* ---------- Theme: saved choice wins; otherwise follow the system ---------- */
  var THEME_KEY = 'ca-theme';
  var themeToggle = document.querySelector('[data-theme-toggle]');
  var systemDark = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;
  var storedTheme = function () {
    try { var t = localStorage.getItem(THEME_KEY); return t === 'light' || t === 'dark' ? t : null; } catch (e) { return null; }
  };
  var applyTheme = function (theme) {
    root.setAttribute('data-theme', theme);
    if (themeToggle) themeToggle.setAttribute('aria-pressed', String(theme === 'dark'));
    // Browser UI colour follows the site theme, not only the OS.
    document.querySelectorAll('meta[name="theme-color"]').forEach(function (m) {
      m.setAttribute('content', theme === 'dark' ? '#121416' : '#F6F7F9');
    });
  };
  applyTheme(storedTheme() || (systemDark && systemDark.matches ? 'dark' : 'light'));
  if (themeToggle) {
    themeToggle.addEventListener('click', function () {
      var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      try { localStorage.setItem(THEME_KEY, next); } catch (e) {}
      applyTheme(next);
    });
  }
  if (systemDark) {
    var onSystemChange = function (e) { if (!storedTheme()) applyTheme(e.matches ? 'dark' : 'light'); };
    if (systemDark.addEventListener) systemDark.addEventListener('change', onSystemChange);
    else if (systemDark.addListener) systemDark.addListener(onSystemChange);
  }

  /* ---------- Journey line: draws once when the section comes into view ---------- */
  var journey = document.querySelector('[data-journey]');
  if (journey) {
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce || !('IntersectionObserver' in window)) {
      journey.classList.add('is-in');
    } else {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) { journey.classList.add('is-in'); io.disconnect(); }
        });
      }, { threshold: 0.35 });
      io.observe(journey);
    }
  }

  /* ---------- Footer year ---------- */
  document.querySelectorAll('.site-footer .footer-bottom p:first-child').forEach(function (p) {
    p.textContent = p.textContent.replace(/\d{4}/, String(new Date().getFullYear()));
  });

  /* ---------- Mobile menu ---------- */
  var toggle = document.querySelector('.menu-toggle');
  var panel = document.getElementById('mobile-nav');
  if (toggle && panel) {
    var menuIcon = toggle.querySelector('svg path');
    var label = toggle.querySelector('.sr-only');
    var ICON_MENU = 'M4 6h16M4 12h16M4 18h16';
    var ICON_CLOSE = 'M18 6 6 18M6 6l12 12';

    var setOpen = function (open, returnFocus) {
      toggle.setAttribute('aria-expanded', String(open));
      panel.hidden = !open;
      panel.setAttribute('data-open', String(open));
      document.body.style.overflow = open ? 'hidden' : '';
      if (menuIcon) menuIcon.setAttribute('d', open ? ICON_CLOSE : ICON_MENU);
      if (label) label.textContent = open ? 'Close menu' : 'Open menu';
      if (open) {
        var first = panel.querySelector('a');
        if (first) first.focus();
      } else if (returnFocus) {
        toggle.focus();
      }
    };
    var isOpen = function () { return toggle.getAttribute('aria-expanded') === 'true'; };

    toggle.addEventListener('click', function () { setOpen(!isOpen(), false); });
    document.addEventListener('keydown', function (e) {
      if (!isOpen()) return;
      if (e.key === 'Escape') { setOpen(false, true); return; }
      if (e.key !== 'Tab') return;
      var items = [toggle].concat(Array.prototype.slice.call(panel.querySelectorAll('a, button')));
      var first = items[0];
      var last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    });
    window.addEventListener('resize', function () { if (window.innerWidth >= 1024 && isOpen()) setOpen(false, false); });
    panel.addEventListener('click', function (e) { if (e.target.closest('a')) setOpen(false, false); });
  }

  /* ---------- Accordions (one open at a time per list) ---------- */
  document.querySelectorAll('.accordion').forEach(function (acc) {
    var triggers = acc.querySelectorAll('.accordion__trigger');
    triggers.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var expand = btn.getAttribute('aria-expanded') !== 'true';
        triggers.forEach(function (other) {
          other.setAttribute('aria-expanded', 'false');
          var p = document.getElementById(other.getAttribute('aria-controls'));
          if (p) p.hidden = true;
        });
        if (expand) {
          btn.setAttribute('aria-expanded', 'true');
          var panelEl = document.getElementById(btn.getAttribute('aria-controls'));
          if (panelEl) panelEl.hidden = false;
        }
      });
    });
  });

  /* ---------- Filtering helpers ---------- */
  function setupFilter(root, opts) {
    if (!root) return;
    var section = root.parentElement;
    var items = Array.prototype.slice.call(section.querySelectorAll(opts.itemSelector));
    var search = root.querySelector('input[type=search]');
    var count = section.querySelector('[data-count]');
    var empty = section.querySelector('[data-empty]');
    var list = section.querySelector(opts.listSelector);
    var levelButtons = Array.prototype.slice.call(root.querySelectorAll('.segmented button'));
    var level = 'All';

    function apply() {
      var q = search ? search.value.trim().toLowerCase() : '';
      var shown = 0;
      items.forEach(function (li) {
        var okLevel = level === 'All' || li.getAttribute('data-level') === level;
        var okQuery = !q || (li.getAttribute('data-search') || '').indexOf(q) !== -1;
        li.hidden = !(okLevel && okQuery);
        if (!li.hidden) shown++;
      });
      if (count) count.textContent = 'Showing ' + shown + ' of ' + items.length + ' ' + opts.noun;
      if (empty) empty.hidden = shown > 0;
      if (list) list.hidden = shown === 0;
    }

    levelButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var text = btn.textContent.trim();
        level = text === 'All levels' ? 'All' : text;
        levelButtons.forEach(function (b) { b.setAttribute('aria-pressed', String(b === btn)); });
        apply();
      });
    });
    if (search) search.addEventListener('input', apply);
    var clear = section.querySelector('[data-clear]');
    if (clear) clear.addEventListener('click', function () {
      if (search) search.value = '';
      level = 'All';
      levelButtons.forEach(function (b, i) { b.setAttribute('aria-pressed', String(i === 0)); });
      apply();
      if (search) search.focus();
    });
  }
  setupFilter(document.querySelector('[data-course-filters]'), {
    itemSelector: '[data-course-results] li[data-level]', listSelector: '[data-course-results]', noun: 'programs'
  });
  setupFilter(document.querySelector('[data-domain-filters]'), {
    itemSelector: '[data-domain-list] > li', listSelector: '[data-domain-list]', noun: 'domains'
  });

  /* ---------- Enquiry form ---------- */
  var form = document.querySelector('form.form-card');
  if (!form) return;

  var FIELDS = ['fullName', 'email', 'phone', 'background', 'interestedDomain', 'message'];
  var BACKGROUNDS = ['Student', 'IT Professional', 'Non-IT Professional', 'Fresher', 'Other'];
  var GENERIC_ERROR = 'We couldn’t send your enquiry just now. Please try again in a moment, or call us directly.';
  var startedAt = Date.now();
  var submitBtn = form.querySelector('button[type=submit]');
  var submitHtml = submitBtn.innerHTML;
  var live = form.querySelector('[aria-live]');
  var formParent = form.parentElement;

  var field = function (name) { return form.elements.namedItem(name); };

  // Pre-select course from ?interest=<id> (links from course and career-path pages).
  var interest = new URLSearchParams(window.location.search).get('interest');
  if (interest) {
    var slugMap = {};
    document.querySelectorAll('.site-footer a[href*="courses/"]').forEach(function (a) {
      var parts = a.getAttribute('href').split(/[?#]/)[0].split('/').filter(Boolean);
      if (parts[parts.length - 2] === 'courses') slugMap[parts[parts.length - 1]] = a.textContent.trim();
    });
    var domainTitles = {
      'software-development': 'Software Development', 'data-and-ai': 'Data & AI', 'cloud-computing': 'Cloud Computing',
      'cyber-security': 'Cyber Security', 'devops-and-sre': 'DevOps & SRE', 'it-support-and-infrastructure': 'IT Support & Infrastructure',
      'business-intelligence': 'Business Intelligence', 'testing-and-qa': 'Testing & QA',
      'product-and-project-management': 'Product & Project Management', 'emerging-technologies': 'Emerging Technologies'
    };
    var wanted = slugMap[interest] || domainTitles[interest];
    var select = field('interestedDomain');
    if (wanted && select) {
      for (var i = 0; i < select.options.length; i++) {
        if (select.options[i].value === wanted) { select.selectedIndex = i; break; }
      }
    }
  }

  function validate(name, raw) {
    var v = (raw || '').trim();
    switch (name) {
      case 'fullName':
        if (v.length < 2) return 'Enter your full name.';
        if (v.length > 80) return 'Keep your name under 80 characters.';
        if (/[<>{}]/.test(v)) return 'Remove special characters like < > from your name.';
        return '';
      case 'email':
        if (!v) return 'Enter your email address.';
        if (v.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) return 'Enter a valid email address, like name@example.com.';
        return '';
      case 'phone':
        if (!v) return 'Enter your phone number.';
        if (!/^\+?[\d\s()-]+$/.test(v)) return 'Use digits only, optionally starting with +.';
        var digits = v.replace(/\D/g, '').length;
        if (digits < 10 || digits > 15) return 'Enter a phone number with 10 to 15 digits.';
        return '';
      case 'background':
        return BACKGROUNDS.indexOf(v) === -1 ? 'Choose your current background.' : '';
      case 'interestedDomain':
        return v ? '' : 'Choose the course or domain you are interested in.';
      case 'message':
        return v.length > 2000 ? 'Keep your message under 2000 characters.' : '';
    }
    return '';
  }

  function setError(name, msg) {
    var el = field(name);
    if (!el) return;
    var wrap = el.closest('.field');
    var errId = el.id + '-error';
    var existing = document.getElementById(errId);
    var hint = name === 'message' ? document.getElementById(el.id + '-hint') : null;
    if (msg) {
      el.setAttribute('aria-invalid', 'true');
      if (!existing) {
        existing = document.createElement('p');
        existing.id = errId;
        existing.className = 'field__error';
        wrap.appendChild(existing);
      }
      existing.textContent = msg;
      el.setAttribute('aria-describedby', errId);
      if (hint) hint.hidden = true;
    } else {
      el.removeAttribute('aria-invalid');
      if (existing) existing.remove();
      if (hint) { hint.hidden = false; el.setAttribute('aria-describedby', hint.id); }
      else el.removeAttribute('aria-describedby');
    }
  }

  FIELDS.forEach(function (name) {
    var el = field(name);
    if (!el) return;
    el.addEventListener('blur', function () {
      if (!el.value && name !== 'message') return;
      setError(name, validate(name, el.value));
    });
    el.addEventListener(el.tagName === 'SELECT' ? 'change' : 'input', function () {
      if (el.getAttribute('aria-invalid')) setError(name, '');
    });
  });

  function showAlert(kind, htmlContent) {
    var icon = kind === 'error'
      ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM12 8v4M12 16h.01"></path></svg>'
      : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM12 16v-4M12 8h.01"></path></svg>';
    live.innerHTML = '<p class="form-alert form-alert--' + kind + '">' + icon + '<span>' + htmlContent + '</span></p>';
  }
  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function setBusy(busy) {
    submitBtn.disabled = busy;
    form.setAttribute('aria-busy', String(busy));
    FIELDS.forEach(function (n) { var el = field(n); if (el) el.disabled = busy; });
    submitBtn.innerHTML = busy ? '<span class="spinner" aria-hidden="true"></span> Sending…' : submitHtml;
  }
  function focusFirstError() {
    for (var i = 0; i < FIELDS.length; i++) {
      var el = field(FIELDS[i]);
      if (el && el.getAttribute('aria-invalid') === 'true') { el.focus(); return; }
    }
  }

  function showSuccess() {
    var card = document.createElement('div');
    card.className = 'card form-success';
    card.setAttribute('role', 'status');
    card.innerHTML =
      '<span class="form-success__icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 11.1V12a10 10 0 1 1-5.9-9.1M22 4 12 14l-3-3"></path></svg></span>' +
      '<h3 tabindex="-1">Enquiry received</h3>' +
      '<p>Thank you. Our career team will contact you shortly using the phone number or email you gave us.</p>' +
      '<button type="button" class="btn btn--secondary">Send another enquiry</button>';
    form.hidden = true;
    formParent.appendChild(card);
    card.querySelector('h3').focus();
    card.querySelector('button').addEventListener('click', function () {
      card.remove();
      form.reset();
      live.innerHTML = '';
      startedAt = Date.now();
      form.hidden = false;
      field('fullName').focus();
    });
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (submitBtn.disabled) return;
    live.innerHTML = '';

    var values = {};
    var hasError = false;
    FIELDS.forEach(function (n) {
      var el = field(n);
      values[n] = el ? el.value.trim() : '';
      var msg = validate(n, values[n]);
      setError(n, msg);
      if (msg) hasError = true;
    });
    if (hasError) { focusFirstError(); return; }

    var honeypot = field('website');
    var payload = Object.assign({}, values, { website: honeypot ? honeypot.value : '', startedAt: startedAt });
    var controller = 'AbortController' in window ? new AbortController() : null;
    var timer = controller ? setTimeout(function () { controller.abort(); }, 15000) : null;

    setBusy(true);
    // Needs a backend. GitHub Pages only serves files, so on Pages this request
    // fails and the visitor is told to call or email instead (see README).
    fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(payload),
      signal: controller ? controller.signal : undefined
    })
      .then(function (res) {
        var isJson = (res.headers.get('content-type') || '').indexOf('application/json') !== -1;
        // No function deployed: 404/405, or an HTML page came back instead of JSON.
        if (res.status === 404 || res.status === 405 || !isJson) return { kind: 'unavailable' };
        return res.json().then(
          function (data) { return { kind: 'json', ok: res.ok, data: data }; },
          function () { return { kind: 'error' }; }
        );
      })
      .catch(function () { return { kind: 'error' }; })
      .then(function (r) {
        if (timer) clearTimeout(timer);
        setBusy(false);
        if (r.kind === 'unavailable') {
          showAlert('info', 'Online enquiries aren’t connected on this version of the site yet, so nothing was sent. Please call <a href="' +
            PHONE.href + '">' + PHONE.display + '</a> or email <a href="mailto:' + EMAIL + '">' + EMAIL + '</a>.');
          return;
        }
        var d = r.kind === 'json' ? r.data : null;
        if (d && typeof d === 'object' && typeof d.ok === 'boolean') {
          // Only report success when the server explicitly confirms it.
          if (d.ok && r.ok) { showSuccess(); return; }
          showAlert('error', escapeHtml(d.message || GENERIC_ERROR));
          if (d.fieldErrors && typeof d.fieldErrors === 'object') {
            Object.keys(d.fieldErrors).forEach(function (k) {
              if (FIELDS.indexOf(k) !== -1) setError(k, String(d.fieldErrors[k]));
            });
            focusFirstError();
          }
          return;
        }
        showAlert('error', GENERIC_ERROR);
      });
  });
})();
