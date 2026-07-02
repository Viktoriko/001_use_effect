import { useEffect, useState } from 'react'
import { Callout } from '../../components/Callout'

function ProfileBad({ userId }: { userId: number }) {
  const [comment, setComment] = useState('')

  // ❌ Сбрасываем состояние эффектом при смене пользователя.
  // Сначала отрендерится старый текст, и только потом эффект его затрёт.
  useEffect(() => {
    setComment('')
  }, [userId])

  return (
    <label>
      Черновик комментария для пользователя #{userId}
      <input value={comment} onChange={(e) => setComment(e.target.value)} placeholder="печатайте…" />
    </label>
  )
}

export default function Bad() {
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
      <ProfileBad userId={userId} />
      <Callout kind="warn" title="Мерцание и лишний рендер">
        Напечатайте текст и переключите пользователя: значение сбрасывается уже{' '}
        <em>после</em> рендера. На сложных формах это видно как «мигание» старых данных.
      </Callout>
    </div>
  )
}
