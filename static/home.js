/* ============================================================
   The Athenaeum — small behaviours, no dependencies.
   ============================================================ */

(function () {
  "use strict";

  /* 1. Retire the old CRA service worker so returning visitors get
        the new shelves instead of the cached 2018 home page. */
  if ("serviceWorker" in navigator) {
    navigator.serviceWorker
      .getRegistrations()
      .then(function (registrations) {
        if (!registrations.length) return;

        Promise.all(
          registrations.map(function (registration) {
            return registration.unregister();
          })
        )
          .then(function () {
            if (!("caches" in window)) return null;
            return caches.keys().then(function (keys) {
              return Promise.all(
                keys.map(function (key) {
                  return caches.delete(key);
                })
              );
            });
          })
          .then(function () {
            var flag = "athenaeum-cache-cleared";
            if (sessionStorage.getItem(flag)) return;
            sessionStorage.setItem(flag, "1");
            window.location.reload();
          })
          .catch(function () {
            /* A stubborn cache should never break the page. */
          });
      })
      .catch(function () {
        /* Ignore: not all browsers allow SW inspection. */
      });
  }

  /* 2. Gentle reveal as the reader moves down the page. */
  var revelables = document.querySelectorAll("[data-reveal]");

  if ("IntersectionObserver" in window) {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );

    revelables.forEach(function (element) {
      observer.observe(element);
    });
  } else {
    revelables.forEach(function (element) {
      element.classList.add("is-visible");
    });
  }

  /* 3. Keep the colophon honest. */
  document.querySelectorAll("[data-year]").forEach(function (element) {
    element.textContent = String(new Date().getFullYear());
  });
})();
