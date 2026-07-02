import { useEffect, useState } from 'react'
import { Callout } from '../../components/Callout'

export default function Bad() {
  const [isOnline, setIsOnline] = useState(true)

  // ❌ Ручная подписка на внешний источник через useEffect: легко забыть
  // начальное чтение, отписку или ошибиться с зависимостями.
  useEffect(() => {
    function update() {
      setIsOnline(navigator.onLine)
    }
    update()
    window.addEventListener('online', update)
    window.addEventListener('offline', update)
    return () => {
      window.removeEventListener('online', update)
      window.removeEventListener('offline', update)
    }
  }, [])

  return (
    <div className="stack">
      <div className="box">
        Статус: <strong className={isOnline ? 'success' : 'danger'}>{isOnline ? 'онлайн' : 'офлайн'}</strong>
      </div>
      <Callout kind="warn" title="Ручная подписка">
        Рабочий, но многословный код: ручная подписка/отписка, начальное чтение, риск
        рассинхрона при конкурентном рендере. Переключите сеть в DevTools, чтобы проверить.
      </Callout>
    </div>
  )
}
