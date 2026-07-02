import { DemoView } from '../../components/DemoLayout'
import type { DemoEntry } from '../types'
import Bad from './Bad'
import Good from './Good'

const meta: Omit<DemoEntry, 'Component'> = {
  id: '04-adjust-on-prop',
  num: '04',
  group: 'Часть I. Не храните то, что можно вычислить',
  title: 'Корректировка части состояния при смене данных',
  pain: 'Выбранный объект хранят в state и вручную «чинят» эффектом, когда меняется список.',
}

function AdjustOnPropDemo() {
  return (
    <DemoView entry={meta} bad={<Bad />} good={<Good />}>
      <h3>Правило</h3>
      <p>
        Храните в состоянии минимум — обычно идентификатор. Производный объект выводите из
        источника в рендере: тогда он сам становится <code>null</code>, когда элемент исчез,
        и не нужен эффект-«корректор».
      </p>
      <p className="muted">
        Редкий случай, когда нельзя вычислить, решается через сравнение предыдущего пропса и{' '}
        <code>set</code>-вызов прямо в рендере — но это исключение, а не норма.
      </p>
    </DemoView>
  )
}

const demo: DemoEntry = { ...meta, Component: AdjustOnPropDemo }
export default demo
