import type { Product } from '../../lib/api'

export function ResultList({ results }: { results: Product[] }) {
  if (results.length === 0) return <p className="muted">— ничего не найдено —</p>
  return (
    <ul>
      {results.map((r) => (
        <li key={r.id}>{r.name}</li>
      ))}
    </ul>
  )
}
