(function (window, document) {
  'use strict';

  var DEFAULT_SUPABASE_URL = 'https://fsgizfqdlhexrkeczyqe.supabase.co';
  var DEFAULT_SUPABASE_KEY = 'sb_publishable_Ag59M6a2JMWYN7feC8p7yA_RCNU_PK4';
  var SUPABASE_CDN_URL = 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/dist/umd/supabase.min.js';
  var AUTH_STORAGE_KEY = 'prakhar_supabase_auth';
  var ADMIN_STORAGE_KEY = 'prakhar_admin_supabase_auth';

  var clientPromise = null;
  var adminClientPromise = null;

  function cleanIndianPhone(raw) {
    var digits = String(raw || '').replace(/\D/g, '');
    if (digits.length === 12 && digits.indexOf('91') === 0) {
      digits = digits.slice(2);
    } else if (digits.length === 11 && digits.indexOf('0') === 0) {
      digits = digits.slice(1);
    }
    return /^[6-9]\d{9}$/.test(digits) ? digits : null;
  }

  function getConfig() {
    var custom = window.PRAKHAR_SUPABASE_CONFIG || {};
    return {
      url: custom.url || DEFAULT_SUPABASE_URL,
      key: custom.publishableKey || custom.anonKey || DEFAULT_SUPABASE_KEY
    };
  }

  function loadSdkScript() {
    if (window.supabase && typeof window.supabase.createClient === 'function') {
      return Promise.resolve(window.supabase);
    }
    return new Promise(function (resolve, reject) {
      var existing = document.querySelector('script[data-supabase-cdn="1"]');
      if (existing) {
        existing.addEventListener('load', function () { resolve(window.supabase); });
        existing.addEventListener('error', function () { reject(new Error('Failed to load Supabase SDK')); });
        return;
      }
      var s = document.createElement('script');
      s.src = SUPABASE_CDN_URL;
      s.async = true;
      s.setAttribute('data-supabase-cdn', '1');
      s.onload = function () { resolve(window.supabase); };
      s.onerror = function () { reject(new Error('Unable to load Supabase SDK.')); };
      document.head.appendChild(s);
    });
  }

  async function getClient() {
    if (clientPromise) return clientPromise;
    clientPromise = (async function () {
      var sdk = await loadSdkScript();
      if (!sdk || typeof sdk.createClient !== 'function') {
        throw new Error('Supabase SDK unavailable.');
      }
      var cfg = getConfig();
      return sdk.createClient(cfg.url, cfg.key, {
        auth: {
          persistSession: true,
          autoRefreshToken: true,
          detectSessionInUrl: true,
          storageKey: AUTH_STORAGE_KEY
        }
      });
    })();
    try {
      return await clientPromise;
    } catch (err) {
      clientPromise = null;
      throw err;
    }
  }

  async function getAdminClient() {
    if (adminClientPromise) return adminClientPromise;
    adminClientPromise = (async function () {
      var sdk = await loadSdkScript();
      if (!sdk || typeof sdk.createClient !== 'function') {
        throw new Error('Supabase SDK unavailable.');
      }
      var cfg = getConfig();
      return sdk.createClient(cfg.url, cfg.key, {
        auth: {
          persistSession: true,
          autoRefreshToken: true,
          detectSessionInUrl: true,
          storageKey: ADMIN_STORAGE_KEY
        }
      });
    })();
    try {
      return await adminClientPromise;
    } catch (err) {
      adminClientPromise = null;
      throw err;
    }
  }

  function formatProfile(user, profileRow, fallback) {
    var meta = (user && user.user_metadata) || {};
    var row = profileRow || {};
    var fb = fallback || {};
    return {
      id: (user && user.id) || fb.id || '',
      name: row.full_name || meta.full_name || fb.name || 'Verified Client',
      phone: row.phone || meta.phone || fb.phone || '',
      city: row.city || meta.city || fb.city || 'Varanasi',
      goal: row.goal || meta.goal || fb.goal || 'Ghar Banwana Hai',
      verified: true,
      authMethod: 'supabase_quick_auth',
      loggedInAt: new Date().toISOString()
    };
  }

  function persistLocalProfile(profile) {
    try {
      localStorage.setItem('prakhar_user_logged_in', 'true');
      localStorage.setItem('prakhar_client_profile', JSON.stringify(profile));
    } catch (_) {}
  }

  function clearLocalProfile() {
    try {
      localStorage.removeItem('prakhar_user_logged_in');
      localStorage.removeItem('prakhar_client_profile');
    } catch (_) {}
  }

  async function fetchProfileFromDb(client, userId) {
    if (!client || !userId) return null;
    try {
      var res = await client.from('profiles').select('*').eq('id', userId).maybeSingle();
      return res && res.data ? res.data : null;
    } catch (_) {
      return null;
    }
  }

  async function authenticateByNameAndPhone(params) {
    var mode = params.mode === 'login' ? 'login' : 'signup';
    var name = String(params.name || '').trim();
    var digits = cleanIndianPhone(params.phone);
    var city = String(params.city || 'Varanasi').trim() || 'Varanasi';
    var goal = String(params.goal || 'Ghar Banwana Hai').trim() || 'Ghar Banwana Hai';

    if (name.length < 2) {
      return { ok: false, field: 'name', error: 'Kripya apna poora naam likhein.' };
    }
    if (!digits) {
      return { ok: false, field: 'phone', error: 'Valid 10-digit Indian mobile number daalein.' };
    }

    var cfg = getConfig();
    var endpoint = cfg.url.replace(/\/+$/, '') + '/functions/v1/quick-auth';

    var resp;
    var payload = {
      mode: mode,
      name: name,
      phone: digits,
      city: city,
      goal: goal
    };
    if (params.captchaToken) {
      payload.captchaToken = String(params.captchaToken);
    }
    try {
      resp = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          apikey: cfg.key
        },
        body: JSON.stringify(payload)
      });
    } catch (_) {
      return { ok: false, error: 'Network error connecting to Supabase server. Please retry.' };
    }

    var data = null;
    try {
      data = await resp.json();
    } catch (_) {
      return { ok: false, error: 'Unexpected response from Supabase auth server.' };
    }

    if (!resp.ok || !data || !data.ok || !data.token_hash) {
      return {
        ok: false,
        error: (data && data.error) || 'Authentication failed. Please check details and try again.'
      };
    }

    var client = await getClient();
    var verifyRes = await client.auth.verifyOtp({
      token_hash: data.token_hash,
      type: data.type || 'magiclink'
    });

    if (verifyRes && verifyRes.error) {
      return { ok: false, error: verifyRes.error.message || 'Unable to start Supabase session.' };
    }

    var authUser = verifyRes && verifyRes.data ? verifyRes.data.user : null;
    var dbRow = authUser ? await fetchProfileFromDb(client, authUser.id) : null;
    var profile = formatProfile(authUser, dbRow, data.user);
    persistLocalProfile(profile);

    return { ok: true, profile: profile };
  }

  function setStatus(el, text, isError) {
    if (!el) return;
    el.style.color = isError ? '#b91c1c' : '#15803d';
    el.textContent = text || '';
  }

  function bindAuthForm(config) {
    var form = config.form;
    if (!form || form.dataset.supaBound === '1') return null;
    form.dataset.supaBound = '1';

    var busy = false;
    var submitBtn = config.submitBtn;
    var statusEl = config.statusEl;

    if (config.phoneInput) {
      config.phoneInput.addEventListener('input', function () {
        var d = config.phoneInput.value.replace(/\D/g, '');
        if (d.length > 10 && d.indexOf('91') === 0 && d.length <= 12) d = d.slice(2);
        config.phoneInput.value = d.slice(0, 10);
      });
    }

    form.addEventListener('submit', async function (e) {
      e.preventDefault();
      if (busy) return;
      var ctx = typeof config.getContext === 'function' ? config.getContext() : {};
      var mode = ctx.mode === 'login' ? 'login' : 'signup';
      var origLabel = submitBtn ? submitBtn.textContent : '';

      busy = true;
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = mode === 'signup' ? 'Creating Account...' : 'Logging In...';
      }
      setStatus(statusEl, mode === 'signup' ? 'Supabase account bana rahe hain...' : 'Account check ho raha hai...', false);

      try {
        var tsInput = form.querySelector('[name="cf-turnstile-response"]');
        var captchaToken = ctx.captchaToken || (tsInput ? tsInput.value : '');
        var result = await authenticateByNameAndPhone({
          mode: mode,
          name: ctx.name,
          phone: ctx.phone,
          city: ctx.city,
          goal: ctx.goal,
          captchaToken: captchaToken
        });

        if (!result.ok) {
          setStatus(statusEl, result.error, true);
          if (result.field === 'name' && config.nameInput) config.nameInput.focus();
          else if (result.field === 'phone' && config.phoneInput) config.phoneInput.focus();
          return;
        }

        setStatus(statusEl, mode === 'signup'
          ? 'Account Created! Opening Client Portal...'
          : 'Welcome Back! Opening Client Portal...', false);
        setTimeout(function () {
          window.location.href = config.portalHref || 'portal.html';
        }, 280);
      } catch (err) {
        setStatus(statusEl, (err && err.message) || 'Authentication error. Please retry.', true);
      } finally {
        busy = false;
        if (submitBtn) {
          submitBtn.disabled = false;
          if (origLabel) submitBtn.textContent = origLabel;
        }
      }
    });

    return form;
  }

  function initLoginPage() {
    var form = document.getElementById('pageLoginForm');
    if (!form) return null;
    var nameInput = document.getElementById('loginName');
    var phoneInput = document.getElementById('loginPhone');
    var statusEl = document.getElementById('loginMsg');

    if (window.location.search.indexOf('auth=required') !== -1) {
      setStatus(statusEl, 'Portal kholne ke liye kripya apna Naam aur registered Mobile Number daalein.', false);
    }

    return bindAuthForm({
      form: form,
      nameInput: nameInput,
      phoneInput: phoneInput,
      submitBtn: document.getElementById('loginSubmitBtn'),
      statusEl: statusEl,
      portalHref: 'portal.html',
      getContext: function () {
        return {
          mode: 'login',
          name: nameInput ? nameInput.value : '',
          phone: phoneInput ? phoneInput.value : ''
        };
      }
    });
  }

  function initSignupPage() {
    var form = document.getElementById('pageSignupForm');
    if (!form) return null;
    var nameInput = document.getElementById('suName');
    var phoneInput = document.getElementById('suPhone');

    return bindAuthForm({
      form: form,
      nameInput: nameInput,
      phoneInput: phoneInput,
      submitBtn: document.getElementById('suSubmitBtn'),
      statusEl: document.getElementById('signupMsg'),
      portalHref: 'portal.html',
      getContext: function () {
        return {
          mode: 'signup',
          name: nameInput ? nameInput.value : '',
          phone: phoneInput ? phoneInput.value : ''
        };
      }
    });
  }

  async function initPortalSession() {
    var isDemo = window.location.search.indexOf('demo=1') !== -1;

    function applyProfileToDom(profile, isDemoSession) {
      var nameEl = document.getElementById('sideClientName');
      var metaEl = document.getElementById('sideClientMeta');
      var headEl = document.getElementById('portalProjectHeading');
      var badgeEl = document.getElementById('portalUserBadge');
      if (nameEl && profile.name) nameEl.textContent = profile.name;
      if (metaEl) metaEl.textContent = (profile.city || 'Varanasi') + ' · ' + (profile.goal || 'Turnkey Portal');
      if (headEl && profile.name) {
        headEl.textContent = 'Namaste ' + profile.name + '! Project Desk — ' + (profile.city || 'Varanasi') + ' (1,200 Sq.Ft Reference)';
      }
      if (badgeEl) {
        badgeEl.textContent = isDemoSession
          ? 'Demo Preview'
          : (profile.phone || profile.name || 'Verified Supabase Client');
      }
    }

    var outBtn = document.getElementById('portalLogoutBtn');
    if (outBtn) {
      outBtn.addEventListener('click', async function () {
        clearLocalProfile();
        try {
          var client = await getClient();
          await client.auth.signOut();
        } catch (_) {}
        window.location.href = 'login.html';
      });
    }

    try {
      var client = await getClient();
      var sessionRes = await client.auth.getSession();
      var session = sessionRes && sessionRes.data ? sessionRes.data.session : null;

      if (session && session.user) {
        var row = await fetchProfileFromDb(client, session.user.id);
        var profile = formatProfile(session.user, row, {});
        persistLocalProfile(profile);
        applyProfileToDom(profile, false);
        return;
      }

      if (isDemo) {
        clearLocalProfile();
        applyProfileToDom({ name: 'Rajesh Verma (Demo)', city: 'Varanasi', goal: '1,200 Sq.Ft Demo' }, true);
        return;
      }

      clearLocalProfile();
      window.location.replace('login.html?auth=required');
    } catch (_) {
      if (isDemo) {
        applyProfileToDom({ name: 'Rajesh Verma (Demo)', city: 'Varanasi', goal: '1,200 Sq.Ft Demo' }, true);
      }
    }
  }

  window.PrakharSupabaseAuth = {
    DEFAULT_SUPABASE_URL: DEFAULT_SUPABASE_URL,
    cleanIndianPhone: cleanIndianPhone,
    getClient: getClient,
    getAdminClient: getAdminClient,
    authenticateByNameAndPhone: authenticateByNameAndPhone,
    bindAuthForm: bindAuthForm,
    initLoginPage: initLoginPage,
    initSignupPage: initSignupPage,
    initPortalSession: initPortalSession,
    clearLocalProfile: clearLocalProfile
  };
})(window, document);
