import { Suspense, use } from 'react'
import { ResultList } from './ResultList'
import { ErrorBoundary } from './ErrorBoundary'
import { getSearchPromise } from './promiseCache'

function Results({ query }: { query: string }) {
  // ✅ use() читает промис прямо в рендере; <Suspense> показывает фолбэк, пока он не разрешён.
  const results = use(getSearchPromise(query))
  return <ResultList results={results} />
}

export default function GoodUse({ query }: { query: string }) {
  return (
    <ErrorBoundary fallback={<p className="danger">Ошибка загрузки</p>}>
      <Suspense fallback={<p className="muted">Загрузка…</p>}>
        <Results query={query} />
      </Suspense>
    </ErrorBoundary>
  )
}
