import { DemoView } from '../../components/DemoLayout'
import type { DemoEntry } from '../types'
import Bad from './Bad'
import Good from './Good'

const meta: Omit<DemoEntry, 'Component'> = {
  id: '09-app-init',
  num: '09',
  group: 'Часть III. Внешний мир и жизненный цикл',
  title: 'Инициализация приложения',
  pain: 'Одноразовую инициализацию кладут в useEffect([]) — а он срабатывает дважды в dev и при каждом монтировании.',
}

function AppInitDemo() {
  return (
    <DemoView entry={meta} bad={<Bad />} good={<Good />}>
      <h3>Правило</h3>
      <p>
        Что-то должно произойти один раз за загрузку приложения — выносите это из эффекта
        компонента: guard-флаг или код на уровне модуля. Эффект привязан к компоненту, а не
        к приложению.
      </p>
      <p className="muted">
        Переключитесь на другую демо и вернитесь: счётчик в ❌ снова вырастет, в ✅ — нет.
      </p>
    </DemoView>
  )
}

const demo: DemoEntry = { ...meta, Component: AppInitDemo }
export default demo
