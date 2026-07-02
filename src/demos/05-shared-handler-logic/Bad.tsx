import { useEffect, useState } from 'react'
import { Callout } from '../../components/Callout'

export default function Bad() {
  const [product] = useState('Футболка')
  const [cartCount, setCartCount] = useState(0)
  const [log, setLog] = useState<string[]>([])

  // ❌ Уведомление — это реакция на ДЕЙСТВИЕ пользователя, но мы засунули его в эффект,
  // привязав к состоянию. Теперь оно сработает при любом изменении cartCount —
  // например, если корзину восстановили из localStorage при загрузке страницы.
  useEffect(() => {
    if (cartCount > 0) {
      setLog((l) => [`🔔 Добавлено в корзину: ${product}`, ...l])
    }
    // Намеренно «неполные» зависимости: суть демо — событийная логика, ошибочно
    // помещённая в эффект. Линтер справедливо ругается — это часть урока.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cartCount])

  return (
    <div className="stack">
      <div className="row">
        <button onClick={() => setCartCount((c) => c + 1)}>Купить</button>
        <button onClick={() => setCartCount((c) => c + 1)}>Оформить</button>
      </div>
      <div className="box">В корзине: {cartCount}</div>
      <ul className="log">{log.map((m, i) => <li key={i}>{m}</li>)}</ul>
      <Callout kind="warn" title="Событийная логика в эффекте">
        Уведомление зависит от того, <em>почему</em> изменилось состояние. Эффект этого не
        знает — он срабатывает на сам факт изменения, в том числе в неподходящий момент.
      </Callout>
    </div>
  )
}
