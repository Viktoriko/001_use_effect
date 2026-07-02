import { useEffect, useEffectEvent, useState } from 'react'
import { Callout } from '../../components/Callout'
import { createConnection, ROOMS } from './chat'

export default function Good() {
  const [roomId, setRoomId] = useState<string>('general')
  const [theme, setTheme] = useState<'light' | 'dark'>('light')
  const [connects, setConnects] = useState(0)
  const [log, setLog] = useState<string[]>([])
  const push = (m: string) => setLog((l) => [m, ...l].slice(0, 8))

  // ✅ Нереактивная часть логики: всегда видит свежую тему,
  // но НЕ попадает в зависимости и не вызывает переподключение.
  const onConnected = useEffectEvent((msg: string) => {
    push(`${msg} · тема ${theme}`)
  })

  useEffect(() => {
    setConnects((c) => c + 1)
    const conn = createConnection(roomId)
    conn.connect(onConnected)
    return () => conn.disconnect(push)
  }, [roomId]) // только roomId — смена темы соединение не трогает

  return (
    <div className="stack">
      <div className="row">
        <label>
          Комната
          <select value={roomId} onChange={(e) => setRoomId(e.target.value)}>
            {ROOMS.map((r) => <option key={r} value={r}>{r}</option>)}
          </select>
        </label>
        <button onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}>
          Тема: {theme}
        </button>
      </div>
      <div className="box">
        Переподключений: <strong className="success">{connects}</strong>
      </div>
      <ul className="log">{log.map((m, i) => <li key={i}>{m}</li>)}</ul>
      <Callout kind="good" title="useEffectEvent">
        Смена темы больше не переподключает чат (счётчик не растёт), но уведомление всё равно
        видит актуальную тему. Эффект реагирует только на <code>roomId</code> — то, что
        действительно требует пересинхронизации.
      </Callout>
    </div>
  )
}
