import { useEffect, useState } from 'react'
import { Callout } from '../../components/Callout'
import { makeItems, type Item } from './logic'

export default function Bad() {
  const [items, setItems] = useState<Item[]>(() => makeItems())
  const [selected, setSelected] = useState<Item | null>(null)

  // ❌ Список заменили — сбрасываем выбор эффектом. Лишний рендер, и на мгновение
  // selected ещё указывает на исчезнувший элемент.
  useEffect(() => {
    setSelected(null)
  }, [items])

  return (
    <div className="stack">
      <div className="row">
        {items.map((it) => (
          <button
            key={it.id}
            className={selected?.id === it.id ? 'primary' : ''}
            onClick={() => setSelected(it)}
          >
            {it.label}
          </button>
        ))}
      </div>
      <button onClick={() => setItems(makeItems())}>🔄 Заменить список</button>
      <div className="box">
        Выбрано: <strong>{selected ? selected.label : '—'}</strong>
      </div>
      <Callout kind="warn" title="Хранимое производное состояние">
        <code>selected</code> — это копия элемента из списка. Любое изменение списка нужно
        вручную «догонять» эффектом, иначе ссылка протухнет.
      </Callout>
    </div>
  )
}
