// سهم: يعرض إشعارات الطلبات والتطبيق مقفل. ما يخزن أي بيانات
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));
self.addEventListener("push", (e) => {
  let d = {};
  try { d = e.data.json(); } catch {}
  e.waitUntil(self.registration.showNotification(d.title || "سهم", {
    body: d.body || "فيه تحديث على طلبك. افتح سهم.", icon: "icon.png", badge: "icon.png",
    dir: "rtl", lang: "ar", tag: d.tag || "sahm-order", renotify: true
  }));
});
self.addEventListener("notificationclick", (e) => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: "window", includeUncontrolled: true }).then((list) => {
    const w = list.find((c) => c.url.startsWith(self.registration.scope));
    return w ? w.focus() : self.clients.openWindow(self.registration.scope);
  }));
});
