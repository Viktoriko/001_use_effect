import { useMemo, useState } from 'react'
import { Callout } from '../../components/Callout'
import { getVisibleTodosExpensive, makeTodos, type Filter } from './logic'

const TODOS = makeTodos()
const FILTERS: Filter[] = ['all', 'active', 'done']

export default function Good() {
  const [filter, setFilter] = useState<Filter>('all')
  const [query, setQuery] = useState('')

  // ✅ Вычисляем в рендере; useMemo кэширует именно дорогой расчёт.
  const visible = useMemo(() => getVisibleTodosExpensive(TODOS, filter, query), [filter, query])

  return (
    <div className="stack">
      <input placeholder="поиск…" value={query} onChange={(e) => setQuery(e.target.value)} />
      <div className="row">
        {FILTERS.map((f) => (
          <button key={f} className={filter === f ? 'primary' : ''} onClick={() => setFilter(f)}>
            {f}
          </button>
        ))}
      </div>
      <div className="box">Найдено: {visible.length}</div>
      <Callout kind="good" title="useMemo вместо эффекта">
        Никакого лишнего стейта и рендера. А с React Compiler (v1.0) часто можно убрать и{' '}
        <code>useMemo</code> — компилятор сам мемоизирует расчёт.
      </Callout>
    </div>
  )
}
