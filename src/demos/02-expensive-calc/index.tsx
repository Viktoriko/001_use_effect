import { DemoView } from '../../components/DemoLayout'
import type { DemoEntry } from '../types'
import Bad from './Bad'
import Good from './Good'

const meta: Omit<DemoEntry, 'Component'> = {
  id: '02-expensive-calc',
  num: '02',
  group: 'Часть I. Не храните то, что можно вычислить',
  title: 'Кэш дорогого вычисления',
  pain: 'Результат тяжёлого расчёта складывают в state и пересчитывают в useEffect — вместо useMemo.',
}

function ExpensiveCalcDemo() {
  return (
    <DemoView entry={meta} bad={<Bad />} good={<Good />}>
      <h3>Когда вообще нужен useMemo</h3>
      <p>
        Только если расчёт <em>реально</em> дорогой (ориентир — от ~1 мс) и вход меняется не
        каждый рендер. Замерьте в React DevTools Profiler, прежде чем оборачивать.
      </p>
      <p className="muted">
        В React 19 включённый React Compiler берёт мемоизацию на себя — часто{' '}
        <code>useMemo</code> можно вовсе не писать.
      </p>
    </DemoView>
  )
}

const demo: DemoEntry = { ...meta, Component: ExpensiveCalcDemo }
export default demo
