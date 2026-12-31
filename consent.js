// Evästesuostumus: Google Analytics ladataan vasta, kun kävijä on painanut "Hyväksy".
// Kaikki sivut käyttävät tätä tiedostoa. Älä lisää gtag-koodia suoraan sivuille.
(function () {
  var ID = 'G-Y3RRN6KZFE', KEY = 'cb-consent', loaded = false;

  function get() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function save(v) {
    try { if (v) localStorage.setItem(KEY, v); else localStorage.removeItem(KEY); } catch (e) {}
  }

  function start() {
    window['ga-disable-' + ID] = false;
    if (loaded) return;
    loaded = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    // Suostumus koskee vain kävijäseurantaa, ei mainontaa
    window.gtag('consent', 'default', {
      analytics_storage: 'granted', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied'
    });
    window.gtag('js', new Date());
    // Tietosuojasivu lupaa, ettei tietoja käytetä mainontaan
    window.gtag('config', ID, { allow_google_signals: false, allow_ad_personalization_signals: false });
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + ID;
    document.head.appendChild(s);
  }

  function stop() {
    window['ga-disable-' + ID] = true;
    var host = location.hostname, root = host.replace(/^www\./, '');
    document.cookie.split(';').forEach(function (c) {
      var name = c.split('=')[0].trim();
      if (!/^(_ga|_gid|_gat|_gcl)/.test(name)) return;
      ['', ';domain=' + host, ';domain=.' + root].forEach(function (d) {
        document.cookie = name + '=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/' + d;
      });
    });
  }

  window.cbConsent = {
    get: get,
    accept: function () { save('accepted'); start(); },
    reject: function () { save('rejected'); stop(); },
    reset: function () { save(null); stop(); }
  };

  if (get() === 'accepted') start(); else stop();
})();
