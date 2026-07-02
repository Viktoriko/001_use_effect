import { useEffect, useState } from 'react'
import { Callout } from '../../components/Callout'

// Счётчик на уровне модуля, чтобы было видно повторные запуски.
let badInitRuns = 0

export default function Bad() {
  const [runs, setRuns] = useState(badInitRuns)

  // ❌ Инициализация приложения в эффекте компонента. В dev со StrictMode он
  // вызовется дважды; при каждом заходе на страницу — ещё раз.
  useEffect(() => {
    badInitRuns += 1
    setRuns(badInitRuns)
    // здесь могли быть: чтение localStorage, проверка токена, аналитика…
  }, [])

  return (
    <div className="stack">
      <div className="box">Инициализация выполнялась раз: <strong>{runs}</strong></div>
      <Callout kind="warn" title="Дважды в dev, лишний раз при каждом монтировании">
        Эффект с <code>[]</code> привязан к жизни компонента, а не приложения. В{' '}
        <code>StrictMode</code> он намеренно запускается дважды — это ловит именно такие
        «одноразовые» побочные эффекты не на своём месте.
      </Callout>
    </div>
  )
}
