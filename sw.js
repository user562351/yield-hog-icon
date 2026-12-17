// Nötig, damit der Browser die Seite als App anbietet, und für die Handy-Meldungen (Web-Push).
// Es wird nichts zwischengespeichert.
self.addEventListener("fetch", () => {});

self.addEventListener("push", (event) => {
  let daten = {};
  try { daten = event.data ? event.data.json() : {}; } catch (e) { daten = {body: event.data ? event.data.text() : ""}; }
  const titel = daten.title || "Yield Hog";
  event.waitUntil(self.registration.showNotification(titel, {
    body: daten.body || "",
    icon: "icon-192.png",
    badge: "badge-96.png",
    tag: daten.tag || "yield-hog",
    data: {url: "./?app=1"},
  }));
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  const ziel = new URL((event.notification.data && event.notification.data.url) || "./?app=1", self.registration.scope).href;
  event.waitUntil(clients.matchAll({type: "window", includeUncontrolled: true}).then((fenster) => {
    for (const f of fenster) { if ("focus" in f) return f.focus(); }
    return clients.openWindow(ziel);
  }));
});
