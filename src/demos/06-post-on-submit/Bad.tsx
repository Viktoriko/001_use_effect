import { useEffect, useState } from 'react'
import { Callout } from '../../components/Callout'
import { registerUser, type RegisterPayload } from '../../lib/api'

export default function Bad() {
  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')
  const [result, setResult] = useState('')

  // ❌ «Сигнальный» стейт, единственная задача которого — запустить эффект.
  const [payload, setPayload] = useState<RegisterPayload | null>(null)
  useEffect(() => {
    if (payload === null) return
    let ignore = false
    registerUser(payload)
      .then((r) => !ignore && setResult(`✅ Зарегистрирован, id #${r.id}`))
      .catch((e: Error) => !ignore && setResult(`❌ ${e.message}`))
    return () => {
      ignore = true
    }
  }, [payload])

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    // окольный путь: вместо отправки — взводим стейт, чтобы «дёрнуть» эффект
    setPayload({ firstName, lastName })
  }

  return (
    <form onSubmit={handleSubmit} className="stack">
      <input placeholder="Имя" value={firstName} onChange={(e) => setFirstName(e.target.value)} />
      <input placeholder="Фамилия" value={lastName} onChange={(e) => setLastName(e.target.value)} />
      <button className="primary">Зарегистрироваться</button>
      {result && <div className="box">{result}</div>}
      <Callout kind="warn" title="POST в эффекте">
        Отправка — следствие сабмита, то есть события. Здесь же её протащили через
        лишний стейт <code>payload</code> и эффект: больше кода, гонки и неочевидный поток.
      </Callout>
    </form>
  )
}
