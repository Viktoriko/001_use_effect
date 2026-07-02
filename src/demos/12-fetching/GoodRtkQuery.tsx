import { Provider } from 'react-redux'
import { store } from '../../lib/store/store'
import { useSearchQuery } from '../../lib/store/searchApi'
import { ResultList } from './ResultList'

function Inner({ query }: { query: string }) {
  // ✅ Сгенерированный хук: кэш в Redux-сторе, статусы, дедупликация.
  const { data, isFetching, error } = useSearchQuery(query, { skip: query.trim().length === 0 })

  if (error) return <p className="danger">Ошибка запроса</p>
  if (isFetching && !data) return <p className="muted">Загрузка…</p>
  return <ResultList results={data ?? []} />
}

export default function GoodRtkQuery({ query }: { query: string }) {
  // Локальный Provider: store RTK Query нужен только этой панели.
  return (
    <Provider store={store}>
      <Inner query={query} />
    </Provider>
  )
}
