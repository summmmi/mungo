// 문서고 앱 껍데기 캐시 (빌드가 만든 파일). 노트 · 드라이브 요청은 손대지 않는다
const CACHE = "mungo-shell-mxhwo5r1";
const FILES = ["./","./index.html","./manifest.webmanifest","./mungo-192.png","./mungo-512.png","./apple-touch-icon.png","./assets/index-DufUAn2P.js","./assets/CanvasRenderer-CXSHURYf.js","./assets/Filter-CrkcN5FI.js","./assets/RenderTargetSystem-nSoHmxUy.js","./assets/WebGLRenderer-CT4Ws94R.js","./assets/WebGPURenderer-CpYS63FD.js","./assets/browserAll-Cstb9fDO.js","./assets/getTexelRangeRects-BJFcqqzd.js","./assets/init-BXrVyEHc.js","./assets/pdf-DN8nWwUW.js","./assets/pdf.worker.min-ujUoxYBo.js","./assets/tauri-computer-folder-nFUF3pa-.js","./assets/webworkerAll-C8dTxn2v.js","./assets/index-BbF7QLtv.css","./assets/pdf.worker.min-CIqJB0yW.mjs"];
self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith("mungo-shell-") && k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()),
  );
});
self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET" || new URL(req.url).origin !== location.origin) return;
  if (req.mode === "navigate") {
    // 새 버전을 먼저, 오프라인이면 캐시한 index.html
    e.respondWith(fetch(req).catch(() => caches.match("./index.html", { ignoreSearch: true })));
    return;
  }
  // 글꼴 조각처럼 처음엔 안 담은 것: 쓸 때 받아서 담는다
  e.respondWith(
    caches.match(req).then(
      (hit) =>
        hit ||
        fetch(req).then((res) => {
          if (res.ok && new URL(req.url).pathname.includes("/assets/")) {
            const copy = res.clone();
            void caches.open(CACHE).then((c) => c.put(req, copy));
          }
          return res;
        }),
    ),
  );
});
