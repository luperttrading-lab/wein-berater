/* Wein-Berater Service Worker — wein-berater-v5_82 */
const CACHE = "wein-berater-v5_82";
const ASSETS = [
  "./",
  "./index.html",
  "./manifest.json",
  "aromen/Akazie.png",
  "aromen/Ananas.png",
  "aromen/Anis.png",
  "aromen/Apfel.png",
  "aromen/Aprikose.png",
  "aromen/Asche.png",
  "aromen/Banane.png",
  "aromen/Bergamotte.png",
  "aromen/Bergkraeuter.png",
  "aromen/Bienenwachs.png",
  "aromen/Birne.png",
  "aromen/Bittermandel.png",
  "aromen/Bitterschokolade.png",
  "aromen/Bleistiftmine.png",
  "aromen/Blueten.png",
  "aromen/Bonbon.png",
  "aromen/Brioche.png",
  "aromen/Brombeere.png",
  "aromen/Brombeermarmelade.png",
  "aromen/Butter.png",
  "aromen/Cassis.png",
  "aromen/Cranberry.png",
  "aromen/Curry.png",
  "aromen/Erdbeere.png",
  "aromen/Eukalyptus.png",
  "aromen/Feige.png",
  "aromen/Fenchel.png",
  "aromen/Feuerstein.png",
  "aromen/Garrigue-Kraeuter.png",
  "aromen/Garrigue.png",
  "aromen/Geissblatt.png",
  "aromen/Gewuerz.png",
  "aromen/Gewuerze.png",
  "aromen/Granatapfel.png",
  "aromen/Grapefruit.png",
  "aromen/Graphit.png",
  "aromen/Gras.png",
  "aromen/Haselnuss.png",
  "aromen/Hefe.png",
  "aromen/Heu.png",
  "aromen/Himbeerbonbon.png",
  "aromen/Himbeere.png",
  "aromen/Holunder.png",
  "aromen/Holunderbluete.png",
  "aromen/Honig.png",
  "aromen/Honigmelone.png",
  "aromen/Huelsenfruechte.png",
  "aromen/Ingwer.png",
  "aromen/Jod.png",
  "aromen/Johannisbeere.png",
  "aromen/Kakao.png",
  "aromen/Kamille.png",
  "aromen/Kirsche.png",
  "aromen/Kraeuter.png",
  "aromen/Kraeuter_der_Provence.png",
  "aromen/Kraeutertee.png",
  "aromen/Lakritz.png",
  "aromen/Lanolin.png",
  "aromen/Lavendel.png",
  "aromen/Lebkuchengewuerz.png",
  "aromen/Leder.png",
  "aromen/Limette.png",
  "aromen/Litschi.png",
  "aromen/Mandel.png",
  "aromen/Mango.png",
  "aromen/Maracuja.png",
  "aromen/Mineral.png",
  "aromen/Minze.png",
  "aromen/Mirabelle.png",
  "aromen/Mokka.png",
  "aromen/Muskat.png",
  "aromen/Nelke.png",
  "aromen/Nuss.png",
  "aromen/Orangenbluete.png",
  "aromen/Orangenmarmelade.png",
  "aromen/Orangenzeste.png",
  "aromen/Paprika.png",
  "aromen/Pfeffer.png",
  "aromen/Pfirsich.png",
  "aromen/Pflaume.png",
  "aromen/Quitte.png",
  "aromen/Rauch.png",
  "aromen/Rhabarber.png",
  "aromen/Ribisel__Johannisbeere_.png",
  "aromen/Rose.png",
  "aromen/Rosenbluete.png",
  "aromen/Rosenblueten.png",
  "aromen/Rosine.png",
  "aromen/Rosmarin.png",
  "aromen/Salz.png",
  "aromen/Sauerkirsche.png",
  "aromen/Schokolade.png",
  "aromen/Schwarzkirsche.png",
  "aromen/Stachelbeere.png",
  "aromen/Stein.png",
  "aromen/Steinfrucht.png",
  "aromen/Steinobst.png",
  "aromen/Tabak.png",
  "aromen/Teer.png",
  "aromen/Toast.png",
  "aromen/Tomatenblatt.png",
  "aromen/Trueffel.png",
  "aromen/Vanille.png",
  "aromen/Veilchen.png",
  "aromen/Waldboden.png",
  "aromen/Walderdbeere.png",
  "aromen/Walnuss.png",
  "aromen/Wassermelone.png",
  "aromen/Weichsel.png",
  "aromen/Weintraube.png",
  "aromen/Wiesenblumen.png",
  "aromen/Wildaromen.png",
  "aromen/Zedernholz.png",
  "aromen/Zitrone.png",
  "aromen/Zitronencreme.png",
  "aromen/Zitrus.png",
  "aromen/dunkle_Kirsche.png",
  "aromen/erdige_Noten.png",
  "aromen/feuchter_Stein.png",
  "aromen/frisch_geschnittenes_Gras.png",
  "aromen/frische_Kraeuter.png",
  "aromen/frische_Traube.png",
  "aromen/gelber_Apfel.png",
  "aromen/getrocknete_Kraeuter.png",
  "aromen/gruene_Birne.png",
  "aromen/gruene_Kraeuter.png",
  "aromen/gruene_Mandel.png",
  "aromen/gruene_Paprika.png",
  "aromen/gruener_Apfel.png",
  "aromen/kandierte_Frucht.png",
  "aromen/mediterrane_Kraeuter.png",
  "aromen/nasse_Wolle.png",
  "aromen/reifer_Apfel.png",
  "aromen/rote_Beeren.png",
  "aromen/rote_Johannisbeere.png",
  "aromen/rote_Kirsche.png",
  "aromen/schwarzer_Pfeffer.png",
  "aromen/weisse_Blueten.png",
  "aromen/weisse_Kirsche.png",
  "aromen/weisser_Pfeffer.png",
  "aromen/weisser_Pfirsich.png"
];
/* Der Speicher gehört allen Apps unter derselben Adresse gemeinsam (auch dem Temperaturplaner):
   nur eigene alte Stände löschen. */
self.addEventListener("install", (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ASSETS.map((u) => new Request(u, { cache: "no-cache" })))).then(() => self.skipWaiting())); });
self.addEventListener("activate", (e) => { e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k.startsWith("wein-berater-") && k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });

self.addEventListener("fetch", (e) => {
  const req = e.request, url = new URL(req.url), pfad = url.pathname;
  if (req.method !== "GET" || url.origin !== self.location.origin) return;
  if (pfad.includes("/temperaturplaner/") || pfad.endsWith("/version.json")) return;   // eigene App bzw. immer frisch
  e.respondWith(/\.png$/.test(pfad) ? bild(req) : netzZuerst(e, req));
});

/* Bilder ändern sich nicht: Speicher zuerst. */
async function bild(req) {
  const hit = await caches.match(req);
  if (hit) return hit;
  const res = await fetch(req);
  if (res.ok) { const c = await caches.open(CACHE); await c.put(req, res.clone()); }
  return res;
}

/* Seite: Netz zuerst, damit neue Fassungen sofort ankommen. Ohne Netz oder nach 3 Sekunden
   Warten (schlechter Empfang, Weinkeller) springt der Speicher ein; das Netz füllt ihn dann im Hintergrund. */
function netzZuerst(e, req) {
  const netz = fetch(req.url, { cache: "no-cache", credentials: "same-origin" });
  e.waitUntil(netz.then((res) => { if (!res.ok) return; const kopie = res.clone(); return caches.open(CACHE).then((c) => c.put(req, kopie)); }).catch(() => {}));
  const speicher = () => caches.match(req).then((hit) => hit || (req.mode === "navigate" ? caches.match("./index.html") : undefined));
  return new Promise((ok, fehler) => {
    const uhr = setTimeout(() => speicher().then((hit) => { if (hit) ok(hit); }), 3000);
    netz.then((res) => { clearTimeout(uhr); ok(res); }, (err) => { clearTimeout(uhr); speicher().then((hit) => (hit ? ok(hit) : fehler(err))); });
  });
}
