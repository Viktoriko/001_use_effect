import { DemoView } from '../../components/DemoLayout'
import type { DemoEntry } from '../types'
import Bad from './Bad'
import Good from './Good'

const meta: Omit<DemoEntry, 'Component'> = {
  id: '05-shared-handler-logic',
  num: '05',
  group: 'Часть II. События — не эффекты',
  title: 'Общая логика нескольких обработчиков',
  pain: 'Реакцию на действие пользователя кладут в useEffect, чтобы переиспользовать в двух кнопках.',
}

function SharedHandlerDemo() {
  return (
    <DemoView entry={meta} bad={<Bad />} good={<Good />}>
      <h3>Вопрос-фильтр</h3>
      <p>
        «Этот код выполняется, потому что компонент показан, или потому что пользователь
        что-то сделал?» Если из-за действия — место ему в обработчике. Общее переиспользуют
        обычной функцией, а не эффектом.
      </p>
    </DemoView>
  )
}

const demo: DemoEntry = { ...meta, Component: SharedHandlerDemo }
export default demo
