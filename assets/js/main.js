/**
 * ==========================================================================
 * BREAKPOINT SNOOKER & POOL CLUB — MAIN FRONT-END ENGINE (main.js)
 * Modular ES6+ controller for:
 * 1. Central Brand Name & Pricing Configuration
 * 2. Dark/Light Theme Persistence & System Preference Detection
 * 3. RTL (Arabic/Hebrew) Layout Mirroring & Persistence
 * 4. Sticky Header, Dropdowns, Mobile Drawer & Active Navigation
 * 5. 3D Card Tilt & Brass Glare Engine (disabled on touch / reduced motion)
 * 6. Live Table Availability Ticker & Occupancy Gauge Simulator
 * 7. Hero Model B 3D Ball Rack Mouse Parallax & Custom Chalk Cursor
 * 8. Animated Counters, Countdown Timers & Testimonials Slider
 * 9. Multi-Step Public Booking Wizard (7 Steps + Interactive Floor Plan)
 * 10. Service Cost Estimator, Pricing Billing Toggle, Gallery Lightbox & Filters
 * 11. Accessible Accordions & Universal Client-Side Form Validation
 * ==========================================================================
 */
(function () {
  'use strict';

  /* ------------------------------------------------------------------------
     1. CENTRAL BRAND CONFIGURATION (Easy single-point customisation)
     <!-- TODO: customise brand name and default rates here -->
     ------------------------------------------------------------------------ */
  const BRAND_CONFIG = {
    brandShort: 'BAIZE',
    brandFull: 'BAIZE Cue Club',
    currency: '₹',
    totalTables: 12,
    rates: {
      snooker12: { name: '12ft Star Heated-Slate Snooker', rate: 650 },
      snooker10: { name: '10ft Heritage Club Snooker', rate: 520 },
      american9: { name: '9ft Diamond Pro-Am American Pool', rate: 480 },
      english7: { name: '7ft Supreme Winner English Pool', rate: 400 },
      vipSalon: { name: 'The Sovereign VIP Private Salon', rate: 1450 }
    }
  };
  window.BREAKPOINT_CONFIG = BRAND_CONFIG;

  /* ------------------------------------------------------------------------
     2. THEME MANAGER (Dark Hero Default + Light "Ivory & Baize" Mode)
     ------------------------------------------------------------------------ */
  /**
   * Initialises theme from localStorage or system prefers-color-scheme
   * and binds all [data-theme-toggle] buttons.
   */
  function initThemeManager() {
    const root = document.documentElement;
    const savedTheme = localStorage.getItem('bp_theme');
    const systemLight = window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches;
    const initialTheme = savedTheme || (systemLight ? 'light' : 'dark');

    applyTheme(initialTheme);

    document.querySelectorAll('[data-theme-toggle]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const current = root.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
        const next = current === 'dark' ? 'light' : 'dark';
        applyTheme(next);
        localStorage.setItem('bp_theme', next);
      });
    });
  }

  /**
   * Applies data-theme attribute and updates toggle button ARIA state.
   */
  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    document.querySelectorAll('[data-theme-toggle]').forEach((btn) => {
      btn.setAttribute('aria-label', theme === 'dark' ? 'Switch to Ivory & Baize Light Mode' : 'Switch to Cue Room Dark Mode');
      btn.setAttribute('title', theme === 'dark' ? 'Light Mode' : 'Dark Mode');
      const labelSpan = btn.querySelector('[data-theme-label]');
      if (labelSpan) {
        labelSpan.textContent = theme === 'dark' ? 'LIGHT' : 'DARK';
      }
    });
  }

  /* ------------------------------------------------------------------------
     3. RTL MANAGER (Arabic / Hebrew Bidirectional Support)
     ------------------------------------------------------------------------ */
  /**
   * Initialises document direction (ltr/rtl) and binds [data-rtl-toggle].
   */
  function initRTLManager() {
    const root = document.documentElement;
    const savedDir = localStorage.getItem('bp_dir') || root.getAttribute('dir') || 'ltr';
    applyDirection(savedDir);

    document.querySelectorAll('[data-rtl-toggle]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const current = root.getAttribute('dir') === 'rtl' ? 'rtl' : 'ltr';
        const next = current === 'ltr' ? 'rtl' : 'ltr';
        applyDirection(next);
        localStorage.setItem('bp_dir', next);
      });
    });
  }

  /**
   * Updates dir attribute and toggle badge text.
   */
  function applyDirection(dir) {
    document.documentElement.setAttribute('dir', dir);
    document.querySelectorAll('[data-rtl-toggle]').forEach((btn) => {
      btn.textContent = dir === 'rtl' ? 'LTR' : 'RTL';
      btn.setAttribute('aria-pressed', dir === 'rtl' ? 'true' : 'false');
    });
  }

  /* ------------------------------------------------------------------------
     4. STICKY HEADER, MOBILE DRAWER & DROPDOWN NAVIGATION
     ------------------------------------------------------------------------ */
  /**
   * Controls sticky scroll state, mobile off-canvas drawer, and keyboard Escape.
   */
  function initNavigation() {
    const header = document.querySelector('.site-header');
    const drawer = document.getElementById('mobile-drawer');
    const backdrop = document.getElementById('drawer-backdrop');
    const openBtns = document.querySelectorAll('[data-drawer-open]');
    const closeBtns = document.querySelectorAll('[data-drawer-close]');
    const backToTop = document.getElementById('back-to-top');

    function handleScroll() {
      const y = window.scrollY || window.pageYOffset;
      if (header) {
        header.classList.toggle('is-scrolled', y > 24);
      }
      if (backToTop) {
        backToTop.classList.toggle('is-visible', y > 420);
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    if (backToTop) {
      backToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }

    function toggleDrawer(open) {
      if (!drawer) return;
      drawer.classList.toggle('is-open', open);
      if (backdrop) backdrop.classList.toggle('is-open', open);
      openBtns.forEach((b) => b.setAttribute('aria-expanded', open ? 'true' : 'false'));
      document.body.style.overflow = open ? 'hidden' : '';
    }

    openBtns.forEach((btn) => btn.addEventListener('click', () => toggleDrawer(true)));
    closeBtns.forEach((btn) => btn.addEventListener('click', () => toggleDrawer(false)));
    if (backdrop) backdrop.addEventListener('click', () => toggleDrawer(false));

    document.querySelectorAll('[data-mobile-dropdown]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const group = btn.closest('.mobile-nav-group');
        if (!group) return;
        const isOpen = group.classList.toggle('is-open');
        btn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      });
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        toggleDrawer(false);
        closeAllModals();
      }
    });
  }

  /* ------------------------------------------------------------------------
     5. 3D CARD TILT & BRASS GLARE ENGINE
     ------------------------------------------------------------------------ */
  /**
   * Attaches pointer-driven 3D perspective tilt and moving brass glare to all
   * .club-card elements. Automatically disabled on touch or reduced-motion.
   */
  function initCardTilt() {
    const isCoarse = window.matchMedia && window.matchMedia('(pointer: coarse)').matches;
    const isReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (isCoarse || isReduced) return;

    const cards = document.querySelectorAll('.club-card');
    cards.forEach((card) => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const cx = rect.width / 2;
        const cy = rect.height / 2;
        const rotateX = ((y - cy) / cy) * -5.5;
        const rotateY = ((x - cx) / cx) * 5.5;

        card.style.transform = `perspective(960px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-3px)`;
        card.style.setProperty('--glare-x', `${((x / rect.width) * 100).toFixed(1)}%`);
        card.style.setProperty('--glare-y', `${((y / rect.height) * 100).toFixed(1)}%`);
      });

      card.addEventListener('mouseleave', () => {
        card.style.transform = '';
      });
    });
  }

  /* ------------------------------------------------------------------------
     6. LIVE TABLE AVAILABILITY & OCCUPANCY SIMULATOR
     ------------------------------------------------------------------------ */
  /**
   * Periodically updates live table availability badges and occupancy gauges.
   */
  function initLiveAvailability() {
    const chips = document.querySelectorAll('[data-live-tables]');
    const gaugeValue = document.getElementById('live-occupancy-value');
    const gaugeBar = document.getElementById('live-occupancy-bar');
    if (!chips.length && !gaugeValue) return;

    const states = [
      { free: 7, total: 12, pct: 42, status: 'Moderate Evening Play — 7 of 12 Tables Free Now' },
      { free: 5, total: 12, pct: 58, status: 'Prime Cue Hours — 5 of 12 Tables Free Now' },
      { free: 6, total: 12, pct: 50, status: 'Heated-Slate Ready — 6 of 12 Tables Free Now' }
    ];
    let idx = 0;

    function updateTelemetry() {
      const current = states[idx % states.length];
      chips.forEach((chip) => {
        chip.textContent = `${current.free} of ${current.total} Tables Free Now`;
      });
      if (gaugeValue) gaugeValue.textContent = `${current.pct}% Floor Occupancy (${current.free} Tables Open)`;
      if (gaugeBar) gaugeBar.style.width = `${current.pct}%`;
      idx += 1;
    }

    setInterval(updateTelemetry, 9000);
  }

  /* ------------------------------------------------------------------------
     7. HERO MODEL B 3D BALL RACK INTERACTION
     ------------------------------------------------------------------------ */
  /**
   * Rotates the CSS-3D snooker ball triangle rack on Home 2 in response to pointer movement.
   */
  function initInteractiveExtras() {
    const rack = document.getElementById('interactive-3d-rack');
    const heroB = document.querySelector('.hero-model-b');
    if (rack && heroB) {
      heroB.addEventListener('mousemove', (e) => {
        const rect = heroB.getBoundingClientRect();
        const nx = (e.clientX - rect.left) / rect.width - 0.5;
        const ny = (e.clientY - rect.top) / rect.height - 0.5;
        rack.style.transform = `rotateY(${(nx * 24).toFixed(1)}deg) rotateX(${(-ny * 20).toFixed(1)}deg)`;
      });
    }
  }

  /* ------------------------------------------------------------------------
     8. ANIMATED COUNTERS, COUNTDOWN TIMERS & TESTIMONIALS SLIDER
     ------------------------------------------------------------------------ */
  /**
   * Animates [data-counter] numeric targets when scrolled into view.
   */
  function initCounters() {
    const counters = document.querySelectorAll('[data-counter]');
    if (!counters.length) return;

    const runCounter = (el) => {
      if (el.dataset.counted === 'true') return;
      el.dataset.counted = 'true';
      const target = parseInt(el.getAttribute('data-counter'), 10) || 0;
      const suffix = el.getAttribute('data-suffix') || '';
      const duration = 1400;
      const start = performance.now();

      function tick(now) {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = Math.floor(eased * target);
        el.textContent = current.toLocaleString('en-IN') + suffix;
        if (progress < 1) {
          requestAnimationFrame(tick);
        } else {
          el.textContent = target.toLocaleString('en-IN') + suffix;
        }
      }
      requestAnimationFrame(tick);
    };

    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) runCounter(entry.target);
        });
      }, { threshold: 0.25 });
      counters.forEach((c) => io.observe(c));
    } else {
      counters.forEach(runCounter);
    }
  }

  /**
   * Updates all [data-countdown] widgets every second.
   */
  function initCountdowns() {
    const widgets = document.querySelectorAll('[data-countdown]');
    if (!widgets.length) return;

    function updateAll() {
      const now = Date.now();
      widgets.forEach((w) => {
        const targetStr = w.getAttribute('data-countdown');
        const targetTime = Date.parse(targetStr);
        if (isNaN(targetTime)) return;
        const diff = Math.max(0, targetTime - now);
        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
        const mins = Math.floor((diff / (1000 * 60)) % 60);
        const secs = Math.floor((diff / 1000) % 60);

        const dEl = w.querySelector('[data-cd-days]');
        const hEl = w.querySelector('[data-cd-hours]');
        const mEl = w.querySelector('[data-cd-mins]');
        const sEl = w.querySelector('[data-cd-secs]');
        if (dEl) dEl.textContent = String(days).padStart(2, '0');
        if (hEl) hEl.textContent = String(hours).padStart(2, '0');
        if (mEl) mEl.textContent = String(mins).padStart(2, '0');
        if (sEl) sEl.textContent = String(secs).padStart(2, '0');
      });
    }

    updateAll();
    setInterval(updateAll, 1000);
  }

  /**
   * Controls the Home 1 Patron Testimonials Slider.
   */
  function initTestimonialSlider() {
    const slides = document.querySelectorAll('[data-testimonial-slide]');
    const prevBtn = document.querySelector('[data-testimonial-prev]');
    const nextBtn = document.querySelector('[data-testimonial-next]');
    if (!slides.length) return;

    let current = 0;
    function showSlide(index) {
      current = (index + slides.length) % slides.length;
      slides.forEach((s, idx) => {
        s.style.display = idx === current ? 'flex' : 'none';
      });
    }

    showSlide(0);
    if (prevBtn) prevBtn.addEventListener('click', () => showSlide(current - 1));
    if (nextBtn) nextBtn.addEventListener('click', () => showSlide(current + 1));
  }

  /* ------------------------------------------------------------------------
     9. MULTI-STEP PUBLIC BOOKING WIZARD (7 STEPS + FLOOR PLAN)
     ------------------------------------------------------------------------ */
  /**
   * Drives the 7-step booking wizard on book-now.html and populates
   * booking-confirmation.html from localStorage.
   */
  function initPublicBookingWizard() {
    const wizard = document.getElementById('public-booking-wizard');
    if (wizard) {
      let currentStep = 1;
      const totalSteps = 7;
      const state = {
        gameType: '12ft Star Heated-Slate Snooker',
        hourlyRate: 650,
        date: '2026-11-22',
        timeSlot: '19:00 - 21:00',
        durationHours: 2,
        tableId: 'Table #03 — Championship Show Table',
        players: '2 Players',
        addonCoaching: false,
        addonProCue: true,
        addonBeverage: false,
        guestName: '',
        guestPhone: '',
        guestEmail: ''
      };

      const panes = wizard.querySelectorAll('[data-wizard-pane]');
      const pills = wizard.querySelectorAll('[data-wizard-pill]');

      function renderSummary() {
        let addonTotal = 0;
        if (state.addonCoaching) addonTotal += 600;
        if (state.addonProCue) addonTotal += 150;
        if (state.addonBeverage) addonTotal += 350;
        const baseCost = state.hourlyRate * state.durationHours;
        const grandTotal = baseCost + addonTotal;

        const setTxt = (id, val) => {
          const el = document.getElementById(id);
          if (el) el.textContent = val;
        };

        setTxt('sum-game', state.gameType);
        setTxt('sum-date', state.date);
        setTxt('sum-time', `${state.timeSlot} (${state.durationHours} hrs)`);
        setTxt('sum-table', state.tableId);
        setTxt('sum-players', state.players);
        setTxt('sum-total', `₹${grandTotal.toLocaleString('en-IN')}`);
        setTxt('confirm-step-total', `₹${grandTotal.toLocaleString('en-IN')}`);

        localStorage.setItem('bp_last_booking', JSON.stringify({
          ...state,
          grandTotal,
          refCode: 'BP-2026-8841'
        }));
      }

      function goToStep(step) {
        currentStep = Math.max(1, Math.min(totalSteps, step));
        panes.forEach((pane) => {
          const s = parseInt(pane.getAttribute('data-wizard-pane'), 10);
          pane.classList.toggle('is-active', s === currentStep);
        });
        pills.forEach((pill) => {
          const s = parseInt(pill.getAttribute('data-wizard-pill'), 10);
          pill.classList.toggle('is-active', s === currentStep);
          pill.classList.toggle('is-complete', s < currentStep);
        });
        renderSummary();
      }

      // Step 1: Game type selection
      wizard.querySelectorAll('[data-select-game]').forEach((btn) => {
        btn.addEventListener('click', () => {
          state.gameType = btn.getAttribute('data-select-game');
          state.hourlyRate = parseInt(btn.getAttribute('data-rate'), 10) || 650;
          wizard.querySelectorAll('[data-select-game]').forEach((b) => b.classList.remove('btn-primary'));
          btn.classList.add('btn-primary');
          renderSummary();
        });
      });

      // Step 2: Date & duration inputs
      const dateInput = document.getElementById('booking-date-input');
      const durInput = document.getElementById('booking-duration-select');
      if (dateInput) {
        dateInput.addEventListener('change', () => {
          if (dateInput.value) state.date = dateInput.value;
          renderSummary();
        });
      }
      if (durInput) {
        durInput.addEventListener('change', () => {
          state.durationHours = parseInt(durInput.value, 10) || 2;
          renderSummary();
        });
      }

      // Step 3: Time slot buttons
      wizard.querySelectorAll('[data-select-slot]').forEach((btn) => {
        btn.addEventListener('click', () => {
          state.timeSlot = btn.getAttribute('data-select-slot');
          wizard.querySelectorAll('[data-select-slot]').forEach((b) => b.classList.remove('btn-primary'));
          btn.classList.add('btn-primary');
          renderSummary();
        });
      });

      // Step 4: Floor plan interactive tables
      wizard.querySelectorAll('.table-slot-btn[data-status="available"]').forEach((btn) => {
        btn.addEventListener('click', () => {
          wizard.querySelectorAll('.table-slot-btn').forEach((b) => b.classList.remove('is-selected'));
          btn.classList.add('is-selected');
          state.tableId = btn.getAttribute('data-table-name') || 'Table #03';
          renderSummary();
        });
      });

      // Step 5: Players & Add-ons
      const playersSelect = document.getElementById('booking-players-select');
      if (playersSelect) {
        playersSelect.addEventListener('change', () => {
          state.players = playersSelect.value;
          renderSummary();
        });
      }
      ['addon-coaching', 'addon-procue', 'addon-beverage'].forEach((id) => {
        const cb = document.getElementById(id);
        if (cb) {
          cb.addEventListener('change', () => {
            state.addonCoaching = Boolean(document.getElementById('addon-coaching')?.checked);
            state.addonProCue = Boolean(document.getElementById('addon-procue')?.checked);
            state.addonBeverage = Boolean(document.getElementById('addon-beverage')?.checked);
            renderSummary();
          });
        }
      });

      // Step Navigation Buttons
      wizard.querySelectorAll('[data-wizard-next]').forEach((btn) => {
        btn.addEventListener('click', () => {
          if (currentStep === 6) {
            const nameEl = document.getElementById('guest-name');
            const emailEl = document.getElementById('guest-email');
            const phoneEl = document.getElementById('guest-phone');
            if (nameEl && !nameEl.value.trim()) {
              nameEl.classList.add('is-invalid');
              nameEl.focus();
              return;
            }
            if (emailEl && !emailEl.value.includes('@')) {
              emailEl.classList.add('is-invalid');
              emailEl.focus();
              return;
            }
            state.guestName = nameEl ? nameEl.value.trim() : 'Arjun Malhotra';
            state.guestEmail = emailEl ? emailEl.value.trim() : 'arjun@breakpointclub.in';
            state.guestPhone = phoneEl ? phoneEl.value.trim() : '+91 98201 44910';
          }
          goToStep(currentStep + 1);
        });
      });

      wizard.querySelectorAll('[data-wizard-prev]').forEach((btn) => {
        btn.addEventListener('click', () => goToStep(currentStep - 1));
      });

      renderSummary();
    }

    // Hydrate Booking Confirmation Page if present
    const confirmBox = document.getElementById('booking-confirmation-summary');
    if (confirmBox) {
      try {
        const saved = JSON.parse(localStorage.getItem('bp_last_booking') || '{}');
        if (saved.gameType) {
          const map = {
            'conf-ref': saved.refCode || 'BP-2026-8841',
            'conf-game': saved.gameType,
            'conf-table': saved.tableId,
            'conf-datetime': `${saved.date} | ${saved.timeSlot}`,
            'conf-guest': saved.guestName || 'Arjun Malhotra',
            'conf-total': `₹${(saved.grandTotal || 1450).toLocaleString('en-IN')}`
          };
          Object.keys(map).forEach((id) => {
            const el = document.getElementById(id);
            if (el) el.textContent = map[id];
          });
        }
      } catch (_) {
        // Fallback defaults already rendered in HTML
      }
    }
  }

  /* ------------------------------------------------------------------------
     10. SERVICE CALCULATOR, PRICING TOGGLE, FILTERS & LIGHTBOX
     ------------------------------------------------------------------------ */
  /**
   * Interactive Service Rate Calculator on services.html
   * Formula: hours × table hourly rate + optional coaching/pro-cue per player.
   */
  function initServiceCalculator() {
    const calcForm = document.getElementById('service-rate-calculator');
    if (!calcForm) return;

    const tableSel = document.getElementById('calc-table-type');
    const hoursSel = document.getElementById('calc-hours');
    const playersSel = document.getElementById('calc-players');
    const cueCheck = document.getElementById('calc-pro-cues');
    const output = document.getElementById('calc-estimate-output');

    function compute() {
      const rate = parseInt(tableSel?.value || '650', 10);
      const hours = parseInt(hoursSel?.value || '2', 10);
      const players = parseInt(playersSel?.value || '2', 10);
      const cueAddon = cueCheck?.checked ? players * 100 : 0;
      const total = rate * hours + cueAddon;
      if (output) {
        output.textContent = `₹${total.toLocaleString('en-IN')}`;
      }
    }

    [tableSel, hoursSel, playersSel, cueCheck].forEach((el) => {
      if (el) el.addEventListener('change', compute);
    });
    compute();
  }

  /**
   * Monthly / Yearly Membership Billing Toggle on pricing.html
   */
  function initPricingToggle() {
    const toggleBtns = document.querySelectorAll('[data-billing-period]');
    if (!toggleBtns.length) return;

    toggleBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const period = btn.getAttribute('data-billing-period');
        toggleBtns.forEach((b) => {
          const active = b === btn;
          b.classList.toggle('btn-primary', active);
          b.classList.toggle('btn-ghost', !active);
          b.setAttribute('aria-pressed', active ? 'true' : 'false');
        });

        document.querySelectorAll('[data-price-monthly]').forEach((priceEl) => {
          const m = priceEl.getAttribute('data-price-monthly');
          const y = priceEl.getAttribute('data-price-yearly');
          priceEl.textContent = period === 'yearly' ? y : m;
        });

        document.querySelectorAll('[data-period-label]').forEach((lbl) => {
          lbl.textContent = period === 'yearly' ? '/ year (Save 20%)' : '/ month';
        });
      });
    });
  }

  /**
   * Generic category filter for Tournaments, Gallery Masonry, and Blog Grid.
   */
  function initCategoryFilters() {
    document.querySelectorAll('[data-filter-group]').forEach((group) => {
      const targetSelector = group.getAttribute('data-filter-group');
      const items = document.querySelectorAll(targetSelector);
      const buttons = group.querySelectorAll('[data-filter]');

      buttons.forEach((btn) => {
        btn.addEventListener('click', () => {
          const cat = btn.getAttribute('data-filter');
          buttons.forEach((b) => {
            b.classList.toggle('btn-primary', b === btn);
            b.classList.toggle('btn-ghost', b !== btn);
          });
          items.forEach((item) => {
            const itemCat = item.getAttribute('data-category') || '';
            const show = cat === 'all' || itemCat.split(' ').includes(cat);
            item.style.display = show ? '' : 'none';
          });
        });
      });
    });

    // Blog live search input
    const blogSearch = document.getElementById('blog-search-input');
    if (blogSearch) {
      blogSearch.addEventListener('input', () => {
        const q = blogSearch.value.trim().toLowerCase();
        document.querySelectorAll('.blog-post-card').forEach((card) => {
          const txt = card.textContent.toLowerCase();
          card.style.display = txt.includes(q) ? '' : 'none';
        });
      });
    }
  }

  /**
   * Keyboard-accessible Lightbox for Gallery Masonry items.
   */
  function initGalleryLightbox() {
    const lightbox = document.getElementById('gallery-lightbox');
    if (!lightbox) return;

    const lbImg = document.getElementById('lightbox-image');
    const lbTitle = document.getElementById('lightbox-title');
    const lbCat = document.getElementById('lightbox-category');
    const triggers = Array.from(document.querySelectorAll('[data-lightbox-src]'));
    let currentIndex = 0;

    function openAt(index) {
      if (!triggers.length) return;
      currentIndex = (index + triggers.length) % triggers.length;
      const trig = triggers[currentIndex];
      if (lbImg) {
        lbImg.src = trig.getAttribute('data-lightbox-src');
        lbImg.alt = trig.getAttribute('data-lightbox-title') || 'BREAKPOINT Club Gallery Photograph';
      }
      if (lbTitle) lbTitle.textContent = trig.getAttribute('data-lightbox-title') || '';
      if (lbCat) lbCat.textContent = trig.getAttribute('data-lightbox-cat') || '';
      lightbox.classList.add('is-open');
      lightbox.setAttribute('aria-hidden', 'false');
    }

    triggers.forEach((trig, idx) => {
      trig.addEventListener('click', () => openAt(idx));
    });

    const prev = document.getElementById('lightbox-prev');
    const next = document.getElementById('lightbox-next');
    if (prev) prev.addEventListener('click', () => openAt(currentIndex - 1));
    if (next) next.addEventListener('click', () => openAt(currentIndex + 1));

    lightbox.querySelectorAll('[data-modal-close]').forEach((btn) => {
      btn.addEventListener('click', () => closeAllModals());
    });

    document.addEventListener('keydown', (e) => {
      if (!lightbox.classList.contains('is-open')) return;
      if (e.key === 'ArrowLeft') openAt(currentIndex - 1);
      if (e.key === 'ArrowRight') openAt(currentIndex + 1);
    });
  }

  function closeAllModals() {
    document.querySelectorAll('.club-modal.is-open').forEach((m) => {
      m.classList.remove('is-open');
      m.setAttribute('aria-hidden', 'true');
    });
  }

  /* ------------------------------------------------------------------------
     11. ACCORDIONS & UNIVERSAL CLIENT-SIDE FORM VALIDATION
     ------------------------------------------------------------------------ */
  /**
   * Accessible accordion toggle for FAQ and tournament format blocks.
   */
  function initAccordions() {
    document.querySelectorAll('.accordion-trigger').forEach((trigger) => {
      trigger.addEventListener('click', () => {
        const item = trigger.closest('.accordion-item');
        if (!item) return;
        const isOpen = item.classList.toggle('is-open');
        trigger.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      });
    });
  }

  /**
   * Client-side form validation with inline error messages, show/hide password,
   * and simulated auth redirect to dashboard.html.
   */
  function initForms() {
    // Password visibility toggles
    document.querySelectorAll('[data-toggle-password]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const targetId = btn.getAttribute('data-toggle-password');
        const input = document.getElementById(targetId);
        if (!input) return;
        const isPass = input.type === 'password';
        input.type = isPass ? 'text' : 'password';
        btn.setAttribute('aria-label', isPass ? 'Hide password' : 'Show password');
      });
    });

    document.querySelectorAll('form[data-validate-form]').forEach((form) => {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        let valid = true;

        form.querySelectorAll('[required]').forEach((field) => {
          const errEl = field.parentElement.querySelector('.form-error');
          const val = field.value.trim();
          let fieldValid = val.length > 0;

          if (fieldValid && field.type === 'email') {
            fieldValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);
          }

          field.classList.toggle('is-invalid', !fieldValid);
          if (errEl) {
            errEl.textContent = fieldValid ? '' : (field.getAttribute('data-error-msg') || 'Please enter a valid value.');
          }
          if (!fieldValid) valid = false;
        });

        if (!valid) return;

        const feedback = form.querySelector('.form-feedback');
        if (feedback) {
          feedback.classList.add('is-visible');
        }

        const redirectUrl = form.getAttribute('data-redirect');
        if (redirectUrl) {
          setTimeout(() => {
            window.location.href = redirectUrl;
          }, 650);
        } else {
          form.reset();
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     INITIALISE ON DOM READY
     ------------------------------------------------------------------------ */
  function initAll() {
    initThemeManager();
    initRTLManager();
    initNavigation();
    initCardTilt();
    initLiveAvailability();
    initInteractiveExtras();
    initCounters();
    initCountdowns();
    initTestimonialSlider();
    initPublicBookingWizard();
    initServiceCalculator();
    initPricingToggle();
    initCategoryFilters();
    initGalleryLightbox();
    initAccordions();
    initForms();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initAll);
  } else {
    initAll();
  }
})();
