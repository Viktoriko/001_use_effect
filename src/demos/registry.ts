import type { DemoEntry } from './types'
import d01 from './01-derived-state'
import d02 from './02-expensive-calc'
import d03 from './03-reset-with-key'
import d04 from './04-adjust-on-prop'
import d05 from './05-shared-handler-logic'
import d06 from './06-post-on-submit'
import d07 from './07-chains'
import d08 from './08-notify-parent'
import d09 from './09-app-init'
import d10 from './10-external-store'
import d11 from './11-effect-event'
import d12 from './12-fetching'

export const demos: DemoEntry[] = [
  d01, d02, d03, d04, d05, d06, d07, d08, d09, d10, d11, d12,
]

/** Порядок групп-блоков в том виде, как они идут в массиве demos. */
export const groupOrder: string[] = [...new Set(demos.map((d) => d.group))]

/** Демки, сгруппированные по блоку (для сайдбара). */
export const grouped: Record<string, DemoEntry[]> = demos.reduce(
  (acc, d) => {
    ;(acc[d.group] ??= []).push(d)
    return acc
  },
  {} as Record<string, DemoEntry[]>,
)
