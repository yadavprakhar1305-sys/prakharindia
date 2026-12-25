(function (window, document) {
  'use strict';

  function cleanIndianPhone(raw) {
    var digits = String(raw || '').replace(/\D/g, '');
    if (digits.length === 12 && digits.indexOf('91') === 0) {
      digits = digits.slice(2);
    } else if (digits.length === 11 && digits.indexOf('0') === 0) {
      digits = digits.slice(1);
    }
    return /^[6-9]\d{9}$/.test(digits) ? digits : null;
  }

  async function postJson(url, payload) {
    var resp;
    try {
      resp = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json'
        },
        body: JSON.stringify(payload)
      });
    } catch (_) {
      return {
        ok: false,
        error: 'Network error contacting verification server. Please check your connection.'
      };
    }

    var contentType = (resp.headers.get('content-type') || '').toLowerCase();
    if (contentType.indexOf('application/json') === -1) {
      return {
        ok: false,
        error: 'OTP SMS gateway (/api/auth) requires live Vercel deployment or vercel dev.'
      };
    }

    var data = null;
    try {
      data = await resp.json();
    } catch (_) {
      return { ok: false, error: 'Unexpected response from verification server.' };
    }

    if (!resp.ok || !data || data.ok !== true) {
      return {
        ok: false,
        error: (data && data.error) || 'OTP request failed. Please try again.'
      };
    }

    return data;
  }

  function createOtpController(config) {
    var form = config.form;
    if (!form) return null;

    var phoneInput = config.phoneInput;
    var otpWrap = config.otpWrap;
    var otpInput = config.otpInput;
    var otpMeta = config.otpMeta;
    var resendBtn = config.resendBtn;
    var editPhoneBtn = config.editPhoneBtn;
    var submitBtn = config.submitBtn;
    var statusEl = config.statusEl;

    var challengeToken = null;
    var sentPhone = null;
    var resendTimerId = null;
    var resendSecondsLeft = 0;
    var busy = false;

    function setStatus(text, isError) {
      if (!statusEl) return;
      statusEl.style.color = isError ? '#b91c1c' : '#15803d';
      statusEl.textContent = text || '';
    }

    function stopTimer() {
      if (resendTimerId) {
        clearInterval(resendTimerId);
        resendTimerId = null;
      }
      resendSecondsLeft = 0;
    }

    function renderResendButton() {
      if (!resendBtn) return;
      if (resendSecondsLeft > 0) {
        resendBtn.disabled = true;
        resendBtn.style.opacity = '0.55';
        resendBtn.textContent = 'Resend OTP (' + resendSecondsLeft + 's)';
      } else {
        resendBtn.disabled = false;
        resendBtn.style.opacity = '1';
        resendBtn.textContent = 'Resend OTP';
      }
    }

    function startResendCountdown(seconds) {
      stopTimer();
      resendSecondsLeft = typeof seconds === 'number' && seconds > 0 ? seconds : 30;
      renderResendButton();
      resendTimerId = setInterval(function () {
        resendSecondsLeft -= 1;
        if (resendSecondsLeft <= 0) {
          stopTimer();
        }
        renderResendButton();
      }, 1000);
    }

    function syncSubmitLabel() {
      if (!submitBtn) return;
      if (challengeToken) {
        submitBtn.textContent =
          typeof config.getVerifyLabel === 'function'
            ? config.getVerifyLabel()
            : 'Verify OTP & Open Portal →';
      } else {
        submitBtn.textContent =
          typeof config.getSendLabel === 'function'
            ? config.getSendLabel()
            : 'Send OTP via SMS →';
      }
    }

    function reset(clearStatus) {
      stopTimer();
      challengeToken = null;
      sentPhone = null;
      busy = false;
      if (submitBtn) submitBtn.disabled = false;
      if (otpWrap) {
        otpWrap.hidden = true;
        otpWrap.style.display = 'none';
      }
      if (otpInput) {
        otpInput.value = '';
        otpInput.required = false;
      }
      if (otpMeta) otpMeta.textContent = '';
      if (phoneInput) phoneInput.readOnly = false;
      syncSubmitLabel();
      if (clearStatus) setStatus('', false);
    }

    if (phoneInput) {
      phoneInput.addEventListener('input', function () {
        var digits = phoneInput.value.replace(/\D/g, '');
        if (digits.length > 10 && digits.indexOf('91') === 0 && digits.length <= 12) {
          digits = digits.slice(2);
        }
        phoneInput.value = digits.slice(0, 10);
        if (sentPhone && phoneInput.value !== sentPhone) {
          reset(true);
        }
      });
    }

    if (otpInput) {
      otpInput.addEventListener('input', function () {
        otpInput.value = otpInput.value.replace(/\D/g, '').slice(0, 6);
      });
    }

    if (editPhoneBtn) {
      editPhoneBtn.addEventListener('click', function () {
        reset(true);
        if (phoneInput) {
          phoneInput.focus();
          phoneInput.select();
        }
      });
    }

    async function requestOtp() {
      if (busy) return;

      var ctx = typeof config.getContext === 'function' ? config.getContext() : {};
      var mode = ctx.mode === 'signup' ? 'signup' : 'login';
      var cleanName = String(ctx.name || '').trim();
      var cleanPhone = cleanIndianPhone(phoneInput ? phoneInput.value : '');

      if (mode === 'signup' && cleanName.length < 2) {
        setStatus('Kripya apna poora naam likhein.', true);
        if (ctx.focusName) ctx.focusName();
        return;
      }

      if (!cleanPhone) {
        setStatus('Please enter a valid 10-digit Indian mobile number.', true);
        if (phoneInput) phoneInput.focus();
        return;
      }

      busy = true;
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'Sending OTP SMS...';
      }
      if (resendBtn) resendBtn.disabled = true;
      setStatus('Sending 6-digit OTP to +91 ' + cleanPhone + '...', false);

      var data = await postJson('/api/auth/send-otp', {
        mode: mode,
        phone: cleanPhone,
        name: cleanName
      });

      busy = false;
      if (submitBtn) submitBtn.disabled = false;

      if (!data.ok) {
        syncSubmitLabel();
        renderResendButton();
        setStatus(data.error || 'Could not send OTP. Please retry.', true);
        return;
      }

      challengeToken = data.challengeToken;
      sentPhone = cleanPhone;
      if (phoneInput) phoneInput.readOnly = true;
      if (otpWrap) {
        otpWrap.hidden = false;
        otpWrap.style.display = 'grid';
      }
      if (otpInput) {
        otpInput.required = true;
        otpInput.value = '';
      }
      if (otpMeta) {
        otpMeta.textContent =
          'OTP sent via Fast2SMS to +91 ' + cleanPhone + ' (valid 5 min)';
      }

      syncSubmitLabel();
      startResendCountdown(data.resendAfterSeconds || 30);
      setStatus('6-digit OTP sent! SMS check karke OTP daalein.', false);
      if (otpInput) {
        setTimeout(function () {
          otpInput.focus();
        }, 40);
      }
    }

    async function verifyOtp() {
      if (busy) return;

      var ctx = typeof config.getContext === 'function' ? config.getContext() : {};
      var mode = ctx.mode === 'signup' ? 'signup' : 'login';
      var cleanPhone = cleanIndianPhone(sentPhone || (phoneInput ? phoneInput.value : ''));
      var otpVal = String(otpInput ? otpInput.value : '').replace(/\D/g, '');

      if (!cleanPhone || !challengeToken) {
        reset(false);
        setStatus('OTP session expired. Please request a fresh OTP.', true);
        return;
      }

      if (!/^\d{6}$/.test(otpVal)) {
        setStatus('Kripya SMS mein aaya 6-digit OTP daalein.', true);
        if (otpInput) otpInput.focus();
        return;
      }

      busy = true;
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'Verifying OTP...';
      }
      setStatus('Verifying OTP...', false);

      var data = await postJson('/api/auth/verify-otp', {
        mode: mode,
        phone: cleanPhone,
        otp: otpVal,
        challengeToken: challengeToken,
        name: ctx.name || '',
        city: ctx.city || 'Varanasi',
        goal: ctx.goal || (mode === 'signup' ? 'Ghar Banwana Hai' : 'Active Turnkey Project')
      });

      busy = false;
      if (submitBtn) submitBtn.disabled = false;

      if (!data.ok || !data.user) {
        syncSubmitLabel();
        setStatus(data.error || 'Invalid or expired OTP. Please try again.', true);
        if (otpInput) {
          otpInput.focus();
          otpInput.select();
        }
        return;
      }

      stopTimer();
      try {
        localStorage.setItem('prakhar_user_logged_in', 'true');
        localStorage.setItem('prakhar_client_profile', JSON.stringify(data.user));
      } catch (_) {}

      setStatus('Verified! Opening Prakhar India Client Portal...', false);
      setTimeout(function () {
        window.location.href = config.portalHref || 'portal.html';
      }, 360);
    }

    if (resendBtn) {
      resendBtn.addEventListener('click', function () {
        if (resendSecondsLeft > 0 || busy) return;
        requestOtp();
      });
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!challengeToken) {
        requestOtp();
      } else {
        verifyOtp();
      }
    });

    reset(false);
    return {
      reset: reset,
      syncSubmitLabel: syncSubmitLabel,
      hasActiveChallenge: function () {
        return Boolean(challengeToken);
      }
    };
  }

  function initLoginPage() {
    var form = document.getElementById('pageLoginForm');
    if (!form) return null;
    return createOtpController({
      form: form,
      phoneInput: document.getElementById('loginPhone'),
      otpWrap: document.getElementById('loginOtpWrap'),
      otpInput: document.getElementById('loginOtp'),
      otpMeta: document.getElementById('loginOtpMeta'),
      resendBtn: document.getElementById('loginResendBtn'),
      editPhoneBtn: document.getElementById('loginEditPhoneBtn'),
      submitBtn: document.getElementById('loginSubmitBtn'),
      statusEl: document.getElementById('loginMsg'),
      portalHref: 'portal.html',
      getContext: function () {
        return {
          mode: 'login',
          city: 'Varanasi',
          goal: 'Active Turnkey Project'
        };
      },
      getSendLabel: function () {
        return 'Send Login OTP →';
      },
      getVerifyLabel: function () {
        return 'Verify OTP & Open Portal →';
      }
    });
  }

  function initSignupPage() {
    var form = document.getElementById('pageSignupForm');
    if (!form) return null;
    var nameInput = document.getElementById('suName');
    var citySelect = document.getElementById('suCity');
    var goalSelect = document.getElementById('suGoal');

    return createOtpController({
      form: form,
      phoneInput: document.getElementById('suPhone'),
      otpWrap: document.getElementById('suOtpWrap'),
      otpInput: document.getElementById('suOtp'),
      otpMeta: document.getElementById('suOtpMeta'),
      resendBtn: document.getElementById('suResendBtn'),
      editPhoneBtn: document.getElementById('suEditPhoneBtn'),
      submitBtn: document.getElementById('suSubmitBtn'),
      statusEl: document.getElementById('signupMsg'),
      portalHref: 'portal.html',
      getContext: function () {
        return {
          mode: 'signup',
          name: nameInput ? nameInput.value : '',
          city: citySelect ? citySelect.value : 'Varanasi',
          goal: goalSelect ? goalSelect.value : 'Ghar Banwana Hai',
          focusName: function () {
            if (nameInput) nameInput.focus();
          }
        };
      },
      getSendLabel: function () {
        return 'Send Free OTP & Continue →';
      },
      getVerifyLabel: function () {
        return 'Verify OTP & Create Account →';
      }
    });
  }

  window.PrakharOtpAuth = {
    cleanIndianPhone: cleanIndianPhone,
    createOtpController: createOtpController,
    initLoginPage: initLoginPage,
    initSignupPage: initSignupPage
  };
})(window, document);
