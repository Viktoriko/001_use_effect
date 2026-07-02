import { describe, it, expect } from 'vitest'
import { initialGame, placeCard, type GameState } from './gameReducer'

describe('placeCard — вся логика игры одной чистой функцией', () => {
  it('золотая карта увеличивает счётчик золота', () => {
    expect(placeCard(initialGame, true)).toEqual<GameState>({
      round: 1,
      goldCount: 1,
      isGameOver: false,
    })
  })

  it('обычная карта не меняет состояние', () => {
    expect(placeCard(initialGame, false)).toEqual(initialGame)
  })

  it('после 4 золотых карт начинается новый раунд и золото обнуляется', () => {
    let s = initialGame
    for (let i = 0; i < 4; i++) s = placeCard(s, true)
    expect(s.round).toBe(2)
    expect(s.goldCount).toBe(0)
  })

  it('игра заканчивается, когда раунд превышает 5', () => {
    const almostOver: GameState = { round: 5, goldCount: 3, isGameOver: false }
    const next = placeCard(almostOver, true) // 4-я золотая → раунд 6
    expect(next.round).toBe(6)
    expect(next.isGameOver).toBe(true)
  })

  it('после конца игры состояние заморожено', () => {
    const over: GameState = { round: 6, goldCount: 0, isGameOver: true }
    expect(placeCard(over, true)).toBe(over)
  })
})
