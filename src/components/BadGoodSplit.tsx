import type { ReactNode } from 'react'

/** Две колонки: слева ❌ через useEffect, справа ✅ правильное решение. */
export function BadGoodSplit({
  bad,
  good,
  badTitle = '❌ Плохо: useEffect',
  goodTitle = '✅ Хорошо',
}: {
  bad: ReactNode
  good: ReactNode
  badTitle?: string
  goodTitle?: string
}) {
  return (
    <div className="split">
      <section className="split__col split__col--bad">
        <h3 className="split__title">{badTitle}</h3>
        <div className="split__body">{bad}</div>
      </section>
      <section className="split__col split__col--good">
        <h3 className="split__title">{goodTitle}</h3>
        <div className="split__body">{good}</div>
      </section>
    </div>
  )
}
