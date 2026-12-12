// The rescue: a new build reaches an app whose page runs a build from before the update fix (2026-12-07).
// Loaded into the service worker vite-plugin-pwa makes (vite.config.ts, workbox importScripts).
//
// Why: on 2026-12-07 23:28 Bowen's iPad still ran the build of 12-06 17:12 (「进入游戏还是没有更新界面」), though
// the site had been at newer builds all day. That build's page tells a waiting new build to take over and then
// loads itself again after 4 s whether or not the take-over has happened (its src/update.ts). On the iPad the
// take-over is slow: the page loads the old program again, counts a try, and after two tries it never switches
// by itself. The fix (12-07 07:21) lives in the new page, which that iPad never loads. So the new build's worker
// does it: in its install it sees that the build in charge is from before the fix, and takes over by itself.
// And Bowen 23:42: 「我希望从主屏点开游戏的一瞬间，就触发游戏的更新，更新好了再到游戏的主界面」 - after such a
// take-over the open windows are loaded again at once, so the old page turns into the new build as soon as it is stored.
//
// Builds from the fix on are left alone: they wait, show the update screen and switch at a quiet moment, never mid-story.
// The mark of a fixed build: its program carries the text below (src/update.ts reads the page's own program with it).

var SAB_RESCUE_MARK = 'script[type=module][src]';

// The program file a start page names: <script type="module" crossorigin src="./assets/index-<hash>.js"> (null: none).
function sabRescueProgramOf(page) {
  var m = /<script\b[^>]*\btype="module"[^>]*\bsrc="([^"]+)"/.exec(page) || /<script\b[^>]*\bsrc="([^"]+)"[^>]*\btype="module"/.exec(page);
  return m ? m[1] : null;
}

// pages: the text of every start page (index.html) the store holds; programs: the text of each program file they
// name, from the store, by the name the page gives it (missing: not stored). True when a stored program lacks the
// mark. Not known - no page, no program stored - is false.
function sabRescueNeeded(pages, programs) {
  return pages.some(function (page) {
    var src = sabRescueProgramOf(page);
    var text = src ? programs[src] : undefined;
    return typeof text === 'string' && text.indexOf(SAB_RESCUE_MARK) < 0;
  });
}

// The store read for it: Workbox's precache of this scope (no store yet: a first install, nothing to do).
function sabRescueJudge() {
  var name = 'workbox-precache-v2-' + self.registration.scope;
  return caches.has(name).then(function (has) {
    if (!has) return false;
    return caches.open(name).then(function (store) {
      return store.keys().then(function (keys) {
        var starts = keys.filter(function (q) { return new URL(q.url).pathname.endsWith('/index.html'); });
        var programs = {};
        return Promise.all(starts.map(function (q) {
          return store.match(q).then(function (r) { return r ? r.text() : ''; }).then(function (page) {
            var src = sabRescueProgramOf(page);
            var path = src && new URL(src, q.url).pathname;
            var key = path && keys.find(function (k) { return new URL(k.url).pathname === path; });
            if (!key) return page;
            return store.match(key).then(function (r) { return r ? r.text() : undefined; }).then(function (t) { if (t !== undefined) programs[src] = t; return page; });
          });
        })).then(function (pages) { return sabRescueNeeded(pages, programs); });
      });
    });
  });
}

var sabRescued = false;   // this worker took over by itself (kept only while it runs: lost, the next launch is the new build anyway)

if (typeof self !== 'undefined' && self.registration) {
  self.addEventListener('install', function (event) {
    // Never fails or holds up the install: an error, or no answer within 5 s, is "leave it alone". Workbox's own
    // install goes on beside it, and still fails on a file that does not match its fingerprint (then nothing takes over).
    var judged = sabRescueJudge().catch(function () { return false; });
    var late = new Promise(function (done) { setTimeout(function () { done(false); }, 5000); });
    event.waitUntil(Promise.race([judged, late]).then(function (old) {
      if (!old) return;
      sabRescued = true;
      return self.skipWaiting();
    }).catch(function () {}));
  });

  self.addEventListener('activate', function (event) {
    if (!sabRescued) return;
    // Takes charge of the open windows, then loads each again under this build. (Not inside waitUntil: a window
    // loading again waits for this worker to be in charge, and this worker would wait for the window.)
    var claimed = self.clients.claim().catch(function () {});
    event.waitUntil(claimed);
    claimed.then(function () {
      return self.clients.matchAll({ type: 'window' });
    }).then(function (windows) {
      windows.forEach(function (w) {
        if (typeof w.navigate === 'function') w.navigate(w.url).catch(function () {});
      });
    }).catch(function () {});
  });
}
