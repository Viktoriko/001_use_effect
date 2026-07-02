import { useHashRoute } from './router/useHashRoute'
import { demos } from './demos/registry'
import { Sidebar } from './components/Sidebar'
import { Home } from './components/Home'

export default function App() {
  const route = useHashRoute()
  const current = demos.find((d) => d.id === route)

  return (
    <div className="layout">
      <Sidebar route={route} />
      <main className="content">{current ? <current.Component /> : <Home />}</main>
    </div>
  )
}
