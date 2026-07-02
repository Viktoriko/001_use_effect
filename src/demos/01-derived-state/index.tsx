import { DemoView } from '../../components/DemoLayout'
import type { DemoEntry } from '../types'
import Bad from './Bad'
import Good from './Good'

const meta: Omit<DemoEntry, 'Component'> = {
  id: '01-derived-state',
  num: '01',
  group: 'Часть I. Не храните то, что можно вычислить',
  title: 'Производное состояние',
  pain: 'Значение, которое можно вычислить из пропсов/стейта, кладут в отдельный useState и догоняют эффектом.',
}

function DerivedStateDemo() {
  return (
    <DemoView entry={meta} bad={<Bad />} good={<Good />}>
      <h3>Правило</h3>
      <p>
        Можно посчитать из уже имеющихся пропсов и состояния — считайте прямо во время
        рендера. Не дублируйте значение в <code>useState</code> и не «догоняйте» эффектом.
      </p>
      <p className="muted">
        Бонус: меньше состояния → меньше рассинхронов, меньше рендеров, проще тестировать.
      </p>
    </DemoView>
  )
}

const demo: DemoEntry = { ...meta, Component: DerivedStateDemo }
export default demo
