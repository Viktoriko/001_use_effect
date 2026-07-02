import type { ReactNode } from 'react'

type Kind = 'pain' | 'good' | 'info' | 'warn'

const ICON: Record<Kind, string> = { pain: '🔥', good: '✅', info: 'ℹ️', warn: '⚠️' }
const LABEL: Record<Kind, string> = {
  pain: 'Боль',
  good: 'Почему так лучше',
  info: 'Заметка',
  warn: 'Осторожно',
}

export function Callout({
  kind = 'info',
  title,
  children,
}: {
  kind?: Kind
  title?: string
  children: ReactNode
}) {
  return (
    <div className={`callout callout--${kind}`}>
      <div className="callout__head">
        <span aria-hidden>{ICON[kind]}</span> <strong>{title ?? LABEL[kind]}</strong>
      </div>
      <div className="callout__body">{children}</div>
    </div>
  )
}
