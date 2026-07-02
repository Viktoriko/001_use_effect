import { describe, it, expect } from 'vitest'
import { getVisibleTodos, type Todo } from './logic'

const todos: Todo[] = [
  { id: 1, text: 'Купить молоко', done: false },
  { id: 2, text: 'Помыть машину', done: true },
  { id: 3, text: 'Купить хлеб', done: false },
]

describe('getVisibleTodos — чистая логика фильтрации (без React)', () => {
  it('filter=all возвращает все', () => {
    expect(getVisibleTodos(todos, 'all', '')).toHaveLength(3)
  })

  it('filter=active убирает выполненные', () => {
    expect(getVisibleTodos(todos, 'active', '').every((t) => !t.done)).toBe(true)
  })

  it('filter=done оставляет только выполненные', () => {
    expect(getVisibleTodos(todos, 'done', '')).toHaveLength(1)
  })

  it('query фильтрует по тексту без учёта регистра', () => {
    expect(getVisibleTodos(todos, 'all', 'КУПИТЬ')).toHaveLength(2)
  })
})
