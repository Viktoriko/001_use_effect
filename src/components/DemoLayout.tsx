import type { ReactNode } from 'react'
import type { DemoEntry } from '../demos/types'
import { Callout } from './Callout'
import { BadGoodSplit } from './BadGoodSplit'

/** Каркас демо-страницы: группа, заголовок, боль, сплит ❌/✅ и заметки. */
export function DemoView({
  entry,
  bad,
  good,
  badTitle,
  goodTitle,
  children,
}: {
  entry: Pick<DemoEntry, 'num' | 'title' | 'group' | 'pain'>
  bad: ReactNode
  good: ReactNode
  badTitle?: string
  goodTitle?: string
  children?: ReactNode
}) {
  return (
    <article className="demo">
      <p className="demo__group">{entry.group}</p>
      <h1 className="demo__title">
        {entry.num}. {entry.title}
      </h1>
      <Callout kind="pain">{entry.pain}</Callout>
      <BadGoodSplit bad={bad} good={good} badTitle={badTitle} goodTitle={goodTitle} />
      {children && <section className="demo__notes">{children}</section>}
    </article>
  )
}
