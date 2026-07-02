import { DemoView } from '../../components/DemoLayout'
import type { DemoEntry } from '../types'
import Bad from './Bad'
import Good from './Good'

const meta: Omit<DemoEntry, 'Component'> = {
  id: '08-notify-parent',
  num: '08',
  group: 'Часть II. События — не эффекты',
  title: 'Уведомление родителя',
  pain: 'Дочерний компонент дергает onChange из useEffect после своего setState — рендер «туда-обратно».',
}

function NotifyParentDemo() {
  return (
    <DemoView entry={meta} bad={<Bad />} good={<Good />}>
      <h3>Два хороших варианта</h3>
      <ul>
        <li>Вызывать <code>onChange</code> прямо в обработчике (как в ✅ выше).</li>
        <li>
          Сделать компонент <strong>управляемым</strong>: состояние держит родитель, ребёнок
          получает значение пропсом и зовёт <code>onChange</code> на клик. Тогда «двух копий»
          состояния вообще нет.
        </li>
      </ul>
    </DemoView>
  )
}

const demo: DemoEntry = { ...meta, Component: NotifyParentDemo }
export default demo
