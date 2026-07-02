import { groupOrder, grouped } from '../demos/registry'

export function Home() {
  return (
    <div className="home">
      <p className="home__eyebrow">Playground к статье · React 19.2 + TypeScript</p>
      <h1 className="home__title">
        Нужен ли здесь <span className="home__accent">useEffect</span>?
      </h1>
      <p className="home__subtitle">12 сценариев из code review</p>

      <blockquote className="home__thesis">
        <code>useEffect</code> нужен для синхронизации React с внешней системой, а не как
        универсальный способ запускать код после рендера. Прежде чем писать эффект, назовите
        причину выполнения кода: вычисление, действие пользователя или синхронизация с внешней
        системой.
      </blockquote>

      <p>
        У кода в React три места: <strong>рендер</strong> (чистые вычисления из{' '}
        <code>props</code>/<code>state</code>), <strong>обработчик или Action</strong> (реакция
        на действие пользователя) и <strong>эффект</strong> (синхронизация с системой, чьим
        жизненным циклом React не управляет). Каждая страница слева — пара{' '}
        <strong>❌ Плохо (через useEffect)</strong> и <strong>✅ Хорошо</strong>: оба варианта
        живые, поиграйте и посмотрите, где именно «больно».
      </p>

      <div className="home__groups">
        {groupOrder.map((group) => (
          <section key={group} className="home__group">
            <h2>{group}</h2>
            <ul>
              {grouped[group].map((d) => (
                <li key={d.id}>
                  <a href={`#/${d.id}`}>
                    <span className="home__num">{d.num}</span> {d.title}
                  </a>
                  <span className="home__pain"> — {d.pain}</span>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>

      <p className="home__footnote">
        Опирается на канонический гайд{' '}
        <a href="https://react.dev/learn/you-might-not-need-an-effect" target="_blank" rel="noreferrer">
          react.dev «You Might Not Need an Effect»
        </a>{' '}
        и дополняет его для React 19.2 (use(), Actions, useEffectEvent, React Compiler).
      </p>
    </div>
  )
}
