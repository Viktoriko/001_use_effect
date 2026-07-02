import { useState } from 'react'
import { Callout } from '../../components/Callout'

export default function Good() {
  const [firstName, setFirstName] = useState('Петр')
  const [lastName, setLastName] = useState('Всемогущий')

  // ✅ Производное значение — просто вычисляем в рендере.
  const fullName = `${firstName} ${lastName}`

  return (
    <div className="stack">
      <label>
        Имя
        <input value={firstName} onChange={(e) => setFirstName(e.target.value)} />
      </label>
      <label>
        Фамилия
        <input value={lastName} onChange={(e) => setLastName(e.target.value)} />
      </label>
      <div className="box">
        Полное имя: <strong>{fullName}</strong>
      </div>
      <Callout kind="good" title="Один источник правды">
        Нет лишнего стейта, нет эффекта, один рендер. <code>fullName</code> не может
        рассинхронизироваться — он всегда вычислен из имени и фамилии.
      </Callout>
    </div>
  )
}
