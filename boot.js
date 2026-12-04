(function () {
  try {
    performance.mark('ekg:boot');
  } catch {}
  var KEY = 'ekg-journal';
  var MAX = 50;
  var REPEAT_MS = 60000;
  var GRACE_MS = 8000;
  var LONGEST_MS = 60000;
  var AGAIN_MS = 60000;
  var root = document.documentElement;
  var loaded = false;
  var acted = false;
  var watching = false;
  var asked = false;
  var reloading = false;

  function started() {
    return root.dataset.app === 'started';
  }

  function textOf(e) {
    if (e && typeof e.message === 'string' && e.message) return (e.name || 'Error') + ': ' + e.message;
    return String(e);
  }

  function note(kind, message) {
    try {
      var ev = new CustomEvent('ekg:journal', { cancelable: true, detail: { kind: kind, message: message } });
      if (!window.dispatchEvent(ev)) return;
    } catch {}
    try {
      var list = JSON.parse(localStorage.getItem(KEY) || '[]');
      if (!Array.isArray(list)) list = [];
      var where = location.hash.slice(1) || '';
      var now = Date.now();
      var last = list[list.length - 1];
      if (last && last.kind === kind && last.message === message && (last.where || '') === where && now - last.at < REPEAT_MS) {
        last.count = (last.count || 1) + 1;
      } else {
        var entry = { at: now, kind: kind, message: String(message).slice(0, 300) };
        if (where) entry.where = where;
        if (root.dataset.build) entry.build = root.dataset.build;
        list.push(entry);
      }
      localStorage.setItem(KEY, JSON.stringify(list.slice(-MAX)));
    } catch {}
  }

  window.addEventListener(
    'error',
    function (e) {
      if (root.dataset.app) return;
      var t = e.target;
      if (t && t !== window && t.tagName) {
        note('error', 'Could not load ' + (t.src || t.href || t.tagName));
        return;
      }
      note('error', e.error ? textOf(e.error) : String(e.message || 'Error'));
    },
    true,
  );

  window.addEventListener('unhandledrejection', function (e) {
    if (root.dataset.app) return;
    note('promise', textOf(e.reason));
  });

  function showCard() {
    if (!document.body || document.getElementById('boot-card')) return;
    var card = document.createElement('div');
    card.id = 'boot-card';
    card.setAttribute('role', 'alert');
    card.style.cssText =
      'position:fixed;left:50%;top:50%;transform:translate(-50%,-50%);box-sizing:border-box;width:min(440px,86vw);padding:26px 28px;border-radius:20px;background:#fff;box-shadow:0 8px 28px rgba(70,50,30,.18);color:#3b3024;font:17px/1.45 -apple-system,system-ui,sans-serif;text-align:center;z-index:2147483647';
    var title = document.createElement('div');
    title.style.cssText = 'font-size:21px;font-weight:700;margin-bottom:10px';
    title.textContent = 'The games did not start';
    var text = document.createElement('div');
    text.textContent = 'The app is looking for a fixed version and opens it by itself when it is ready. If this stays, close the app and open it again.';
    var again = document.createElement('button');
    again.type = 'button';
    again.textContent = 'Try again';
    again.style.cssText = 'margin-top:18px;padding:12px 26px;border:0;border-radius:14px;background:#3f8f4f;color:#fff;font:inherit;font-weight:700';
    again.addEventListener('click', function () {
      location.reload();
    });
    card.appendChild(title);
    card.appendChild(text);
    card.appendChild(again);
    document.body.appendChild(card);
  }

  function takeOver(worker) {
    if (!worker || started()) return;
    asked = true;
    worker.postMessage({ type: 'cbn:skipWaiting' });
  }

  function follow(worker) {
    if (!worker) return;
    worker.addEventListener('statechange', function () {
      if (worker.state === 'installed') takeOver(worker);
    });
  }

  function onTakeover() {
    if (!asked || reloading || started()) return;
    reloading = true;
    location.reload();
  }

  function checkForUpdate() {
    var sw = navigator.serviceWorker;
    if (!sw || !sw.getRegistration) return;
    sw.getRegistration()
      .then(function (reg) {
        if (!reg || started()) return;
        if (!watching) {
          watching = true;
          reg.addEventListener('updatefound', function () {
            follow(reg.installing);
          });
          sw.addEventListener('controllerchange', onTakeover);
        }
        takeOver(reg.waiting);
        follow(reg.installing);
        return reg.update().then(function () {
          takeOver(reg.waiting);
          follow(reg.installing);
        });
      })
      .catch(function () {});
  }

  function act() {
    if (started()) return;
    if (!acted) {
      acted = true;
      var why = !loaded ? 'its code did not finish loading' : root.dataset.app === 'loaded' ? 'it loaded but showed no screen' : 'its code stopped while starting';
      note('start', 'The app did not start: ' + why);
      showCard();
      setInterval(function () {
        if (!started()) checkForUpdate();
      }, AGAIN_MS);
      document.addEventListener('visibilitychange', function () {
        if (document.visibilityState === 'visible' && !started()) checkForUpdate();
      });
    }
    checkForUpdate();
  }

  document.addEventListener('DOMContentLoaded', function () {
    loaded = true;
    setTimeout(act, GRACE_MS);
  });
  setTimeout(function () {
    if (!loaded) act();
  }, LONGEST_MS);
})();
