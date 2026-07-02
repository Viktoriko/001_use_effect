import { DemoView } from '../../components/DemoLayout'
import type { DemoEntry } from '../types'
import Bad from './Bad'
import Good from './Good'

const meta: Omit<DemoEntry, 'Component'> = {
  id: '03-reset-with-key',
  num: '03',
  group: 'Часть I. Не храните то, что можно вычислить',
  title: 'Полный сброс состояния при смене сущности',
  pain: 'Состояние формы обнуляют эффектом при смене userId — вместо проп key.',
}

function ResetWithKeyDemo() {
  return (
    <DemoView entry={meta} bad={<Bad />} good={<Good />}>
      <h3>Правило</h3>
      <p>
        Нужно «начать с чистого листа» при смене сущности — передайте этой сущности{' '}
        <code>key</code>. React сам пересоздаст поддерево и сбросит всё состояние, без
        эффектов-обнулителей.
      </p>
    </DemoView>
  )
}

const demo: DemoEntry = { ...meta, Component: ResetWithKeyDemo }
export default demo
