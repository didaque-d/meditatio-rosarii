self.addEventListener("install", (event) => {
  self.skipWaiting();
});

self.addEventListener("fetch", (event) => {
  // Deixa o navegador buscar os arquivos normalmente
  event.respondWith(fetch(event.request));
});
