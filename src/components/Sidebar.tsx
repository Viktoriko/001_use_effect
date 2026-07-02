import { groupOrder, grouped } from '../demos/registry'

const REPOSITORY_URL = 'https://github.com/Viktoriko/001_use_effect'

export function Sidebar({ route }: { route: string }) {
  return (
    <aside className="sidebar">
      <a className="sidebar__brand" href="#/">
        useEffect <span className="sidebar__brandbad">❌</span>→<span className="sidebar__brandgood">✅</span>
      </a>
      <p className="sidebar__subtitle">12 сценариев из code review</p>

      <nav className="sidebar__nav">
        {groupOrder.map((group) => (
          <div key={group} className="sidebar__group">
            <p className="sidebar__grouptitle">{group}</p>
            <ul>
              {grouped[group].map((d) => (
                <li key={d.id}>
                  <a
                    className={`sidebar__link${route === d.id ? ' is-active' : ''}`}
                    href={`#/${d.id}`}
                  >
                    <span className="sidebar__num">{d.num}</span>
                    <span>{d.title}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </nav>

      <a className="sidebar__article" href={REPOSITORY_URL} target="_blank" rel="noreferrer">
        GitHub-репозиторий
      </a>
    </aside>
  )
}
