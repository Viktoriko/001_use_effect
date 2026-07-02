export interface Todo {
  id: number
  text: string
  done: boolean
}

export type Filter = 'all' | 'active' | 'done'

export function makeTodos(n = 24): Todo[] {
  return Array.from({ length: n }, (_, i) => ({
    id: i + 1,
    text: `Задача №${i + 1}`,
    done: i % 3 === 0,
  }))
}

/** Чистая функция — её легко протестировать в отрыве от React (см. tests). */
export function getVisibleTodos(todos: Todo[], filter: Filter, query: string): Todo[] {
  const q = query.trim().toLowerCase()
  return todos.filter((t) => {
    if (filter === 'active' && t.done) return false
    if (filter === 'done' && !t.done) return false
    if (q && !t.text.toLowerCase().includes(q)) return false
    return true
  })
}

/** Искусственно «дорогая» обёртка, чтобы был смысл в useMemo. */
export function getVisibleTodosExpensive(todos: Todo[], filter: Filter, query: string): Todo[] {
  const start = performance.now()
  while (performance.now() - start < 2) {
    /* имитируем тяжёлый расчёт ~2 мс */
  }
  return getVisibleTodos(todos, filter, query)
}
