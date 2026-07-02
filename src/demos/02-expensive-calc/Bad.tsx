import { useEffect, useState } from 'react'
import { Callout } from '../../components/Callout'
import { getVisibleTodosExpensive, makeTodos, type Filter, type Todo } from './logic'

const TODOS = makeTodos()
const FILTERS: Filter[] = ['all', 'active', 'done']

export default function Bad() {
  const [filter, setFilter] = useState<Filter>('all')
  const [query, setQuery] = useState('')

  // ❌ Результат вычисления держим в стейте и пересчитываем эффектом.
  const [visible, setVisible] = useState<Todo[]>([])
  useEffect(() => {
    setVisible(getVisibleTodosExpensive(TODOS, filter, query))
  }, [filter, query])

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
      <Callout kind="warn" title="Лишний рендер + риск рассинхрона">
        Список живёт в стейте и обновляется <em>после</em> рендера. На каждое изменение —
        лишний рендер, а при ошибке в массиве зависимостей покажется устаревший список.
      </Callout>
    </div>
  )
}
