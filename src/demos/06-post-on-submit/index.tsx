import { DemoView } from '../../components/DemoLayout'
import type { DemoEntry } from '../types'
import Bad from './Bad'
import Good from './Good'

const meta: Omit<DemoEntry, 'Component'> = {
  id: '06-post-on-submit',
  num: '06',
  group: 'Часть II. События — не эффекты',
  title: 'POST-запрос при отправке формы',
  pain: 'Отправку формы запускают через «сигнальный» стейт и useEffect вместо обработчика/экшена.',
}

function PostOnSubmitDemo() {
  return (
    <DemoView entry={meta} bad={<Bad />} good={<Good />}>
      <h3>Где должен жить запрос</h3>
      <p>
        Аналитику показа экрана — можно в эффекте. Но отправка формы происходит из-за
        конкретного действия (сабмит), значит ей место в обработчике. В React 19 это ещё и{' '}
        <code>&lt;form action&gt;</code> + <code>useActionState</code> с готовым{' '}
        <code>pending</code>.
      </p>
    </DemoView>
  )
}

const demo: DemoEntry = { ...meta, Component: PostOnSubmitDemo }
export default demo
