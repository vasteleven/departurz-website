/* Visitor counting for the public pages (not the client portal).
   1. Vercel Web Analytics: page views, visitors, top pages, where people came from, countries and devices. No cookies.
      Any link or button with data-track="label" also sends a "Tap" event (which button, on which page), so the
      dashboard's Events panel shows which buttons people tap.
   2. Google Analytics 4, for the paths people take and where they leave.
   Paste the Measurement ID from Google Analytics (Admin > Data streams > your web stream, it starts with G-) into GA_ID.
   While GA_ID is empty it doesn't load. Visitors whose browser sends Global Privacy Control are never tracked by it.
   The same data-track taps go to it as "link_click" events. */
(function(){
  "use strict";
  if (/^(localhost|127\.0\.0\.1)$/.test(location.hostname)) return;
  window.va = window.va || function(){ (window.vaq = window.vaq || []).push(arguments); };
  var v = document.createElement('script'); v.defer = true; v.src = '/_vercel/insights/script.js';
  document.head.appendChild(v);
  // moments the pages report themselves (a film watched to the end, a brand inquiry sent); Vercel keeps two details
  window.dzTrack = function(name, params){
    var d = {}, n = 0;
    for (var k in (params || {})) { if (n < 2) { d[k] = params[k]; n++; } }
    try { window.va('event', { name: name, data: d }); } catch (err) {}
  };
  document.addEventListener('click', function(e){
    var a = e.target.closest && e.target.closest('[data-track]');
    if (a) window.va('event', { name: 'Tap', data: { button: a.getAttribute('data-track'), page: location.pathname } });
  }, true);
})();
(function(){
  "use strict";
  var GA_ID = 'G-YKGNCP29EF';   // DEPARTURZ account > departurz.com property (departurzedits@gmail.com)
  window.dzTrack = window.dzTrack || function(){};
  if (!GA_ID || navigator.globalPrivacyControl === true) return;
  if (/^(localhost|127\.0\.0\.1)$/.test(location.hostname)) return;
  window.dataLayer = window.dataLayer || [];
  function gtag(){ window.dataLayer.push(arguments); }
  window.gtag = gtag;
  gtag('js', new Date());
  gtag('config', GA_ID, { anonymize_ip: true });
  var s = document.createElement('script');
  s.async = true; s.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(GA_ID);
  document.head.appendChild(s);
  var toVercel = window.dzTrack;
  window.dzTrack = function(name, params){ toVercel(name, params); try { gtag('event', name, params || {}); } catch (e) {} };
  document.addEventListener('click', function(e){
    var a = e.target.closest && e.target.closest('[data-track]');
    if (a) try { gtag('event', 'link_click', { link_label: a.getAttribute('data-track'), link_url: a.href || '', page: location.pathname }); } catch (err) {}
  }, true);
})();
