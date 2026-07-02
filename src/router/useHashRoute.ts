import { useSyncExternalStore } from 'react'

/**
 * Крошечный хеш-роутер.
 *
 * Обратите внимание: подписку на внешний источник (событие `hashchange` у window)
 * мы делаем через `useSyncExternalStore`, а НЕ через `useEffect` + `useState`.
 * Это ровно тот случай из демо «10 — Подписка на внешний store»: для подписок
 * на внешние хранилища есть специальный хук, и он надёжнее ручного эффекта.
 */
function subscribe(callback: () => void): () => void {
  window.addEventListener('hashchange', callback)
  return () => window.removeEventListener('hashchange', callback)
}

function getSnapshot(): string {
  // '#/01-derived-state' -> '01-derived-state'; '' / '#' -> ''
  return window.location.hash.replace(/^#\/?/, '')
}

export function useHashRoute(): string {
  return useSyncExternalStore(subscribe, getSnapshot, () => '')
}

export function navigate(id: string): void {
  window.location.hash = id ? `#/${id}` : '#/'
}
