import { useState, type ReactNode } from 'react'
import { Callout } from '../../components/Callout'
import type { DemoEntry } from '../types'
import BadRace from './BadRace'
import GoodManual from './GoodManual'
import GoodTanstack from './GoodTanstack'
import GoodUse from './GoodUse'
import GoodRtkQuery from './GoodRtkQuery'

const meta: Omit<DemoEntry, 'Component'> = {
  id: '12-fetching',
  num: '12',
  group: 'Часть IV. Загрузка серверных данных',
  title: 'Четыре подхода к fetching',
  pain: 'fetch прямо в useEffect без отмены/флага → гонки ответов; плюс нет кэша, статусов, ретраев и дедупликации.',
}

function Approach({ title, badge, children }: { title: string; badge?: string; children: ReactNode }) {
  return (
    <div className="approach">
      <div className="approach__head">
        {title} {badge && <span className="badge">{badge}</span>}
      </div>
      <div className="approach__body">{children}</div>
    </div>
  )
}

function FetchingDemo() {
  const [query, setQuery] = useState('react')

  return (
    <article className="demo">
      <p className="demo__group">{meta.group}</p>
      <h1 className="demo__title">
        {meta.num}. {meta.title}
      </h1>
      <Callout kind="pain">{meta.pain}</Callout>

      <div className="box">
        <label>
          Поиск (печатайте быстро «react» — в панели ❌ слева увидите гонку: останется ответ
          на устаревший запрос)
          <input value={query} onChange={(e) => setQuery(e.target.value)} />
        </label>
      </div>

      <div className="approaches">
        <Approach title="❌ Голый useEffect" badge="гонка">
          <BadRace query={query} />
        </Approach>
        <Approach title="✅ Ручной useData" badge="ignore + Abort">
          <GoodManual query={query} />
        </Approach>
        <Approach title="✅ TanStack Query" badge="кэш">
          <GoodTanstack query={query} />
        </Approach>
        <Approach title="✅ use() + Suspense" badge="React 19">
          <GoodUse query={query} />
        </Approach>
        <Approach title="✅ RTK Query" badge="Redux">
          <GoodRtkQuery query={query} />
        </Approach>
      </div>

      <h3>Сравнение подходов</h3>
      <table className="cmp">
        <thead>
          <tr>
            <th>Подход</th>
            <th>Гонки/отмена</th>
            <th>Кэш</th>
            <th>Статусы</th>
            <th>Когда брать</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Голый useEffect</td>
            <td className="danger">вручную (часто забывают)</td>
            <td>—</td>
            <td>вручную</td>
            <td>почти никогда</td>
          </tr>
          <tr>
            <td>Ручной useData</td>
            <td>ignore + AbortController</td>
            <td>—</td>
            <td>да</td>
            <td>учебный фундамент, мелкие случаи без зависимостей</td>
          </tr>
          <tr>
            <td>TanStack Query</td>
            <td>через signal</td>
            <td className="success">да</td>
            <td>да</td>
            <td>дефолт для серверного состояния в проде</td>
          </tr>
          <tr>
            <td>use() + Suspense</td>
            <td>на уровне фреймворка/кэша</td>
            <td>зависит от источника</td>
            <td>через Suspense/ErrorBoundary</td>
            <td>RSC/фреймворк, декларативный код</td>
          </tr>
          <tr>
            <td>RTK Query</td>
            <td>через signal</td>
            <td className="success">да</td>
            <td>да</td>
            <td>если в проекте уже Redux Toolkit</td>
          </tr>
        </tbody>
      </table>

      <Callout kind="info" title="Вывод">
        «Голый» fetch в useEffect почти всегда неполон. Минимальный честный вариант — ручной
        хук с отменой и защитой от гонок. В продакшене серверное состояние отдают
        специализированным библиотекам: TanStack Query / RTK Query, либо use()+Suspense во
        фреймворке. Подробнее про TanStack Query — в отдельной статье цикла.
      </Callout>
    </article>
  )
}

const demo: DemoEntry = { ...meta, Component: FetchingDemo }
export default demo
