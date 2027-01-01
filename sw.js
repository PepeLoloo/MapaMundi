// MapaMundi sin conexión: guarda el juego entero; con conexión siempre usa la versión más reciente.
const CACHE = 'mapamundi-v1';
const FILES = [
 "./",
 "./capital-atlas/app.js",
 "./capital-atlas/cities.js",
 "./capital-atlas/data/countries.json",
 "./capital-atlas/data/map-high.json",
 "./capital-atlas/data/map-low.json",
 "./capital-atlas/data/map-mid.json",
 "./capital-atlas/data/map-xlow.json",
 "./capital-atlas/data/seas.json",
 "./capital-atlas/data/water-high.json",
 "./capital-atlas/data/water-low.json",
 "./capital-atlas/geo.js",
 "./capital-atlas/globe.js",
 "./capital-atlas/lang/es.json",
 "./capital-atlas/subjects.js",
 "./capital-atlas/text.js",
 "./capital-atlas/waters.js",
 "./favicon.svg",
 "./flag-atlas/flags.js",
 "./fonts/outfit-latin-ext-wght-normal.woff2",
 "./fonts/outfit-latin-wght-normal.woff2",
 "./fonts/space-grotesk-latin-ext-wght-normal.woff2",
 "./fonts/space-grotesk-latin-wght-normal.woff2",
 "./icons/icon-180.png",
 "./icons/icon-192.png",
 "./icons/icon-512.png",
 "./index.html",
 "./js/language.js",
 "./js/progress.js",
 "./js/sound.js",
 "./manifest.webmanifest",
 "./nx.css",
 "./shell/hold.js",
 "./shell/lang/es.json",
 "./shell/shell.js",
 "./shell/spacing.js",
 "./shell/speech.js",
 "./shell/text.js"
];
self.addEventListener('install', (e) => {
	e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
	e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k.startsWith('mapamundi-') && k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
	const req = e.request;
	if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
	e.respondWith(
		fetch(req).then((res) => {
			if (res.ok) {
				const copy = res.clone();
				e.waitUntil(caches.open(CACHE).then((c) => c.put(req, copy)));
			}
			return res;
		}).catch(() => caches.match(req, { ignoreSearch: true }).then((hit) => hit || Response.error()))
	);
});
