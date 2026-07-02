import { DemoView } from '../../components/DemoLayout'
import type { DemoEntry } from '../types'
import Bad from './Bad'
import Good from './Good'

const meta: Omit<DemoEntry, 'Component'> = {
  id: '07-chains',
  num: '07',
  group: 'Часть II. События — не эффекты',
  title: 'Цепочки эффектов',
  pain: 'Несколько useEffect по очереди обновляют состояние друг друга — каскад лишних рендеров.',
}

function ChainsDemo() {
  return (
    <DemoView entry={meta} bad={<Bad />} good={<Good />}>
      <h3>Правило</h3>
      <p>
        Если эффект существует только чтобы изменить состояние при изменении другого
        состояния — это сигнал пересчитать всё в одном месте: в обработчике или редьюсере.
        Так получается один рендер вместо каскада и предсказуемый поток.
      </p>
    </DemoView>
  )
}

const demo: DemoEntry = { ...meta, Component: ChainsDemo }
export default demo
