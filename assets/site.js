/* Blinked Out site config + shared helpers. Change API/DOWNLOAD values here only. */
window.BO = {
  API: 'https://api.iron-landing.com',            // shared account backend (same one the apps use)
  TURNSTILE_SITE_KEY: '0x4AAAAAAGsKVfLV0fXk1_ZK',
  DOWNLOAD_WINDOWS: 'https://github.com/theWEANS/blinked-out/releases/latest/download/BlinkedOut-Setup.exe',
  DOWNLOAD_ANDROID: ''                          // set when the Android build is published
};
(function () {
  var BO = window.BO;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  BO.$ = $;
  BO.tokenGet = function () { try { return sessionStorage.getItem('bo_token') || ''; } catch (e) { return ''; } };
  BO.tokenSet = function (t) { try { sessionStorage.setItem('bo_token', t); } catch (e) {} };
  BO.tokenClear = function () { try { sessionStorage.removeItem('bo_token'); sessionStorage.removeItem('bo_email'); } catch (e) {} };
  BO.api = function (method, path, body, token) {
    var h = { 'Accept': 'application/json' };
    if (body) h['Content-Type'] = 'application/json';
    if (token) h['Authorization'] = 'Bearer ' + token;
    return fetch(BO.API + path, { method: method, headers: h, credentials: 'omit', body: body ? JSON.stringify(body) : undefined })
      .then(function (r) {
        return r.json().catch(function () { return {}; }).then(function (d) { return { ok: r.ok, status: r.status, data: d }; });
      }, function () { return { ok: false, status: 0, data: { detail: 'Could not reach the server. Check your connection and try again.' } }; });
  };
  BO.err = function (res, fallback) {
    var d = res.data && res.data.detail;
    if (res.status === 429) return 'Too many attempts. Please wait a minute and try again.';
    if (Array.isArray(d)) return 'Please check the email and password you entered.';
    return (typeof d === 'string' && d) || fallback || 'Something went wrong. Please try again.';
  };
  BO.show = function (el, kind, text) { el.className = 'msg ' + kind; el.textContent = text; };
  BO.busy = function (btn, on, label) { btn.disabled = on; if (label) btn.textContent = on ? label : btn.dataset.label; };
  document.addEventListener('DOMContentLoaded', function () {
    var mb = $('.menu-btn'), ul = $('.nav ul');
    if (mb && ul) mb.addEventListener('click', function () {
      var o = ul.classList.toggle('open'); mb.setAttribute('aria-expanded', o);
    });
    document.querySelectorAll('[data-download]').forEach(function (a) {
      var u = BO['DOWNLOAD_' + a.dataset.download.toUpperCase()];
      if (u) a.href = u; else { a.removeAttribute('href'); a.setAttribute('aria-disabled', 'true'); a.classList.add('btn-ghost'); a.classList.remove('btn-primary'); a.textContent = 'Coming soon'; }
    });
    var tok = BO.tokenGet();
    document.querySelectorAll('[data-auth-link]').forEach(function (a) {
      if (tok) { a.href = 'account.html'; a.textContent = 'My account'; }
    });
    var y = $('#year'); if (y) y.textContent = new Date().getFullYear();
  });
})();
