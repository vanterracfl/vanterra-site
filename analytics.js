// Google Analytics 4 + Meta Pixel for every page, plus conversion events:
//   call_click   - any tel: link is clicked
//   text_click   - any sms: link is clicked
//   generate_lead (GA4) / Lead (Meta) - the estimate form is sent successfully (fired from estimate-form.js)
(function () {
  // ===================================================================
  // PLACEHOLDER: replace G-XXXXXXXXXX with your real GA4 measurement ID
  // (Google Analytics > Admin > Data streams > your web stream).
  // GA4 stays switched off until the placeholder is replaced.
  // ===================================================================
  var GA4_ID = 'G-XXXXXXXXXX';
  var META_PIXEL_ID = '2361432367955292';

  // Google Analytics 4
  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
  if (!/X{6}/.test(GA4_ID)) {
    var g = document.createElement('script');
    g.async = true;
    g.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA4_ID;
    document.head.appendChild(g);
    window.gtag('js', new Date());
    window.gtag('config', GA4_ID);
  }

  // Meta Pixel (standard base code)
  !function (f, b, e, v, n, t, s) {
    if (f.fbq) return; n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); };
    if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = '2.0'; n.queue = [];
    t = b.createElement(e); t.async = !0; t.src = v; s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s);
  }(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');
  window.fbq('init', META_PIXEL_ID);
  window.fbq('track', 'PageView');

  // Sends one conversion to both GA4 and Meta. metaStandard = a Meta standard event name (e.g. 'Lead'), else a custom event is used.
  window.agTrack = function (name, params, metaStandard) {
    params = params || {};
    try { window.gtag('event', name, params); } catch (e) {}
    try {
      if (metaStandard) window.fbq('track', metaStandard, params);
      else window.fbq('trackCustom', name, params);
    } catch (e) {}
  };

  // Call and text link clicks, anywhere on the site (including links added later by scripts).
  document.addEventListener('click', function (e) {
    var a = e.target && e.target.closest ? e.target.closest('a[href]') : null;
    if (!a) return;
    var href = (a.getAttribute('href') || '').toLowerCase();
    var params = { link_url: a.getAttribute('href'), link_text: (a.textContent || '').trim().slice(0, 100), page_path: location.pathname };
    if (href.indexOf('tel:') === 0) window.agTrack('call_click', params);
    else if (href.indexOf('sms:') === 0) window.agTrack('text_click', params);
  }, true);
})();
