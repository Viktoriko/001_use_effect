import { describe, it, expect } from 'vitest'
import { renderHook, waitFor } from '@testing-library/react'
import { useData } from './useData'

describe('useData — «правильный» useEffect для загрузки', () => {
  it('переходит из loading в данные', async () => {
    const { result } = renderHook(() => useData(() => Promise.resolve(42), []))

    expect(result.current.loading).toBe(true)
    await waitFor(() => expect(result.current.loading).toBe(false))
    expect(result.current.data).toBe(42)
    expect(result.current.error).toBeNull()
  })

  it('игнорирует устаревший ответ при смене deps (защита от гонки)', async () => {
    let resolveSlow!: (v: string) => void
    const slow = new Promise<string>((r) => {
      resolveSlow = r
    })
    const responses: Record<string, Promise<string>> = {
      A: slow, // «старый» медленный запрос
      B: Promise.resolve('B'), // «новый» быстрый запрос
    }

    const { result, rerender } = renderHook(
      ({ key }: { key: 'A' | 'B' }) => useData(() => responses[key], [key]),
      { initialProps: { key: 'A' as 'A' | 'B' } },
    )

    // Переключаемся на B, пока A ещё «в полёте».
    rerender({ key: 'B' })
    await waitFor(() => expect(result.current.data).toBe('B'))

    // Теперь поздно разрешаем A — он НЕ должен перезаписать B.
    resolveSlow('A')
    await Promise.resolve()
    await Promise.resolve()
    expect(result.current.data).toBe('B')
  })

  it('кладёт сообщение в error при провале', async () => {
    const { result } = renderHook(() =>
      useData(() => Promise.reject(new Error('сломалось')), []),
    )
    await waitFor(() => expect(result.current.error).toBe('сломалось'))
    expect(result.current.data).toBeNull()
  })
})
