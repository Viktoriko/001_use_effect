import { useState } from 'react'
import { Callout } from '../../components/Callout'
import { getSelection, makeItems, type Item } from './logic'

export default function Good() {
  const [items, setItems] = useState<Item[]>(() => makeItems())
  // Храним только id выбора — минимальное необходимое состояние.
  const [selectedId, setSelectedId] = useState<number | null>(null)

  // ✅ Сам элемент выводим в рендере. Нет в списке — автоматически null.
  const selection = getSelection(items, selectedId)

  return (
    <div className="stack">
      <div className="row">
        {items.map((it) => (
          <button
            key={it.id}
            className={selectedId === it.id ? 'primary' : ''}
            onClick={() => setSelectedId(it.id)}
          >
            {it.label}
          </button>
        ))}
      </div>
      <button onClick={() => setItems(makeItems())}>🔄 Заменить список</button>
      <div className="box">
        Выбрано: <strong>{selection ? selection.label : '—'}</strong>
      </div>
      <Callout kind="good" title="Храните id, а не объект">
        Минимальное состояние — только <code>selectedId</code>. Выбранный объект выводится
        из списка в рендере и «само-корректируется», когда список меняется.
      </Callout>
    </div>
  )
}
