import { Workbox } from 'https://storage.googleapis.com/workbox-cdn/releases/7.0.0/workbox-window.prod.mjs';

function registerSW(swUrl) {
  if (!('serviceWorker' in navigator)) return;
  const wb = new Workbox(swUrl);
  wb.addEventListener('waiting', () => {
    wb.messageSW({ type: 'SKIP_WAITING' });
  });
  wb.addEventListener('controlling', () => {
    window.location.reload();
  });
  wb.register().catch(() => {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  });
}

if ('serviceWorker' in navigator) {
  fetch('./version.json?t=' + Date.now())
    .then((r) => r.json())
    .then((data) => registerSW('./sw.js?v=' + data.version))
    .catch(() => registerSW('./sw.js'));
}
