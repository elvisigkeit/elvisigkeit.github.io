/* The 2018 CRA service worker is retired.
   This replacement clears its caches and unregisters itself, so the
   Athenaeum is served fresh from the network. It handles no fetches. */

self.addEventListener("install", function () {
  self.skipWaiting();
});

self.addEventListener("activate", function (event) {
  event.waitUntil(
    Promise.resolve()
      .then(function () {
        return caches.keys();
      })
      .then(function (keys) {
        return Promise.all(
          keys.map(function (key) {
            return caches.delete(key);
          })
        );
      })
      .catch(function () {})
      .then(function () {
        return self.registration.unregister();
      })
      .catch(function () {})
  );
});
