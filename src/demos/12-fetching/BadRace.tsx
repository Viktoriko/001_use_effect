import { useEffect, useState } from 'react'
import { searchProducts, type Product } from '../../lib/api'
import { ResultList } from './ResultList'

export default function BadRace({ query }: { query: string }) {
  const [results, setResults] = useState<Product[]>([])

  // ❌ Ни отмены, ни флага. Ответ на устаревший запрос может прийти позже
  // и перезаписать актуальный — классическая гонка (race condition).
  useEffect(() => {
    searchProducts(query).then(setResults)
  }, [query])

  return <ResultList results={results} />
}
