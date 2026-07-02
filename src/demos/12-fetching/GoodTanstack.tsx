import { useQuery } from '@tanstack/react-query'
import { searchProducts } from '../../lib/api'
import { ResultList } from './ResultList'

export default function GoodTanstack({ query }: { query: string }) {
  // ✅ Декларативно: ключ + функция. Кэш, дедупликация, статусы и отмена (signal) — из коробки.
  const { data, isFetching, error } = useQuery({
    queryKey: ['search', query],
    queryFn: ({ signal }) => searchProducts(query, signal),
    enabled: query.trim().length > 0,
  })

  if (error) return <p className="danger">Ошибка: {(error as Error).message}</p>
  if (isFetching && !data) return <p className="muted">Загрузка…</p>
  return <ResultList results={data ?? []} />
}
