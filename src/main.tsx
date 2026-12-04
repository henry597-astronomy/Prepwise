import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { seedDemoData } from '@/db/schema';
import App from '@/app/App';
import styles from '@/styles.css?inline';

const styleElement = document.createElement('style');
styleElement.setAttribute('data-prepwise-styles', 'inline');
styleElement.textContent = styles;
document.head.appendChild(styleElement);

const CACHE_RESET_KEY = 'prepwise-style-cache-reset-v2';

async function clearLegacyAppCache() {
  if (localStorage.getItem(CACHE_RESET_KEY)) return;
  const registrations = 'serviceWorker' in navigator ? await navigator.serviceWorker.getRegistrations() : [];
  await Promise.all(registrations.map((registration) => registration.unregister()));
  if ('caches' in window) {
    const cacheNames = await caches.keys();
    await Promise.all(cacheNames.map((cacheName) => caches.delete(cacheName)));
  }
  localStorage.setItem(CACHE_RESET_KEY, 'done');
  if (registrations.length) window.location.reload();
}

void clearLegacyAppCache();
void seedDemoData();

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
