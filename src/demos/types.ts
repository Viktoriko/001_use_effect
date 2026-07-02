import type { ComponentType } from 'react'

/** Одна демо-страница: метаданные + сам компонент (пара ❌/✅). */
export interface DemoEntry {
  /** slug для хеш-роутинга, напр. '01-derived-state' */
  id: string
  /** номер для отображения, напр. '01' */
  num: string
  /** группа-блок, напр. 'Часть I. Не храните то, что можно вычислить' */
  group: string
  /** заголовок демо */
  title: string
  /** короткое описание боли (выводится в callout) */
  pain: string
  Component: ComponentType
}
