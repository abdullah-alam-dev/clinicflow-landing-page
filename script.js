/* ==========================================================================
   ClinicFlow - progressive enhancement
   Vanilla JS, no dependencies. Every feature degrades gracefully:
   the site is fully readable and navigable with JavaScript disabled.
   ========================================================================== */
(function () {
  'use strict';

  var root = document.documentElement;
  var reduceMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  var prefersReducedMotion = function () { return reduceMotionQuery.matches; };

  var $ = function (selector, scope) { return (scope || document).querySelector(selector); };
  var $$ = function (selector, scope) { return Array.prototype.slice.call((scope || document).querySelectorAll(selector)); };

  root.classList.add('js');

  /* ------------------------------------------------------------------------
     1. Accessible mobile navigation
     ------------------------------------------------------------------------ */
  function initNavigation() {
    var toggle = $('.nav-toggle');
    var menu = toggle && document.getElementById(toggle.getAttribute('aria-controls'));
    if (!toggle || !menu) return;

    var desktopQuery = window.matchMedia('(min-width: 961px)');

    function setOpen(open, options) {
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
      menu.classList.toggle('is-open', open);
      if (!open && options && options.restoreFocus) toggle.focus();
    }

    toggle.addEventListener('click', function () {
      setOpen(toggle.getAttribute('aria-expanded') !== 'true');
    });

    // Close after choosing a link (useful for same-page anchors).
    menu.addEventListener('click', function (event) {
      if (event.target.closest('a')) setOpen(false);
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
        setOpen(false, { restoreFocus: true });
      }
    });

    // Click outside the header closes the menu.
    document.addEventListener('click', function (event) {
      if (toggle.getAttribute('aria-expanded') === 'true' && !event.target.closest('.site-header')) {
        setOpen(false);
      }
    });

    // Reset state when resizing up to the desktop layout.
    var onBreakpoint = function (e) { if (e.matches) setOpen(false); };
    if (desktopQuery.addEventListener) desktopQuery.addEventListener('change', onBreakpoint);
    else if (desktopQuery.addListener) desktopQuery.addListener(onBreakpoint);
  }

  /* ------------------------------------------------------------------------
     2. Sticky header shrink + back-to-top button
     ------------------------------------------------------------------------ */
  function initScrollUI() {
    var header = $('.site-header');
    var backToTop = $('.back-to-top');
    var ticking = false;

    function update() {
      var y = window.scrollY || window.pageYOffset;
      if (header) header.classList.toggle('is-scrolled', y > 24);
      if (backToTop) backToTop.classList.toggle('is-visible', y > 600);
      ticking = false;
    }

    window.addEventListener('scroll', function () {
      if (!ticking) {
        window.requestAnimationFrame(update);
        ticking = true;
      }
    }, { passive: true });
    update();

    if (backToTop) {
      backToTop.addEventListener('click', function () {
        window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
        // Move focus to the top of the document for keyboard users.
        var skipTarget = $('.logo');
        if (skipTarget) skipTarget.focus({ preventScroll: true });
      });
    }
  }

  /* ------------------------------------------------------------------------
     3. Active nav link (fallback - pages also ship aria-current statically)
     ------------------------------------------------------------------------ */
  function initActiveLink() {
    var links = $$('.nav-link');
    if (!links.length || $('.nav-link[aria-current="page"]')) return;
    var file = window.location.pathname.split('/').pop() || 'index.html';
    links.forEach(function (link) {
      if (link.getAttribute('href') === file) link.setAttribute('aria-current', 'page');
    });
  }

  /* ------------------------------------------------------------------------
     4. Scroll reveal animations
     ------------------------------------------------------------------------ */
  function initReveal() {
    var items = $$('.reveal');
    if (!items.length) return;

    var showAll = function () { items.forEach(function (el) { el.classList.add('is-visible'); }); };

    if (prefersReducedMotion() || !('IntersectionObserver' in window)) {
      showAll();
      return;
    }

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    items.forEach(function (el) { observer.observe(el); });

    // Safety net: if something goes wrong, never leave content hidden on print.
    window.addEventListener('beforeprint', showAll);
  }

  /* ------------------------------------------------------------------------
     5. Animated stat counters
     ------------------------------------------------------------------------ */
  function initCounters() {
    var counters = $$('[data-count]');
    if (!counters.length) return;

    var format = function (el, value) {
      el.textContent = (el.dataset.prefix || '') + Math.round(value).toLocaleString('en-US') + (el.dataset.suffix || '');
    };

    // HTML already contains the final value, so no-JS / reduced-motion users see it.
    if (prefersReducedMotion() || !('IntersectionObserver' in window)) return;

    var animate = function (el) {
      var target = parseFloat(el.dataset.count);
      var duration = 1600;
      var start = null;
      var step = function (now) {
        if (start === null) start = now;
        var progress = Math.min((now - start) / duration, 1);
        var eased = 1 - Math.pow(1 - progress, 3); // easeOutCubic
        format(el, target * eased);
        if (progress < 1) window.requestAnimationFrame(step);
      };
      window.requestAnimationFrame(step);
    };

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          animate(entry.target);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });

    counters.forEach(function (el) {
      format(el, 0);
      observer.observe(el);
    });
  }

  /* ------------------------------------------------------------------------
     6. Hero "live" dashboard demo
     ------------------------------------------------------------------------ */
  function initLiveDashboard() {
    var card = $('[data-live-dashboard]');
    if (!card || prefersReducedMotion()) return;

    var tokenEl = $('[data-token-now]', card);
    var roomEl = $('[data-token-room]', card);
    var waitingEl = $('[data-waiting]', card);
    var patientsEl = $('[data-patients]', card);
    var queueEl = $('[data-queue]', card);
    if (!tokenEl || !queueEl) return;

    var names = ['Ahmed R.', 'Fatima K.', 'Bilal S.', 'Ayesha M.', 'Usman T.', 'Hira N.', 'Zain A.', 'Maryam J.', 'Saad H.', 'Noor F.'];
    var rooms = ['Room 1', 'Room 2', 'Room 3'];
    var token = parseInt(tokenEl.textContent.replace(/\D/g, ''), 10) || 32;
    var waiting = parseInt(waitingEl.textContent, 10) || 12;
    var patients = parseInt(patientsEl.textContent, 10) || 84;

    function renderQueue() {
      queueEl.innerHTML = '';
      for (var i = 1; i <= 3; i++) {
        var n = token + i;
        var li = document.createElement('li');
        li.innerHTML = '<span><span class="queue-token">T-' + n + '</span>' + names[n % names.length] +
          '</span><span class="queue-room">' + rooms[n % rooms.length] + '</span>';
        queueEl.appendChild(li);
      }
    }

    function tick() {
      if (document.hidden) return;
      token += 1;
      tokenEl.textContent = 'T-' + token;
      tokenEl.classList.remove('is-flash');
      void tokenEl.offsetWidth; // restart the CSS animation
      tokenEl.classList.add('is-flash');
      if (roomEl) roomEl.textContent = rooms[token % rooms.length] + ' · ' + names[token % names.length];

      waiting = Math.max(6, Math.min(15, waiting + (Math.random() < 0.55 ? -1 : 1)));
      if (Math.random() < 0.6) patients += 1;
      waitingEl.textContent = waiting;
      patientsEl.textContent = patients;
      renderQueue();
    }

    window.setInterval(tick, 3800);
  }

  /* ------------------------------------------------------------------------
     7. Pricing: monthly / yearly billing toggle
     ------------------------------------------------------------------------ */
  function initBillingToggle() {
    var toggle = $('.billing-toggle');
    if (!toggle) return;

    var options = $$('.billing-option', toggle);
    var amounts = $$('.price-amount[data-monthly]');
    var live = $('#billing-status');

    var formatPKR = function (n) { return Number(n).toLocaleString('en-US'); };

    function setBilling(period) {
      var yearly = period === 'yearly';
      toggle.classList.toggle('is-yearly', yearly);
      options.forEach(function (btn) {
        btn.setAttribute('aria-pressed', String(btn.dataset.billing === period));
      });

      amounts.forEach(function (el) {
        var monthly = Number(el.dataset.monthly);
        var perMonth = yearly ? Number(el.dataset.yearly) : monthly;
        var card = el.closest('.pricing-card');
        var note = card && $('.price-note', card);

        el.classList.add('is-updating');
        window.setTimeout(function () {
          el.textContent = formatPKR(perMonth);
          el.classList.remove('is-updating');
        }, prefersReducedMotion() ? 0 : 180);

        if (note) {
          note.textContent = yearly
            ? 'Billed ₨ ' + formatPKR(perMonth * 12) + ' yearly · save ₨ ' + formatPKR((monthly - perMonth) * 12)
            : 'Billed monthly · cancel anytime';
        }
      });

      if (live) {
        live.textContent = yearly
          ? 'Showing yearly billing. Prices are per month, billed annually, 20% lower.'
          : 'Showing monthly billing.';
      }
    }

    options.forEach(function (btn) {
      btn.addEventListener('click', function () { setBilling(btn.dataset.billing); });
    });
  }

  /* ------------------------------------------------------------------------
     8. Toast notifications
     ------------------------------------------------------------------------ */
  var toastEl = null;
  var toastTimer = null;

  function ensureToast() {
    if (toastEl) return toastEl;
    toastEl = document.createElement('div');
    toastEl.className = 'toast';
    toastEl.setAttribute('role', 'status');
    toastEl.setAttribute('aria-live', 'polite');
    document.body.appendChild(toastEl);
    return toastEl;
  }

  function showToast(title, message) {
    var el = ensureToast();
    el.innerHTML = '';
    var icon = document.createElement('i');
    icon.className = 'fas fa-circle-check toast-icon';
    icon.setAttribute('aria-hidden', 'true');
    var body = document.createElement('div');
    var strong = document.createElement('strong');
    strong.textContent = title;
    var span = document.createElement('span');
    span.textContent = message;
    body.appendChild(strong);
    body.appendChild(span);
    el.appendChild(icon);
    el.appendChild(body);

    el.classList.add('is-visible');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () { el.classList.remove('is-visible'); }, 5500);
  }

  /* ------------------------------------------------------------------------
     9. Contact form validation (client-side only - no backend)
     ------------------------------------------------------------------------ */
  function initContactForm() {
    var form = $('#contact-form');
    if (!form) return;

    var success = $('#form-success');
    var submitBtn = $('button[type="submit"]', form);
    var messageField = form.elements.message;
    var counter = $('#message-count');
    var MAX_MESSAGE = 1000;

    var rules = {
      name: function (v) {
        if (!v) return 'Please enter your full name.';
        if (v.length < 3) return 'Name should be at least 3 characters.';
        if (/\d/.test(v)) return 'Name should not contain numbers.';
        return '';
      },
      clinic: function (v) {
        if (v.length > 80) return 'Clinic name is too long (80 characters max).';
        return '';
      },
      email: function (v) {
        if (!v) return 'Please enter your email address.';
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) return 'Enter a valid email, e.g. doctor@clinic.com.';
        return '';
      },
      phone: function (v) {
        if (!v) return 'Please enter a phone number so we can schedule your demo.';
        var digits = v.replace(/[\s\-()]/g, '');
        if (!/^(\+92|0092|0)\d{9,10}$/.test(digits)) return 'Enter a valid Pakistani number, e.g. 0300 1234567 or +92 300 1234567.';
        return '';
      },
      size: function (v) {
        return v ? '' : 'Please select your clinic size.';
      },
      message: function (v) {
        if (!v) return 'Please tell us a little about your clinic.';
        if (v.length < 20) return 'Message should be at least 20 characters (' + v.length + '/20).';
        if (v.length > MAX_MESSAGE) return 'Message is too long (' + MAX_MESSAGE + ' characters max).';
        return '';
      }
    };

    function validateField(field) {
      var rule = rules[field.name];
      if (!rule) return true;
      var error = rule(field.value.trim());
      var group = field.closest('.form-group');
      var errorEl = document.getElementById(field.name + '-error');

      field.setAttribute('aria-invalid', error ? 'true' : 'false');
      if (group) {
        group.classList.toggle('has-error', !!error);
        group.classList.toggle('is-valid', !error && field.value.trim() !== '');
      }
      if (errorEl) errorEl.textContent = error;
      return !error;
    }

    Object.keys(rules).forEach(function (name) {
      var field = form.elements[name];
      if (!field) return;
      field.addEventListener('blur', function () {
        field.dataset.touched = 'true';
        validateField(field);
      });
      var liveEvent = field.tagName === 'SELECT' ? 'change' : 'input';
      field.addEventListener(liveEvent, function () {
        if (field.dataset.touched === 'true') validateField(field);
      });
    });

    if (messageField && counter) {
      var updateCount = function () {
        counter.textContent = messageField.value.length + ' / ' + MAX_MESSAGE;
      };
      messageField.addEventListener('input', updateCount);
      updateCount();
    }

    form.addEventListener('submit', function (event) {
      event.preventDefault();

      var firstInvalid = null;
      Object.keys(rules).forEach(function (name) {
        var field = form.elements[name];
        if (!field) return;
        field.dataset.touched = 'true';
        if (!validateField(field) && !firstInvalid) firstInvalid = field;
      });

      if (firstInvalid) {
        firstInvalid.focus();
        return;
      }

      // Simulate a network request - this is a static demo with no backend.
      var firstName = form.elements.name.value.trim().replace(/^(dr\.?|mr\.?|ms\.?|mrs\.?)\s+/i, '').split(/\s+/)[0];
      submitBtn.disabled = true;
      submitBtn.classList.add('is-loading');
      submitBtn.querySelector('.btn-label').textContent = 'Sending…';

      window.setTimeout(function () {
        submitBtn.disabled = false;
        submitBtn.classList.remove('is-loading');
        submitBtn.querySelector('.btn-label').textContent = 'Submit Request';

        form.reset();
        $$('.form-group', form).forEach(function (g) { g.classList.remove('is-valid', 'has-error'); });
        $$('[data-touched]', form).forEach(function (f) { delete f.dataset.touched; f.removeAttribute('aria-invalid'); });
        if (counter) counter.textContent = '0 / ' + MAX_MESSAGE;

        form.hidden = true;
        if (success) {
          var nameSlot = $('[data-success-name]', success);
          if (nameSlot) nameSlot.textContent = firstName;
          success.hidden = false;
          success.focus();
        }
        showToast('Request received', 'Thanks, ' + firstName + '! Our team will contact you within one business day.');
      }, 1200);
    });

    var again = $('[data-form-reset]');
    if (again) {
      again.addEventListener('click', function () {
        success.hidden = true;
        form.hidden = false;
        form.elements.name.focus();
      });
    }
  }

  /* ------------------------------------------------------------------------
     10. Footer year
     ------------------------------------------------------------------------ */
  function initYear() {
    $$('[data-year]').forEach(function (el) { el.textContent = new Date().getFullYear(); });
  }

  /* ------------------------------------------------------------------------ */
  function init() {
    initNavigation();
    initScrollUI();
    initActiveLink();
    initReveal();
    initCounters();
    initLiveDashboard();
    initBillingToggle();
    initContactForm();
    initYear();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
