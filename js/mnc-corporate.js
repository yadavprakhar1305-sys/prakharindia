// ======================================================================
//  Prakhar India — Sovereign MNC Real Estate & Infrastructure UI Engine
//  Handles: 4 MNC Editions, EN/Hinglish i18n, WAI-ARIA Service Tabs,
//  Cost Estimator (mirzapur-3d synced), Portfolio Filter, <dialog> 3D
//  Inspector Modal & Direct WhatsApp Advisory Dispatch
// ======================================================================
(function () {
  'use strict';

  const STORAGE_THEME = 'prakhar_mnc_tone';
  const STORAGE_LANG = 'prakhar_lang';
  const VALID_THEMES = ['demo3', 'sovereign', 'corporate', 'biophilic', 'obsidian', 'motion'];
  const THEME_META = {
    demo3: { label: 'Prakhar MNC Control Platform (Demo 3)', color: '#09182c' },
    sovereign: { label: 'Prakhar MNC Executive Navy & Gold', color: '#09182c' },
    corporate: { label: 'L&T / CBRE Institutional Navy', color: '#09182c' },
    biophilic: { label: 'Tata / Mahindra Cedar & Stone', color: '#0d261d' },
    obsidian: { label: 'Sobha / Sotheby’s Obsidian Atelier', color: '#08090d' },
    motion: { label: 'Apple Motion Architectural Studio', color: '#f5f5f7' }
  };

  const I18N_COPY = {
    en: {
      brandSub: 'Prakhar Infradevelopers Pvt. Ltd. · UP',
      navServices: 'Packages',
      navCalc: 'Cost Estimator',
      navPlots: 'RERA Plots',
      navHow: 'How It Works',
      navVideo: '3D Video',
      navVisit: 'Free Sign Up',
      heroBadge: 'UP-RERA Compliant · Varanasi · Mirzapur · Lucknow · Prayagraj',
      heroTitle: 'Fixed-Rate Home Build, Zero Escalation.',
      heroLead: 'Turnkey house construction from ₹1,450/sq.ft and RERA-verified freehold plots across Uttar Pradesh with 100% branded TATA/UltraTech materials, live client portal tracking, and a 10-year structural warranty.',
      g1Title: 'Fixed-Rate Contract',
      g2Title: 'Branded BOQ Specs',
      g3Title: '10-Yr Structural Warranty',
      ctaCalc: 'Estimate Project Cost',
      ctaPlots: 'Explore Mirzapur 3D Plots',
      sec1Title: 'Transparent Turnkey Packages & UP Divisions',
      sec1Sub: 'Fixed per-sq.ft pricing, verified RERA land titles, and dedicated civil engineering supervision across UP.',
      tab1: 'Turnkey Home Construction',
      tab2: 'UP-RERA Approved Plots',
      tab3: 'Ready Villas & Flats',
      tab4: 'Manpower & Labour Supply',
      calcTitle: 'Calculate Construction Budget in 5 Seconds',
      calcSub: 'Set your plot footprint, floors, and finishing tier for an instant engineering BOQ split.',
      calcCta: 'Sign Up & Save BOQ in Client Portal →',
      calcNote: 'Includes foundation, RCC frame, brickwork, TATA/JSW steel, ACC/UltraTech cement, plumbing, and finishing.',
      propTitle: 'Featured Freehold Plots, Villas & Commercial Assets',
      stepTitle: 'Home Building Made Simple — 4 Clear Steps',
      s1T: '1. 10-Sec Free Sign Up',
      s1D: 'Create your free account with your mobile number to unlock instant BOQ pricing, VDA map guidance, and site visit scheduling.',
      s2T: '2. Free Site Visit & 3D Map',
      s2D: 'Our civil engineer inspects your plot, tests soil conditions, and prepares Vaastu-compliant 3D elevation drawings.',
      s3T: '3. Fixed-Rate Stamp Agreement',
      s3D: 'Lock per-sq.ft pricing with TATA Tiscon steel & UltraTech cement mentioned upfront — zero hidden mid-project hikes.',
      s4T: '4. Live Portal Photos & Handover',
      s4D: 'Track daily slab & brickwork photos in your Client Portal before final key handover with our 10-year structural warranty.',
      faqTitle: 'Governance, Contracts & Buyer Assurance',
      mzpTitle: 'Mirzapur 3D Masterplan & Verified Plots',
      mzpSub: 'Drag to orbit our interactive Mirzapur land corridor model. Select any 3D enclave block to inspect road width, registry readiness, sq.ft rates, or calculate construction cost.',
      formHeading: 'Schedule a Private Advisory or Site Visit',
      formLead: 'Speak directly with Prakhar India engineering and plot advisory team in Lucknow, Varanasi, Prayagraj, Mirzapur, or Ayodhya.',
      mobCall: 'Call Now',
      mobWa: 'WhatsApp',
      mobCalc: 'Free Sign Up'
    },
    hinglish: {
      brandSub: 'Prakhar Infradevelopers Pvt. Ltd. · UP',
      navServices: 'Packages',
      navCalc: 'Kharcha Calculator',
      navPlots: 'RERA Plots',
      navHow: 'Kaise Kaam Hota Hai',
      navVideo: '3D Video',
      navVisit: 'Free Sign Up',
      heroBadge: 'UP-RERA Verified · Varanasi · Mirzapur · Lucknow · Prayagraj',
      heroTitle: 'Fixed-Rate Ghar Banwayein, Bina Tension Ke.',
      heroLead: '₹1,450/sq.ft se Fixed-Rate Turnkey Ghar Construction aur verified freehold plots UP ke 7+ shahron mein — 100% branded material, live Client Portal photo tracking aur 10-saal ki structural warranty ke saath.',
      g1Title: 'Fixed Rate Contract',
      g2Title: 'TATA & UltraTech BOQ',
      g3Title: '10-Saal Warranty',
      ctaCalc: '5 Sec Mein Kharcha Dekhein',
      ctaPlots: 'Mirzapur 3D Plots Dekhein',
      sec1Title: 'Aasaan Turnkey Packages Aur RERA Plots',
      sec1Sub: 'Har family budget ke hisab se seedha rate card — bina kisi hidden charge ya thekedar tension ke.',
      tab1: 'Turnkey Ghar Banwayein',
      tab2: 'RERA Approved Plots',
      tab3: 'Ready Villas & Flats',
      tab4: 'Manpower & Labour Thekedar',
      calcTitle: '5 Second Mein Apne Ghar Ka Exact Kharcha Dekhein',
      calcSub: 'Plot size, floors aur package chunein — turant engineering budget aur cement-steel hisab dekhein.',
      calcCta: 'Free Sign Up Karke BOQ PDF Portal Par Save Karein →',
      calcNote: 'Is estimate mein foundation, RCC structure, brickwork, TATA/JSW steel, ACC/UltraTech cement aur finishing shamil hai.',
      propTitle: 'UP Ke Verified Plots, Villas Aur Commercial Assets',
      stepTitle: 'Ghar Banwana Ab Aasaan Hai — 4 Simple Steps',
      s1T: '1. 10-Sec Free Sign Up',
      s1D: 'Mobile number se free account banayein aur turant apna BOQ budget & VDA/LDA plot checklist unlock karein.',
      s2T: '2. Free Site Visit & 3D Naksha',
      s2D: 'Civil engineer aapke plot par visit karke soil check aur Vaastu 3D elevation naksha taiyar karta hai.',
      s3T: '3. Fixed-Rate Agreement',
      s3D: 'Sariya, cement aur fittings ke brands stamp agreement par lock — kaam ke beech koi extra kharcha nahi.',
      s4T: '4. Daily Portal Photos & Chaabi',
      s4D: 'Roz ka construction update apne Client Portal par dekhein, phir 10-saal warranty ke saath chaabi paayein.',
      faqTitle: 'Sawaal Jawab — Contracts, Registry & Loan',
      mzpTitle: 'Mirzapur 3D Masterplan & Verified Plots',
      mzpSub: '3D model ko ghumayein aur kisi bhi zone par click karein — turant road width, Dakhil Kharij registry aur sq.ft rate check karein.',
      formHeading: 'Site Visit Ya Private Engineering Advice Book Karein',
      formLead: 'Lucknow, Varanasi, Prayagraj, Mirzapur aur Ayodhya team se seedha baat karein.',
      mobCall: 'कॉल करें',
      mobWa: 'व्हाट्सएप',
      mobCalc: 'Free Sign Up'
    }
  };

  function getSavedTheme() {
    try {
      const t = localStorage.getItem(STORAGE_THEME);
      return VALID_THEMES.includes(t) ? t : 'demo3';
    } catch (_) {
      return 'demo3';
    }
  }

  function getSavedLang() {
    try {
      const l = localStorage.getItem(STORAGE_LANG);
      return l === 'en' ? 'en' : 'hinglish';
    } catch (_) {
      return 'hinglish';
    }
  }

  function applyTheme(tone) {
    const clean = VALID_THEMES.includes(tone) ? tone : 'sovereign';
    document.documentElement.setAttribute('data-site-mnc', clean);
    try { localStorage.setItem(STORAGE_THEME, clean); } catch (_) { }

    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme && THEME_META[clean]) {
      metaTheme.setAttribute('content', THEME_META[clean].color);
    }

    document.querySelectorAll('[data-mnc-pick]').forEach(function (btn) {
      btn.setAttribute('aria-pressed', String(btn.getAttribute('data-mnc-pick') === clean));
    });

    const summaryEl = document.getElementById('mncSummaryText');
    if (summaryEl && THEME_META[clean]) {
      summaryEl.textContent = THEME_META[clean].label;
    }
  }

  function applyLanguage(lang) {
    const clean = lang === 'en' ? 'en' : 'hinglish';
    document.documentElement.setAttribute('data-lang', clean);
    try { localStorage.setItem(STORAGE_LANG, clean); } catch (_) { }

    const dict = I18N_COPY[clean] || I18N_COPY.hinglish;
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      const key = el.getAttribute('data-i18n');
      if (dict[key]) el.textContent = dict[key];
    });

    document.querySelectorAll('[data-lang-btn]').forEach(function (btn) {
      btn.setAttribute('aria-pressed', String(btn.getAttribute('data-lang-btn') === clean));
    });
  }

  // Apply before paint to prevent theme flash
  applyTheme(getSavedTheme());

  function formatINR(num) {
    return '₹' + Math.round(num).toLocaleString('en-IN');
  }

  function initServiceTabs(onSelectRate) {
    const tabs = Array.prototype.slice.call(document.querySelectorAll('[role="tab"][data-panel]'));
    const panels = Array.prototype.slice.call(document.querySelectorAll('[role="tabpanel"]'));
    if (!tabs.length || !panels.length) return;

    function activateTab(tab, focusTab) {
      const targetId = tab.getAttribute('data-panel');
      tabs.forEach(function (t) {
        const active = t === tab;
        t.setAttribute('aria-selected', String(active));
        t.setAttribute('tabindex', active ? '0' : '-1');
      });
      panels.forEach(function (p) {
        p.hidden = p.id !== targetId;
      });
      if (focusTab) tab.focus();
    }

    tabs.forEach(function (tab, index) {
      tab.addEventListener('click', function () {
        activateTab(tab, false);
      });
      tab.addEventListener('keydown', function (e) {
        let next = index;
        if (e.key === 'ArrowRight') next = (index + 1) % tabs.length;
        else if (e.key === 'ArrowLeft') next = (index - 1 + tabs.length) % tabs.length;
        else if (e.key === 'Home') next = 0;
        else if (e.key === 'End') next = tabs.length - 1;
        else return;
        e.preventDefault();
        activateTab(tabs[next], true);
      });
    });

    document.querySelectorAll('[data-rate-pick]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const pickedRate = Number(btn.getAttribute('data-rate-pick'));
        if (pickedRate && typeof onSelectRate === 'function') {
          onSelectRate(pickedRate);
        }
        const estEl = document.getElementById('estimator');
        if (estEl) estEl.scrollIntoView({ behavior: 'smooth' });
      });
    });
  }

  function initEstimator() {
    const areaInput = document.getElementById('estArea');
    const floorsSelect = document.getElementById('estFloors');
    const tierBtns = Array.prototype.slice.call(document.querySelectorAll('[data-calc-rate]'));
    if (!areaInput || !floorsSelect) return null;

    let currentRate = 1850;
    const areaOut = document.getElementById('estAreaOut');
    const floorsOut = document.getElementById('estFloorsOut');
    const totalOut = document.getElementById('estTotal');
    const rateLabel = document.getElementById('calcRateLabel');
    const outStruct = document.getElementById('outStruct');
    const outMason = document.getElementById('outMason');
    const outFinish = document.getElementById('outFinish');
    const outMep = document.getElementById('outMep');

    const FLOOR_NAMES = {
      1: 'Ground Only (1 Floor)',
      2: 'G + 1 (2 Floors)',
      3: 'G + 2 (3 Floors)',
      4: 'G + 3 (4 Floors)'
    };

    function recalc() {
      const area = Math.max(600, Number(areaInput.value) || 1600);
      const floors = Math.max(1, Number(floorsSelect.value) || 2);
      const totalSqft = area * floors;
      const total = totalSqft * currentRate;

      if (areaOut) areaOut.textContent = area.toLocaleString('en-IN') + ' sq.ft/floor';
      if (floorsOut) floorsOut.textContent = FLOOR_NAMES[floors] || (floors + ' Floors');
      if (rateLabel) rateLabel.textContent = formatINR(currentRate) + ' / sq.ft · ' + totalSqft.toLocaleString('en-IN') + ' built-up sq.ft';
      if (totalOut) totalOut.textContent = formatINR(total);
      if (outStruct) outStruct.textContent = formatINR(total * 0.35);
      if (outMason) outMason.textContent = formatINR(total * 0.30);
      if (outFinish) outFinish.textContent = formatINR(total * 0.23);
      if (outMep) outMep.textContent = formatINR(total * 0.12);
    }

    function setRate(rate) {
      currentRate = rate || 1850;
      tierBtns.forEach(function (b) {
        b.setAttribute('aria-pressed', String(Number(b.getAttribute('data-calc-rate')) === currentRate));
      });
      recalc();
    }

    areaInput.addEventListener('input', recalc);
    floorsSelect.addEventListener('change', recalc);
    tierBtns.forEach(function (b) {
      b.addEventListener('click', function () {
        setRate(Number(b.getAttribute('data-calc-rate')));
      });
    });

    recalc();
    return setRate;
  }

  function initPortfolioFilter() {
    const buttons = Array.prototype.slice.call(document.querySelectorAll('[data-prop-filter]'));
    const cards = Array.prototype.slice.call(document.querySelectorAll('.prop-card-mnc[data-type]'));
    if (!buttons.length || !cards.length) return;

    buttons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        const filter = btn.getAttribute('data-prop-filter') || 'all';
        buttons.forEach(function (b) {
          b.setAttribute('aria-pressed', String(b === btn));
        });
        cards.forEach(function (card) {
          const type = card.getAttribute('data-type');
          card.hidden = !(filter === 'all' || type === filter);
        });
      });
    });
  }

  function initAdvisoryForm() {
    const form = document.getElementById('enquiryForm');
    if (!form) return;
    const feedback = document.getElementById('formFeedback');

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      const nameEl = document.getElementById('eName');
      const phoneEl = document.getElementById('ePhone');
      const interestEl = document.getElementById('eInterest');
      const cityEl = document.getElementById('eCity');
      const msgEl = document.getElementById('eMsg');

      const name = (nameEl && nameEl.value || '').trim();
      let digits = (phoneEl && phoneEl.value || '').replace(/\D/g, '');
      if (digits.length === 12 && digits.indexOf('91') === 0) digits = digits.slice(2);
      if (digits.length === 11 && digits.indexOf('0') === 0) digits = digits.slice(1);

      if (name.length < 2) {
        if (feedback) {
          feedback.textContent = 'Please enter your full name so our senior engineer can address your enquiry.';
          feedback.style.color = '#b91c1c';
        }
        if (nameEl) nameEl.focus();
        return;
      }

      if (!/^[6-9]\d{9}$/.test(digits)) {
        if (feedback) {
          feedback.textContent = 'Please enter a valid 10-digit Indian mobile number.';
          feedback.style.color = '#b91c1c';
        }
        if (phoneEl) phoneEl.focus();
        return;
      }

      const interest = interestEl ? interestEl.value : 'General Real Estate / Turnkey Enquiry';
      const city = cityEl ? cityEl.value : 'Uttar Pradesh';
      const notes = (msgEl && msgEl.value || '').trim();

      const waText =
        'Namaste Prakhar India Advisory Desk,%0A' +
        'Name: ' + encodeURIComponent(name) + '%0A' +
        'Mobile: ' + encodeURIComponent('+91 ' + digits) + '%0A' +
        'Division: ' + encodeURIComponent(interest) + '%0A' +
        'City: ' + encodeURIComponent(city) +
        (notes ? '%0ANotes: ' + encodeURIComponent(notes) : '');

      const waUrl = 'https://wa.me/919044499111?text=' + waText;
      if (feedback) {
        feedback.innerHTML = '';
        feedback.style.color = 'var(--p-accent-ink)';
        const msgSpan = document.createElement('span');
        msgSpan.textContent = 'Opening WhatsApp advisory desk for ' + name + '... ';
        const link = document.createElement('a');
        link.href = waUrl;
        link.target = '_blank';
        link.rel = 'noopener';
        link.textContent = 'Click here if WhatsApp did not open →';
        link.style.cssText = 'color:var(--p-accent-ink);text-decoration:underline;font-weight:700;';
        feedback.appendChild(msgSpan);
        feedback.appendChild(link);
      }

      window.open(waUrl, '_blank', 'noopener');
    });
  }

  function initLegacyAlertForms() {
    document.querySelectorAll('form').forEach(function (form) {
      if (form.id === 'enquiryForm' || form.dataset.waBound === '1') return;
      if (form.querySelector('input[type="password"]')) return;
      const inlineHandler = form.getAttribute('onsubmit') || '';
      if (inlineHandler.indexOf('alert(') === -1 && !form.hasAttribute('data-wa-dispatch')) return;

      form.removeAttribute('onsubmit');
      form.dataset.waBound = '1';

      let statusEl = form.querySelector('.form-wa-status');
      if (!statusEl) {
        statusEl = document.createElement('p');
        statusEl.className = 'form-wa-status';
        statusEl.setAttribute('role', 'status');
        statusEl.setAttribute('aria-live', 'polite');
        statusEl.style.cssText = 'font-size:0.84rem;font-weight:600;margin:8px 0 0;min-height:1.2em;color:var(--gold,#d9b978);';
        form.appendChild(statusEl);
      }

      form.addEventListener('submit', function (e) {
        e.preventDefault();
        const fields = Array.prototype.slice.call(form.querySelectorAll('input, select, textarea'));
        const summaryParts = [];
        let phoneDigits = '';

        fields.forEach(function (el) {
          const val = (el.value || '').trim();
          if (!val) return;
          const label = el.getAttribute('placeholder') || el.getAttribute('name') || el.type || 'Detail';
          if (el.type === 'tel') {
            let d = val.replace(/\D/g, '');
            if (d.length === 12 && d.indexOf('91') === 0) d = d.slice(2);
            if (d.length === 11 && d.indexOf('0') === 0) d = d.slice(1);
            phoneDigits = d;
          }
          summaryParts.push(label.replace(/\*+/g, '').trim() + ': ' + val);
        });

        if (phoneDigits && !/^[6-9]\d{9}$/.test(phoneDigits)) {
          statusEl.textContent = 'Please enter a valid 10-digit Indian mobile number.';
          statusEl.style.color = '#f87171';
          return;
        }

        const pageTitle = document.title.split('|')[0].trim();
        const waMsg =
          'Namaste Prakhar India,%0A' +
          'Page: ' + encodeURIComponent(pageTitle) + '%0A' +
          summaryParts.map(encodeURIComponent).join('%0A');
        const waUrl = 'https://wa.me/919044499111?text=' + waMsg;

        statusEl.innerHTML = '';
        statusEl.style.color = '#22c55e';
        const txt = document.createElement('span');
        txt.textContent = 'Opening WhatsApp Advisory Desk (+91 90444 99111)... ';
        const link = document.createElement('a');
        link.href = waUrl;
        link.target = '_blank';
        link.rel = 'noopener';
        link.textContent = 'Open WhatsApp Now →';
        link.style.cssText = 'color:#d9b978;text-decoration:underline;font-weight:700;';
        statusEl.appendChild(txt);
        statusEl.appendChild(link);

        window.open(waUrl, '_blank', 'noopener');
      });
    });
  }

  function init3dTourDialog() {
    const dialog = document.getElementById('tour3dDialog');
    if (!dialog) return;

    function openDialog() {
      if (typeof dialog.showModal === 'function') {
        if (!dialog.open) dialog.showModal();
      } else {
        dialog.setAttribute('open', 'open');
      }
      requestAnimationFrame(function () {
        if (typeof window.resize3dInspector === 'function') window.resize3dInspector();
      });
      setTimeout(function () {
        if (typeof window.resize3dInspector === 'function') window.resize3dInspector();
      }, 280);
    }

    function closeDialog() {
      if (typeof dialog.close === 'function' && dialog.open) {
        dialog.close();
      } else {
        dialog.removeAttribute('open');
      }
    }

    document.querySelectorAll('[data-open-3d-tour]').forEach(function (trigger) {
      trigger.addEventListener('click', openDialog);
    });
    document.querySelectorAll('[data-close-3d-tour]').forEach(function (closer) {
      closer.addEventListener('click', closeDialog);
    });
    dialog.addEventListener('click', function (e) {
      if (e.target === dialog) closeDialog();
    });

    const motionBtn = document.getElementById('tour3dMotionToggle');
    if (motionBtn) {
      motionBtn.addEventListener('click', function () {
        if (typeof window.toggleInspectorAutoRotate === 'function') {
          const active = window.toggleInspectorAutoRotate();
          motionBtn.textContent = active ? 'Pause Spin' : 'Resume Spin';
          motionBtn.setAttribute('aria-pressed', String(!active));
        }
      });
    }
  }

  function initRevealObserver() {
    const items = document.querySelectorAll('.reveal');
    if (!items.length || typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '80px 0px', threshold: 0.04 });
    items.forEach(function (el) { io.observe(el); });
  }

  function initAppleScrollyStage() {
    const viewport = document.getElementById('appleStageViewport');
    const slider = document.getElementById('appleWipeRange');
    if (!viewport || !slider) return;

    const numEl = document.getElementById('appleStageNum');
    const titleEl = document.getElementById('appleStageTitle');
    const dots = Array.prototype.slice.call(document.querySelectorAll('[data-apple-stage]'));
    let userLocked = false;

    function setWipe(pct) {
      const clamped = Math.max(10, Math.min(90, Number(pct) || 52));
      viewport.style.setProperty('--wipe', clamped + '%');
      slider.value = String(clamped);
    }

    function selectStageDot(dot) {
      const sNum = dot.getAttribute('data-apple-stage') || '1';
      const wVal = dot.getAttribute('data-wipe-val') || '52';
      const sTitle = dot.getAttribute('data-stage-title') || '';
      dots.forEach(function (d) {
        d.setAttribute('aria-pressed', String(d === dot));
      });
      if (numEl) numEl.textContent = '0' + sNum;
      if (titleEl && sTitle) titleEl.textContent = sTitle;
      setWipe(wVal);
    }

    slider.addEventListener('input', function () {
      userLocked = true;
      setWipe(slider.value);
    });

    dots.forEach(function (dot) {
      dot.addEventListener('click', function () {
        userLocked = true;
        selectStageDot(dot);
      });
    });

    const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!prefersReduced) {
      window.addEventListener('scroll', function () {
        if (userLocked) return;
        const rect = viewport.getBoundingClientRect();
        const vh = window.innerHeight || 800;
        if (rect.top < vh && rect.bottom > 0) {
          const progress = Math.max(0, Math.min(1, (vh - rect.top) / (vh + rect.height)));
          const scrub = 22 + progress * 58;
          setWipe(Math.round(scrub));
          const activeIdx = progress < 0.25 ? 1 : (progress < 0.5 ? 0 : (progress < 0.78 ? 2 : 3));
          dots.forEach(function (d, idx) {
            d.setAttribute('aria-pressed', String(idx === activeIdx));
          });
          if (dots[activeIdx]) {
            const sn = dots[activeIdx].getAttribute('data-apple-stage');
            const st = dots[activeIdx].getAttribute('data-stage-title');
            if (numEl && sn) numEl.textContent = '0' + sn;
            if (titleEl && st) titleEl.textContent = st;
          }
        }
      }, { passive: true });
    }
  }

  function initStampDutyCalculator() {
    const root = document.getElementById('upStampCalc');
    if (!root) return;
    const valInput = document.getElementById('sdPropVal');
    const areaInput = document.getElementById('sdPlotArea');
    const rateInput = document.getElementById('sdCircleRate');
    const unitSel = document.getElementById('sdAreaUnit');
    const buyerSel = document.getElementById('sdBuyerType');
    const dutyOut = document.getElementById('sdDutyOut');
    const regOut = document.getElementById('sdRegOut');
    const totalOut = document.getElementById('sdTotalOut');
    const saveOut = document.getElementById('sdSaveOut');
    const noteOut = document.getElementById('sdNoteOut');
    const waBtn = document.getElementById('sdWaBtn');

    function syncFromArea() {
      const area = Math.max(0, Number(areaInput && areaInput.value) || 0);
      const circle = Math.max(0, Number(rateInput && rateInput.value) || 0);
      if (area > 0 && circle > 0 && valInput) {
        const sqft = unitSel && unitSel.value === 'gaj' ? area * 9 : area;
        valInput.value = String(Math.round(sqft * circle));
      }
      compute();
    }

    function compute() {
      const val = Math.max(100000, Number(valInput && valInput.value) || 0);
      const mode = buyerSel ? buyerSel.value : 'male';
      const maleDuty = Math.round(val * 0.07);
      const regFee = mode === 'gift' ? 1000 : Math.round(val * 0.01);
      let duty = maleDuty;
      let note = 'Standard UP rate: 7% stamp duty (5% + 2% surcharge) + 1% registration fee.';

      if (mode === 'female') {
        const eligiblePart = Math.min(val, 10000000);
        const rebate = Math.round(eligiblePart * 0.01);
        duty = maleDuty - rebate;
        note = val <= 10000000
          ? '6% female buyer rate (UP Cabinet July 2025 1% rebate up to ₹1 Cr ceiling).'
          : '1% female rebate applied up to ₹1 Cr (₹1,00,000 max); 7% applies on value above ₹1 Cr.';
      } else if (mode === 'joint_ff') {
        const eligiblePart = Math.min(val, 10000000);
        duty = maleDuty - Math.round(eligiblePart * 0.01);
        note = 'Joint female-only ownership qualifies for 6% stamp duty up to ₹1 Cr.';
      } else if (mode === 'joint_mf') {
        const halfEligible = Math.min(val, 10000000) * 0.5;
        duty = maleDuty - Math.round(halfEligible * 0.01);
        note = 'Joint male + female ownership averages ~6.5% stamp duty + 1% registration.';
      } else if (mode === 'gift') {
        duty = 5000;
        note = 'Blood-relative Gift Deed: ₹5,000 flat stamp duty + ₹1,000 processing fee (verify current Sub-Registrar schedule).';
      }

      const total = duty + regFee;
      const maleTotal = maleDuty + Math.round(val * 0.01);
      const saved = Math.max(0, maleTotal - total);
      if (dutyOut) dutyOut.textContent = formatINR(duty);
      if (regOut) regOut.textContent = formatINR(regFee);
      if (totalOut) totalOut.textContent = formatINR(total);
      if (saveOut) saveOut.textContent = saved > 0 ? formatINR(saved) : '₹0';
      if (noteOut) noteOut.textContent = note;
      if (waBtn) {
        const txt = `Hello Prakhar India, I calculated UP Stamp Duty for ${formatINR(val)} (${mode}): Stamp ${formatINR(duty)}, Reg ${formatINR(regFee)}, Total ${formatINR(total)}. Need title & registry verification.`;
        waBtn.href = `https://wa.me/919044499111?text=${encodeURIComponent(txt)}`;
      }
    }

    [valInput, buyerSel].forEach(function (el) {
      if (el) el.addEventListener('input', compute);
      if (el) el.addEventListener('change', compute);
    });
    [areaInput, rateInput, unitSel].forEach(function (el) {
      if (el) el.addEventListener('input', syncFromArea);
      if (el) el.addEventListener('change', syncFromArea);
    });
    compute();
  }

  function initBlogCostCalculator() {
    const root = document.getElementById('upCostCalc');
    if (!root) return;
    const areaEl = document.getElementById('bcArea');
    const unitEl = document.getElementById('bcUnit');
    const cityEl = document.getElementById('bcCity');
    const floorsEl = document.getElementById('bcFloors');
    const tierEl = document.getElementById('bcTier');
    const totalOut = document.getElementById('bcTotalOut');
    const rateOut = document.getElementById('bcRateOut');
    const matOut = document.getElementById('bcMaterialsOut');
    const timeOut = document.getElementById('bcTimeOut');
    const waBtn = document.getElementById('bcWaBtn');

    function compute() {
      const rawArea = Math.max(200, Number(areaEl && areaEl.value) || 1000);
      const unitFactor = unitEl && unitEl.value === 'gaj' ? 9 : 1;
      const builtSqft = Math.round(rawArea * unitFactor * (Number(floorsEl && floorsEl.value) || 1));
      const baseRate = Number(tierEl && tierEl.value) || 1450;
      const cityMult = Number(cityEl && cityEl.value) || 1.0;
      const effRate = Math.round(baseRate * cityMult);
      const totalCost = builtSqft * effRate;
      const cementBags = Math.round(builtSqft * 0.43);
      const steelKg = Math.round(builtSqft * 3.9);
      const bricks = Math.round(builtSqft * 23);
      const months = Math.max(3, Math.round(4 + (builtSqft / 1000) * 1.5));

      if (totalOut) totalOut.textContent = formatINR(totalCost);
      if (rateOut) rateOut.textContent = `₹${effRate.toLocaleString('en-IN')} / sq.ft (${builtSqft.toLocaleString('en-IN')} sq.ft)`;
      if (matOut) matOut.textContent = `${cementBags} Bags Cement · ${(steelKg / 1000).toFixed(1)} MT Steel · ${bricks.toLocaleString('en-IN')} Bricks`;
      if (timeOut) timeOut.textContent = `${months} – ${months + 2} Months`;
      if (waBtn) {
        const msg = `Hello Prakhar India, I estimated ${builtSqft} sq.ft construction at ₹${effRate}/sq.ft = ${formatINR(totalCost)}. Please send itemized BOQ.`;
        waBtn.href = `https://wa.me/919044499111?text=${encodeURIComponent(msg)}`;
      }
    }

    [areaEl, unitEl, cityEl, floorsEl, tierEl].forEach(function (el) {
      if (el) el.addEventListener('input', compute);
      if (el) el.addEventListener('change', compute);
    });
    compute();
  }

  function initColonyFilter() {
    const root = document.getElementById('prayagrajFinder');
    const table = document.getElementById('prayagrajColonyTable');
    if (!root || !table) return;
    const searchEl = document.getElementById('colonySearchInput');
    const chips = root.querySelectorAll('[data-colony-tier]');
    const countEl = document.getElementById('colonyMatchCount');
    let activeTier = 'all';

    function filterRows() {
      const q = (searchEl ? searchEl.value : '').trim().toLowerCase();
      const rows = table.querySelectorAll('tbody tr');
      let shown = 0;
      rows.forEach(function (tr) {
        const tier = (tr.getAttribute('data-tier') || '').toLowerCase();
        const text = tr.textContent.toLowerCase();
        const tierOk = activeTier === 'all' || tier.indexOf(activeTier) !== -1;
        const qOk = !q || text.indexOf(q) !== -1;
        const show = tierOk && qOk;
        tr.style.display = show ? '' : 'none';
        if (show) shown += 1;
      });
      if (countEl) countEl.textContent = `Showing ${shown} verified colonies`;
    }

    chips.forEach(function (btn) {
      btn.addEventListener('click', function () {
        activeTier = (btn.getAttribute('data-colony-tier') || 'all').toLowerCase();
        chips.forEach(function (c) {
          c.setAttribute('aria-pressed', String(c === btn));
        });
        filterRows();
      });
    });
    if (searchEl) searchEl.addEventListener('input', filterRows);
    filterRows();
  }

  function init3dDepthStage() {
    const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const finePointer = window.matchMedia && window.matchMedia('(pointer: fine)').matches;
    if (prefersReduced || !finePointer) return;

    document.querySelectorAll('[data-tilt-3d]').forEach(function (card) {
      card.addEventListener('mousemove', function (e) {
        const rect = card.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width - 0.5;
        const py = (e.clientY - rect.top) / rect.height - 0.5;
        const ry = (px * 7).toFixed(2);
        const rx = (-py * 6).toFixed(2);
        card.style.transform = `perspective(1200px) rotateX(${rx}deg) rotateY(${ry}deg) translateZ(6px)`;
      });
      card.addEventListener('mouseleave', function () {
        card.style.transform = 'perspective(1200px) rotateX(0deg) rotateY(0deg) translateZ(0px)';
      });
    });
  }

  function initVideoStoryStage() {
    const vid = document.getElementById('story3dVideo');
    const playBtn = document.getElementById('storyPlayBtn');
    const chBadge = document.getElementById('storyActivePartBadge');
    const chapters = Array.prototype.slice.call(document.querySelectorAll('.d3-chapter-btn[data-vid-start]'));
    if (!vid) return;

    const CHAPTER_LABELS = [
      'Part 01 · CAD Blueprint to 3D Villa',
      'Part 02 · TATA Steel & Site Inspection',
      'Part 03 · UP-RERA Plots & Bank Loan',
      'Part 04 · Client Portal & Handover'
    ];

    function syncChaptersByTime(sec) {
      let activeIdx = 0;
      if (sec >= 18) activeIdx = 3;
      else if (sec >= 12) activeIdx = 2;
      else if (sec >= 6) activeIdx = 1;
      chapters.forEach(function (btn, idx) {
        btn.setAttribute('aria-pressed', String(idx === activeIdx));
      });
      if (chBadge && CHAPTER_LABELS[activeIdx]) {
        chBadge.textContent = CHAPTER_LABELS[activeIdx];
      }
    }

    vid.addEventListener('timeupdate', function () {
      syncChaptersByTime(vid.currentTime || 0);
    });

    chapters.forEach(function (btn) {
      btn.addEventListener('click', function () {
        const startSec = Number(btn.getAttribute('data-vid-start')) || 0;
        vid.currentTime = startSec;
        vid.play().catch(function () { });
        if (playBtn) playBtn.textContent = 'Pause Story';
        syncChaptersByTime(startSec);
      });
    });

    if (playBtn) {
      playBtn.addEventListener('click', function () {
        if (vid.paused) {
          vid.play().catch(function () { });
          playBtn.textContent = 'Pause Story';
        } else {
          vid.pause();
          playBtn.textContent = 'Play Story';
        }
      });
    }

    document.querySelectorAll('[data-open-video-story]').forEach(function (trig) {
      trig.addEventListener('click', function () {
        const secEl = document.getElementById('showcase3d');
        if (secEl) secEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
        vid.play().catch(function () { });
        if (playBtn) playBtn.textContent = 'Pause Story';
      });
    });
  }

  function initQuickPortalAuth() {
    const card = document.getElementById('quickPortalCard');
    if (!card) return;
    const tabBtns = Array.prototype.slice.call(card.querySelectorAll('[data-auth-tab]'));
    const goalBtns = Array.prototype.slice.call(card.querySelectorAll('[data-auth-goal]'));
    const form = document.getElementById('heroAuthForm');
    const nameRow = document.getElementById('heroNameFieldWrap');
    const nameInput = document.getElementById('haName');
    const phoneInput = document.getElementById('haPhone');
    const citySelect = document.getElementById('haCity');
    const submitBtn = document.getElementById('haSubmitBtn');
    const statusEl = document.getElementById('haStatus');
    const titleEl = document.getElementById('haTitle');
    const subEl = document.getElementById('haSub');
    let authMode = 'signup';
    let goalVal = 'Ghar Banwana Hai';

    tabBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        authMode = btn.getAttribute('data-auth-tab') || 'signup';
        tabBtns.forEach(function (b) { b.setAttribute('aria-selected', String(b === btn)); });
        const isLogin = authMode === 'login';
        if (nameRow) nameRow.style.display = isLogin ? 'none' : '';
        if (nameInput) nameInput.required = !isLogin;
        if (titleEl) titleEl.textContent = isLogin ? 'Welcome Back — Client Portal Login' : 'Apna Free BOQ Estimate & 3D Map Unlock Karein';
        if (subEl) subEl.textContent = isLogin ? 'Apna registered +91 mobile number daalkar site progress & BOQ kholein.' : '10-second free registration · Immediate estimate & site tracking access.';
        if (submitBtn) submitBtn.textContent = isLogin ? 'Login to Client Portal →' : 'Free Sign Up & Unlock Portal →';
        if (statusEl) statusEl.textContent = '';
      });
    });

    goalBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        goalVal = btn.getAttribute('data-auth-goal') || 'Ghar Banwana Hai';
        goalBtns.forEach(function (b) { b.setAttribute('aria-pressed', String(b === btn)); });
      });
    });

    document.querySelectorAll('[data-open-signup-card]').forEach(function (el) {
      el.addEventListener('click', function (e) {
        if (e && e.preventDefault) e.preventDefault();
        const signupTab = card.querySelector('[data-auth-tab="signup"]');
        if (signupTab) signupTab.click();
        card.scrollIntoView({ behavior: 'smooth', block: 'center' });
        setTimeout(function () { if (phoneInput) phoneInput.focus(); }, 320);
      });
    });

    if (form) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        const rawPhone = (phoneInput && phoneInput.value || '').replace(/\D/g, '');
        const cleanPhone = rawPhone.length === 12 && rawPhone.indexOf('91') === 0 ? rawPhone.slice(2) : (rawPhone.length === 11 && rawPhone.indexOf('0') === 0 ? rawPhone.slice(1) : rawPhone);
        const nameVal = (nameInput && nameInput.value || '').trim();

        if (authMode === 'signup' && nameVal.length < 2) {
          if (statusEl) { statusEl.textContent = 'Kripya apna poora naam likhein.'; statusEl.style.color = '#b91c1c'; }
          if (nameInput) nameInput.focus();
          return;
        }
        if (!/^[6-9]\d{9}$/.test(cleanPhone)) {
          if (statusEl) { statusEl.textContent = 'Valid 10-digit Indian mobile number daalein.'; statusEl.style.color = '#b91c1c'; }
          if (phoneInput) phoneInput.focus();
          return;
        }

        const profile = {
          name: nameVal || 'Valued Client',
          phone: '+91 ' + cleanPhone,
          city: citySelect ? citySelect.value : 'Varanasi',
          goal: goalVal,
          loggedInAt: new Date().toISOString()
        };
        try {
          localStorage.setItem('prakhar_user_logged_in', 'true');
          localStorage.setItem('prakhar_client_profile', JSON.stringify(profile));
        } catch (_) { }

        if (statusEl) {
          statusEl.style.color = '#15803d';
          statusEl.textContent = 'Verified! Opening Prakhar India Client Portal...';
        }
        setTimeout(function () {
          window.location.href = 'pages/portal.html';
        }, 420);
      });
    }
  }

  function initQuickCityCalc(setRateFn) {
    const outMain = document.getElementById('quickBudgetOut');
    const outSub = document.getElementById('quickBudgetSub');
    if (!outMain) return;
    const cityBtns = Array.prototype.slice.call(document.querySelectorAll('[data-quick-city]'));
    const areaBtns = Array.prototype.slice.call(document.querySelectorAll('[data-quick-area]'));
    let activeCity = 'Varanasi';
    let activeArea = 1200;
    let activeRate = 1850;

    function refreshQuickBanner() {
      const total = activeArea * activeRate;
      outMain.textContent = `${activeArea.toLocaleString('en-IN')} Sq.Ft = ${formatINR(total)} Fixed`;
      if (outSub) {
        outSub.textContent = `${activeCity} · ₹${activeRate.toLocaleString('en-IN')}/sq.ft Branded Material & 10-Yr Warranty`;
      }
      const estAreaInput = document.getElementById('estArea');
      if (estAreaInput) {
        estAreaInput.value = String(activeArea);
        estAreaInput.dispatchEvent(new Event('input'));
      }
      if (typeof setRateFn === 'function') setRateFn(activeRate);
    }

    cityBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        activeCity = btn.getAttribute('data-quick-city') || 'Varanasi';
        cityBtns.forEach(function (b) { b.setAttribute('aria-pressed', String(b === btn)); });
        const haCity = document.getElementById('haCity');
        if (haCity) haCity.value = activeCity;
        refreshQuickBanner();
      });
    });

    areaBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        activeArea = Number(btn.getAttribute('data-quick-area')) || 1200;
        areaBtns.forEach(function (b) { b.setAttribute('aria-pressed', String(b === btn)); });
        refreshQuickBanner();
      });
    });

    document.querySelectorAll('[data-rate-pick]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        activeRate = Number(btn.getAttribute('data-rate-pick')) || 1850;
        refreshQuickBanner();
      });
    });

    refreshQuickBanner();
  }

  function initAll() {
    if (window.__prakharMncReady) return;
    window.__prakharMncReady = true;
    applyTheme(getSavedTheme());
    applyLanguage(getSavedLang());

    document.querySelectorAll('[data-mnc-pick]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        applyTheme(btn.getAttribute('data-mnc-pick'));
      });
    });

    document.querySelectorAll('[data-lang-btn]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        applyLanguage(btn.getAttribute('data-lang-btn'));
      });
    });

    const setRateFn = initEstimator();
    initQuickCityCalc(setRateFn);
    initServiceTabs(setRateFn);
    initPortfolioFilter();
    initAdvisoryForm();
    initLegacyAlertForms();
    init3dTourDialog();
    initAppleScrollyStage();
    init3dDepthStage();
    initVideoStoryStage();
    initQuickPortalAuth();
    initStampDutyCalculator();
    initBlogCostCalculator();
    initColonyFilter();
    initRevealObserver();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initAll);
  } else {
    initAll();
  }
})();
