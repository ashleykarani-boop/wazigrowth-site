/* Analytics and ad pixels, loaded only after the visitor accepts cookies.
   IDs come from config.js. With no IDs set, this file does nothing and shows no banner.
   Other scripts report conversions with window.wgTrack('lead' | 'book_call' | 'email_click'). */
(function () {
  'use strict';

  var C = window.WG_CONFIG || {};
  var KEY = 'wg-consent';
  var any = !!(C.ga4 || C.googleAds || C.metaPixel || C.tiktokPixel);
  var loaded = false;

  function stored() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function store(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }
  function addScript(src) { var s = document.createElement('script'); s.async = true; s.src = src; document.head.appendChild(s); }

  function loadGoogle() {
    var first = C.ga4 || C.googleAds;
    if (!first) return;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('consent', 'default', { ad_storage: 'granted', analytics_storage: 'granted', ad_user_data: 'granted', ad_personalization: 'granted' });
    window.gtag('js', new Date());
    if (C.ga4) window.gtag('config', C.ga4);
    if (C.googleAds) window.gtag('config', C.googleAds);
    addScript('https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(first));
  }

  function loadMeta() {
    if (!C.metaPixel) return;
    /* Meta Pixel base code */
    !function (f, b, e, v, n, t, s) {
      if (f.fbq) return; n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); };
      if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = '2.0'; n.queue = [];
      t = b.createElement(e); t.async = !0; t.src = v; s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s);
    }(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');
    window.fbq('init', C.metaPixel);
    window.fbq('track', 'PageView');
  }

  function loadTikTok() {
    if (!C.tiktokPixel) return;
    /* TikTok Pixel base code */
    !function (w, d, t) {
      w.TiktokAnalyticsObject = t; var ttq = w[t] = w[t] || [];
      ttq.methods = ['page', 'track', 'identify', 'instances', 'debug', 'on', 'off', 'once', 'ready', 'alias', 'group', 'enableCookie', 'disableCookie', 'holdConsent', 'revokeConsent', 'grantConsent'];
      ttq.setAndDefer = function (o, m) { o[m] = function () { o.push([m].concat(Array.prototype.slice.call(arguments, 0))); }; };
      for (var i = 0; i < ttq.methods.length; i++) ttq.setAndDefer(ttq, ttq.methods[i]);
      ttq.instance = function (id) { var e = ttq._i[id] || []; for (var n = 0; n < ttq.methods.length; n++) ttq.setAndDefer(e, ttq.methods[n]); return e; };
      ttq.load = function (e, n) {
        var r = 'https://analytics.tiktok.com/i18n/pixel/events.js';
        ttq._i = ttq._i || {}; ttq._i[e] = []; ttq._i[e]._u = r; ttq._t = ttq._t || {}; ttq._t[e] = +new Date(); ttq._o = ttq._o || {}; ttq._o[e] = n || {};
        var s = d.createElement('script'); s.type = 'text/javascript'; s.async = !0; s.src = r + '?sdkid=' + e + '&lib=' + t;
        var a = d.getElementsByTagName('script')[0]; a.parentNode.insertBefore(s, a);
      };
      ttq.load(C.tiktokPixel); ttq.page();
    }(window, document, 'ttq');
  }

  function loadAll() {
    if (loaded || !any) return;
    loaded = true;
    loadGoogle(); loadMeta(); loadTikTok();
  }

  // Conversions. Dropped silently when the visitor has not accepted.
  var EVENTS = {
    lead: { ga: 'generate_lead', meta: 'Lead', tt: 'SubmitForm', ads: true },
    book_call: { ga: 'book_call', meta: 'Schedule', tt: 'Contact' },
    email_click: { ga: 'email_click', meta: 'Contact', tt: 'Contact' },
    sample_audit: { ga: 'open_sample_audit', meta: 'ViewContent', tt: 'ViewContent' }
  };
  window.wgTrack = function (name, params) {
    var ev = EVENTS[name];
    if (!ev || !loaded) return;
    params = params || {};
    if (window.gtag) {
      if (C.ga4) window.gtag('event', ev.ga, params);
      if (ev.ads && C.googleAds && C.googleAdsLeadLabel) window.gtag('event', 'conversion', { send_to: C.googleAds + '/' + C.googleAdsLeadLabel });
    }
    if (window.fbq) window.fbq('track', ev.meta);
    if (window.ttq) window.ttq.track(ev.tt);
  };

  // Booking and email links anywhere on the page.
  document.addEventListener('click', function (e) {
    var a = e.target.closest ? e.target.closest('a[href]') : null;
    if (!a) return;
    var h = a.getAttribute('href') || '';
    if (h.indexOf('calendar.app.google') !== -1) window.wgTrack('book_call');
    else if (h.indexOf('mailto:') === 0) window.wgTrack('email_click');
    else if (h.indexOf('wazigrowth-app.netlify.app') !== -1) window.wgTrack('sample_audit');
  });

  // ---------- consent banner ----------
  var banner;
  function hideBanner() { if (banner) { banner.remove(); banner = null; } }
  function choose(v) {
    store(v); hideBanner();
    if (v === 'granted') loadAll();
    else if (loaded) location.reload(); // withdrawing consent: reload so nothing keeps running
  }
  function bannerText() {
    var ads = [];
    if (C.googleAds) ads.push('Google');
    if (C.metaPixel) ads.push('Meta');
    if (C.tiktokPixel) ads.push('TikTok');
    var list = ads.length > 1 ? ads.slice(0, -1).join(', ') + ' and ' + ads[ads.length - 1] : ads[0];
    if (C.ga4 && ads.length) return 'We use cookies for analytics and to measure our ads on ' + list + '.';
    if (ads.length) return 'We use cookies to measure our ads on ' + list + '.';
    return 'We use Google Analytics cookies to understand how visitors use this site.';
  }
  function showBanner() {
    if (banner || !any) return;
    banner = document.createElement('div');
    banner.className = 'consent';
    banner.setAttribute('role', 'dialog');
    banner.setAttribute('aria-label', 'Cookie choices');
    banner.innerHTML =
      '<p>' + bannerText() + ' They load only if you accept. ' +
      '<a href="privacy.html">Privacy notice</a></p>' +
      '<div class="consent-acts"><button type="button" class="btn btn-outline btn-sm" data-consent="denied">Reject</button>' +
      '<button type="button" class="btn btn-dark btn-sm" data-consent="granted">Accept</button></div>';
    document.body.appendChild(banner);
  }
  document.addEventListener('click', function (e) {
    var t = e.target.closest ? e.target.closest('[data-consent],[data-consent-open]') : null;
    if (!t) return;
    if (t.hasAttribute('data-consent-open')) { e.preventDefault(); showBanner(); return; }
    choose(t.getAttribute('data-consent'));
  });

  var choice = stored();
  if (choice === 'granted') loadAll();
  else if (choice !== 'denied') {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', showBanner);
    else showBanner();
  }
})();
