import { useReducer } from 'react'
import { Callout } from '../../components/Callout'
import { initialGame, placeCard } from './gameReducer'

export default function Good() {
  // ✅ Всё состояние пересчитывается одной чистой функцией за один проход.
  const [game, dispatch] = useReducer(
    (state: typeof initialGame, isGold: boolean) => placeCard(state, isGold),
    initialGame,
  )

  return (
    <div className="stack">
      <div className="row">
        <button disabled={game.isGameOver} onClick={() => dispatch(true)}>Золотая карта</button>
        <button disabled={game.isGameOver} onClick={() => dispatch(false)}>Обычная карта</button>
      </div>
      <div className="box">
        Раунд: {game.round} · Золото: {game.goldCount}
        {game.isGameOver && <strong className="danger"> · Игра окончена</strong>}
      </div>
      <Callout kind="good" title="Один обработчик — один рендер">
        Клик → <code>placeCard</code> считает следующее состояние → один рендер. Логика —
        чистая функция: её легко протестировать и переиграть.
      </Callout>
    </div>
  )
}
