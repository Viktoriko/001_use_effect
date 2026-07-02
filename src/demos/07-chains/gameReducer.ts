export interface GameState {
  round: number
  goldCount: number
  isGameOver: boolean
}

export const initialGame: GameState = { round: 1, goldCount: 0, isGameOver: false }

/**
 * Вся логика игры — одна чистая функция. Её тривиально протестировать (см. tests),
 * и она считает следующее состояние за один проход, без каскада эффектов.
 */
export function placeCard(state: GameState, isGold: boolean): GameState {
  if (state.isGameOver) return state

  let { round, goldCount } = state

  if (isGold && goldCount < 3) {
    goldCount += 1
  } else if (isGold) {
    goldCount = 0
    round += 1
  }

  return { round, goldCount, isGameOver: round > 5 }
}
