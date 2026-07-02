import { useState } from 'react'
import { Callout } from '../../components/Callout'

export default function Good() {
  const [product] = useState('Футболка')
  const [cartCount, setCartCount] = useState(0)
  const [log, setLog] = useState<string[]>([])

  // ✅ Общую логику выносим в функцию и зовём из обработчиков.
  function buyProduct() {
    setCartCount((c) => c + 1)
    setLog((l) => [`🔔 Добавлено в корзину: ${product}`, ...l])
  }

  function handleBuy() {
    buyProduct()
  }
  function handleCheckout() {
    buyProduct()
    setLog((l) => ['➡️ Переход к оформлению', ...l])
  }

  return (
    <div className="stack">
      <div className="row">
        <button onClick={handleBuy}>Купить</button>
        <button onClick={handleCheckout}>Оформить</button>
      </div>
      <div className="box">В корзине: {cartCount}</div>
      <ul className="log">{log.map((m, i) => <li key={i}>{m}</li>)}</ul>
      <Callout kind="good" title="Логика там, где событие">
        Код срабатывает ровно тогда, когда пользователь нажал кнопку — не раньше и не из-за
        постороннего изменения стейта. Общий кусок просто вынесен в функцию.
      </Callout>
    </div>
  )
}
