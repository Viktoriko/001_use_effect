import { useEffect, useState } from 'react'
import { Callout } from '../../components/Callout'
import { createConnection, ROOMS } from './chat'

export default function Bad() {
  const [roomId, setRoomId] = useState<string>('general')
  const [theme, setTheme] = useState<'light' | 'dark'>('light')
  const [connects, setConnects] = useState(0)
  const [log, setLog] = useState<string[]>([])
  const push = (m: string) => setLog((l) => [m, ...l].slice(0, 8))

  // ❌ theme нужен только для уведомления, но он попал в зависимости →
  // соединение переустанавливается при КАЖДОЙ смене темы.
  useEffect(() => {
    setConnects((c) => c + 1)
    const conn = createConnection(roomId)
    conn.connect((m) => push(`${m} · тема ${theme}`))
    return () => conn.disconnect(push)
  }, [roomId, theme])

  return (
    <div className="stack">
      <Controls roomId={roomId} setRoomId={setRoomId} theme={theme} setTheme={setTheme} />
      <div className="box">
        Переподключений: <strong className="danger">{connects}</strong>
      </div>
      <ul className="log">{log.map((m, i) => <li key={i}>{m}</li>)}</ul>
      <Callout kind="warn" title="Лишние переподключения">
        Переключите тему: счётчик растёт, соединение рвётся и поднимается заново — хотя тема к
        соединению не относится. Это плата за «нереактивное» значение в массиве зависимостей.
      </Callout>
    </div>
  )
}

function Controls({
  roomId,
  setRoomId,
  theme,
  setTheme,
}: {
  roomId: string
  setRoomId: (v: string) => void
  theme: 'light' | 'dark'
  setTheme: (v: 'light' | 'dark') => void
}) {
  return (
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
  )
}
