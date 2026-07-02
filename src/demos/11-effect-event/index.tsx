import { DemoView } from '../../components/DemoLayout'
import { Callout } from '../../components/Callout'
import type { DemoEntry } from '../types'
import Bad from './Bad'
import Good from './Good'

const meta: Omit<DemoEntry, 'Component'> = {
  id: '11-effect-event',
  num: '11',
  group: 'Часть III. Внешний мир и жизненный цикл',
  title: 'Подключение к внешней системе и useEffectEvent',
  pain: 'Эффект синхронизации (подключение к чату) реагирует на нереактивные значения и переподключается зря.',
}

function EffectEventDemo() {
  return (
    <DemoView entry={meta} bad={<Bad />} good={<Good />}>
      <h3>Здесь useEffect уместен</h3>
      <p>
        Подключение к чату — настоящая синхронизация с внешней системой, и эффект тут на
        своём месте. Проблема в другом: часть логики (показать тему в уведомлении){' '}
        <em>не должна</em> быть реактивной.
      </p>
      <p>
        <code>useEffectEvent</code> (стабилен с React 19.2) отделяет такую «событийную»
        логику: она всегда читает свежие пропсы и состояние, но не попадает в зависимости и
        не перезапускает эффект.
      </p>
      <Callout kind="info" title="Антидогматизм">
        Цель — не «удалить все useEffect», а оставить их только для синхронизации с внешним
        миром: подписки, соединения, таймеры, императивные виджеты. И обязательно с cleanup.
      </Callout>
    </DemoView>
  )
}

const demo: DemoEntry = { ...meta, Component: EffectEventDemo }
export default demo
