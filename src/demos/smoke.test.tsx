import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest'
import { render, cleanup } from '@testing-library/react'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import type { ComponentType } from 'react'
import { demos } from './registry'

// Замораживаем ТОЛЬКО таймеры (не performance.now и не Date): фейковый API не
// «выстрелит», асинхронных обновлений нет — проверяем сам факт монтирования.
// performance.now оставляем настоящим, иначе busy-wait в демо 02 зациклится.
beforeEach(() =>
  vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'] }),
)
afterEach(() => {
  cleanup()
  vi.useRealTimers()
})

function renderDemo(Component: ComponentType) {
  const client = new QueryClient({ defaultOptions: { queries: { retry: false } } })
  return render(
    <QueryClientProvider client={client}>
      <Component />
    </QueryClientProvider>,
  )
}

describe('Смоук: каждое демо монтируется без ошибок', () => {
  for (const demo of demos) {
    it(`${demo.num} — ${demo.title}`, () => {
      expect(() => renderDemo(demo.Component)).not.toThrow()
    })
  }
})
