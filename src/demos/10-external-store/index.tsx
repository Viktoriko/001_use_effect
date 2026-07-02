import { DemoView } from '../../components/DemoLayout'
import type { DemoEntry } from '../types'
import Bad from './Bad'
import Good from './Good'

const meta: Omit<DemoEntry, 'Component'> = {
  id: '10-external-store',
  num: '10',
  group: 'Часть III. Внешний мир и жизненный цикл',
  title: 'Подписка на внешний store',
  pain: 'На внешний источник (online/offline, медиа-запрос, сторонний store) подписываются вручную через useEffect.',
}

function ExternalStoreDemo() {
  return (
    <DemoView entry={meta} bad={<Bad />} good={<Good />}>
      <h3>Правило</h3>
      <p>
        Для подписки на внешнее изменяемое хранилище есть <code>useSyncExternalStore</code>.
        Он берёт на себя подписку, начальное чтение, снимок для сервера и согласованность при
        конкурентном рендере — всё то, что в ручном эффекте легко сделать неправильно.
      </p>
    </DemoView>
  )
}

const demo: DemoEntry = { ...meta, Component: ExternalStoreDemo }
export default demo
