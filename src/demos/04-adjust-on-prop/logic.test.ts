import { describe, it, expect } from 'vitest'
import { getSelection, type Item } from './logic'

const items: Item[] = [
  { id: 1, label: 'A' },
  { id: 2, label: 'B' },
]

describe('getSelection — производный выбор без эффекта-корректора', () => {
  it('возвращает выбранный элемент по id', () => {
    expect(getSelection(items, 2)).toEqual({ id: 2, label: 'B' })
  })

  it('возвращает null, если id больше нет в списке', () => {
    expect(getSelection(items, 99)).toBeNull()
  })

  it('возвращает null при selectedId = null', () => {
    expect(getSelection(items, null)).toBeNull()
  })
})
