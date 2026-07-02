import { useEffect, useState, type DependencyList } from 'react'

export interface DataState<T> {
  data: T | null
  loading: boolean
  error: string | null
}

/**
 * Переиспользуемый хук загрузки данных. Здесь useEffect уместен — это синхронизация
 * с сетью, — но «правильный»: с флагом ignore против гонок и AbortController для отмены.
 *
 * Это «ручной фундамент». В реальном проде поверх этой идеи берут TanStack Query / RTK Query.
 */
export function useData<T>(
  fetcher: (signal: AbortSignal) => Promise<T>,
  deps: DependencyList,
): DataState<T> {
  const [state, setState] = useState<DataState<T>>({ data: null, loading: true, error: null })

  useEffect(() => {
    const controller = new AbortController()
    let ignore = false
    setState((s) => ({ ...s, loading: true, error: null }))

    fetcher(controller.signal)
      .then((data) => {
        if (!ignore) setState({ data, loading: false, error: null })
      })
      .catch((err: unknown) => {
        // Ответ устарел или запрос отменён — молча игнорируем.
        if (ignore || (err as Error).name === 'AbortError') return
        setState({ data: null, loading: false, error: (err as Error).message })
      })

    return () => {
      ignore = true
      controller.abort()
    }
    // deps передаются осознанно вызывающим кодом.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)

  return state
}
