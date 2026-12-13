// ─────────────────────────────────────────────────────────────
// OFFLINE HELPER (service worker)
// Lets the game work with no internet once it has been opened
// online. It always tries the internet first, so you get the
// newest version, and falls back to the saved copy when offline.
// It only runs on a real website (https), not from a folder.
// ─────────────────────────────────────────────────────────────

const CACHE = "bible-trivia";

// The list of Bible books (data/bible/books.js), read once at start
self.window = self;
try { importScripts("data/bible/books.js"); } catch (err) { self.BIBLE_BOOKS = []; }

const CORE = [
  "./", "index.html", "style.css", "manifest.json",
  "js/config.js", "js/bible.js", "js/game.js",
  "data/topics.js", "data/questions.js", "data/questions-jesus.js",
  "data/questions-topics.js", "data/questions-prophecy.js", "data/questions-genesis.js",
  "data/bible/books.js",
  "icons/icon.svg", "icons/icon-192.png", "icons/icon-512.png"
];

// Save the game's own files when the helper is first set up
self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});

// Then quietly save every book of the Bible in the background,
// so the reader works offline too
self.addEventListener("activate", e => {
  e.waitUntil(self.clients.claim());
  caches.open(CACHE).then(async c => {
    for (const b of self.BIBLE_BOOKS || []) {
      const url = `data/bible/BSB/${b.file}.js`;
      if (!(await c.match(url))) await c.add(url).catch(() => {});
    }
  });
});

// Internet first; the saved copy when offline
self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET" || new URL(req.url).origin !== location.origin) return;
  e.respondWith(
    fetch(req).then(res => {
      if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
      return res;
    }).catch(() => caches.match(req, { ignoreSearch: true }).then(r =>
      r || (req.mode === "navigate" ? caches.match("index.html") : Response.error())))
  );
});
