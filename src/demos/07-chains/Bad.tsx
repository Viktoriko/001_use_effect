import { useEffect, useState } from 'react'
import { Callout } from '../../components/Callout'

export default function Bad() {
  const [card, setCard] = useState<{ gold: boolean } | null>(null)
  const [goldCount, setGoldCount] = useState(0)
  const [round, setRound] = useState(1)
  const [isGameOver, setIsGameOver] = useState(false)

  // ❌ Цепочка эффектов: каждый реагирует на предыдущий и вызывает следующий рендер.
  useEffect(() => {
    if (card?.gold) setGoldCount((c) => c + 1)
  }, [card])

  useEffect(() => {
    if (goldCount > 3) {
      setRound((r) => r + 1)
      setGoldCount(0)
    }
  }, [goldCount])

  useEffect(() => {
    if (round > 5) setIsGameOver(true)
  }, [round])

  return (
    <div className="stack">
      <div className="row">
        <button disabled={isGameOver} onClick={() => setCard({ gold: true })}>Золотая карта</button>
        <button disabled={isGameOver} onClick={() => setCard({ gold: false })}>Обычная карта</button>
      </div>
      <div className="box">
        Раунд: {round} · Золото: {goldCount} {isGameOver && <strong className="danger"> · Игра окончена</strong>}
      </div>
      <Callout kind="warn" title="Каскад рендеров">
        Один клик запускает 3–4 последовательных рендера, пока эффекты «догоняют» друг друга.
        Такую логику тяжело читать, отлаживать и невозможно переиграть из истории.
      </Callout>
    </div>
  )
}
