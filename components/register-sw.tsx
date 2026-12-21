'use client';
import { useEffect } from 'react';

export function RegisterSW() {
  useEffect(() => {
    if (!('serviceWorker' in navigator)) return;

    let refreshing = false;

    // Iyo SW nshya yafashe control, subiza page (auto-update)
    navigator.serviceWorker.addEventListener('controllerchange', () => {
      if (!refreshing) {
        refreshing = true;
        window.location.reload();
      }
    });

    navigator.serviceWorker
      .register('/sw.js', { updateViaCache: 'none' })
      .then((reg) => {
        // Reba update buri minota 5
        setInterval(() => reg.update(), 5 * 60 * 1000);
        reg.update();
      })
      .catch(() => {});
  }, []);

  return null;
}
