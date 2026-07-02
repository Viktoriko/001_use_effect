import { useEffect, useState } from 'react'
import { Callout } from '../../components/Callout'

export default function Bad() {
  const [firstName, setFirstName] = useState('Петр')
  const [lastName, setLastName] = useState('Всемогущий')

  // ❌ Лишнее состояние, которое мы вручную синхронизируем эффектом.
  const [fullName, setFullName] = useState('')
  useEffect(() => {
    setFullName(`${firstName} ${lastName}`)
  }, [firstName, lastName])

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
      <Callout kind="warn" title="Что под капотом">
        Каждый ввод вызывает <em>два</em> рендера: сначала меняется поле, затем эффект
        дописывает <code>fullName</code>. Значение всегда «на шаг позади».
      </Callout>
    </div>
  )
}
