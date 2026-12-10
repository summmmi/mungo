// 문서고 앱 껍데기 캐시 (빌드가 만든 파일). 노트 · 드라이브 요청은 손대지 않는다
const CACHE = "mungo-shell-mxhgnlll";
const FILES = ["./","./index.html","./manifest.webmanifest","./icon-192.png","./icon-512.png","./apple-touch-icon.png","./assets/index-B4OkFgyC.js","./assets/CanvasRenderer-DkZxdkx3.js","./assets/Filter-BHSu_aOE.js","./assets/RenderTargetSystem-CbWT5fYi.js","./assets/WebGLRenderer-4dmzKisu.js","./assets/WebGPURenderer-3pA4AGtr.js","./assets/browserAll-BzSmLNos.js","./assets/getTexelRangeRects-ni3JFOro.js","./assets/init-1zaehCs5.js","./assets/pdf-DN8nWwUW.js","./assets/pdf.worker.min-ujUoxYBo.js","./assets/tauri-computer-folder-qvOaWRN-.js","./assets/webworkerAll-CkfiOxc8.js","./assets/index-DS_boVxV.css","./assets/pdf.worker.min-CIqJB0yW.mjs"];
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
