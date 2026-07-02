import { useSyncExternalStore } from 'react'

function subscribe(callback: () => void): () => void {
  window.addEventListener('online', callback)
  window.addEventListener('offline', callback)
  return () => {
    window.removeEventListener('online', callback)
    window.removeEventListener('offline', callback)
  }
}

/**
 * Подписка на онлайн-статус браузера через специализированный хук.
 * `useSyncExternalStore` сам управляет подпиской/отпиской и корректно работает
 * с конкурентным рендером и SSR — в отличие от ручного useEffect.
 */
export function useOnlineStatus(): boolean {
  return useSyncExternalStore(
    subscribe,
    () => navigator.onLine,
    () => true, // снимок на сервере: считаем, что онлайн
  )
}
