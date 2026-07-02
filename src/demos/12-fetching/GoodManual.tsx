import { searchProducts } from '../../lib/api'
import { useData } from '../../hooks/useData'
import { ResultList } from './ResultList'

export default function GoodManual({ query }: { query: string }) {
  // ✅ Тот же useEffect, но спрятан в переиспользуемый хук с ignore + AbortController.
  const { data, loading, error } = useData((signal) => searchProducts(query, signal), [query])

  if (error) return <p className="danger">Ошибка: {error}</p>
  if (loading && !data) return <p className="muted">Загрузка…</p>
  return <ResultList results={data ?? []} />
}
