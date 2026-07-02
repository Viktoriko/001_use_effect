import { useState } from 'react'
import { Callout } from '../../components/Callout'

function ProfileGood({ userId }: { userId: number }) {
  // Никакого эффекта: при смене key React пересоздаёт компонент и обнуляет state.
  const [comment, setComment] = useState('')
  return (
    <label>
      Черновик комментария для пользователя #{userId}
      <input value={comment} onChange={(e) => setComment(e.target.value)} placeholder="печатайте…" />
    </label>
  )
}

export default function Good() {
  const [userId, setUserId] = useState(1)
  return (
    <div className="stack">
      <label>
        Пользователь
        <select value={userId} onChange={(e) => setUserId(Number(e.target.value))}>
          <option value={1}>#1 Алиса</option>
          <option value={2}>#2 Боб</option>
          <option value={3}>#3 Вера</option>
        </select>
      </label>
      {/* ✅ key={userId}: для React это «другой» компонент → состояние сбрасывается само */}
      <ProfileGood key={userId} userId={userId} />
      <Callout kind="good" title="Сброс через key">
        Состояние обнуляется в тот же рендер, без эффекта и без мерцания. Тот же приём
        работает для любого «начни заново при смене сущности».
      </Callout>
    </div>
  )
}
