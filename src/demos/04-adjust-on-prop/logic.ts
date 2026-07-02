export interface Item {
  id: number
  label: string
}

/**
 * Производим «выбранный элемент» из списка и id. Чистая функция:
 * если выбранного id больше нет в списке — вернётся null, без всякого эффекта.
 */
export function getSelection(items: Item[], selectedId: number | null): Item | null {
  return items.find((i) => i.id === selectedId) ?? null
}

const POOL = ['Яблоко', 'Банан', 'Вишня', 'Дыня', 'Ежевика', 'Жожоба', 'Земляника', 'Инжир']

let counter = 100
/** Возвращает новый список из 3 случайных элементов с уникальными id. */
export function makeItems(): Item[] {
  return Array.from({ length: 3 }, () => {
    counter += 1
    return { id: counter, label: POOL[Math.floor(Math.random() * POOL.length)] }
  })
}
