import { Callout } from '../../components/Callout'

let goodInitRuns = 0
let didInit = false

/** Однократная инициализация: guard-флаг гарантирует один запуск за загрузку. */
function initAppOnce(): void {
  if (didInit) return
  didInit = true
  goodInitRuns += 1
  // здесь могли быть: чтение localStorage, проверка токена, аналитика…
}

// Вызов на уровне модуля — выполнится один раз, когда модуль впервые загрузится.
initAppOnce()

export default function Good() {
  return (
    <div className="stack">
      <div className="box">Инициализация выполнялась раз: <strong>{goodInitRuns}</strong></div>
      <Callout kind="good" title="Один раз за загрузку">
        Логика инициализации вынесена из компонента: guard-флаг или код на уровне модуля
        срабатывают ровно один раз, независимо от StrictMode и повторных монтирований.
      </Callout>
    </div>
  )
}
