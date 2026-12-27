// Dr. Dersh POS — Service Worker (Caching + Background Web Push Notifications)
const CACHE_NAME = "dr-dersh-pos-v2";
const APP_SHELL = [
  "./admin.html",
  "./menu-data.js",
  "./manifest-pos.json",
  "./assets/dr-dersh-logo.png",
  "./assets/pos-icon-192.png",
  "./assets/pos-icon-512.png"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(APP_SHELL)).catch(() => {})
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

// Network-first fetch strategy (skip Supabase API calls)
self.addEventListener("fetch", (event) => {
  const url = event.request.url;
  if (event.request.method !== "GET" || url.includes("supabase.co")) {
    return;
  }
  event.respondWith(
    fetch(event.request)
      .then((res) => {
        if (res && res.ok) {
          const clone = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone)).catch(() => {});
        }
        return res;
      })
      .catch(() => caches.match(event.request))
  );
});

// Background Web Push listener — fires even when the tab/app is completely closed!
self.addEventListener("push", (event) => {
  let payload = {
    title: "🍔 طلب جديد — دكتور درش",
    body: "وصل طلب جديد للمطعم، اضغط لعرض التفاصيل.",
    icon: "./assets/pos-icon-192.png",
    badge: "./assets/pos-icon-192.png",
    tag: "dr-dersh-new-order",
    url: "./admin.html"
  };

  if (event.data) {
    try {
      const parsed = event.data.json();
      payload = { ...payload, ...parsed };
    } catch {
      const txt = event.data.text();
      if (txt) payload.body = txt;
    }
  }

  const options = {
    body: payload.body,
    icon: payload.icon || "./assets/pos-icon-192.png",
    badge: payload.badge || "./assets/pos-icon-192.png",
    tag: payload.tag || "dr-dersh-new-order",
    renotify: true,
    requireInteraction: true,
    vibrate: [250, 120, 250, 120, 350],
    dir: "rtl",
    lang: "ar",
    data: {
      url: payload.url || "./admin.html",
      orderCode: payload.orderCode || null
    }
  };

  event.waitUntil(self.registration.showNotification(payload.title, options));
});

// Clicking a notification focuses the existing orders page or opens it
self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  const targetRel = (event.notification.data && event.notification.data.url) || "./admin.html";
  const targetUrl = new URL(targetRel, self.registration.scope).href;

  event.waitUntil(
    self.clients.matchAll({ type: "window", includeUncontrolled: true }).then((windowClients) => {
      // Focus an already open cashier tab if found
      for (const client of windowClients) {
        if (client.url.includes("admin.html") && "focus" in client) {
          client.postMessage({
            type: "OPEN_ORDER_FROM_PUSH",
            orderCode: event.notification.data?.orderCode || null
          });
          return client.focus();
        }
      }
      // Otherwise open a new window/tab directly to the orders page
      if (self.clients.openWindow) {
        return self.clients.openWindow(targetUrl);
      }
    })
  );
});
