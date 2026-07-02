import { searchProducts, type Product } from '../../lib/api'

/**
 * use() читает промис в рендере и должен получать СТАБИЛЬНУЮ ссылку на промис для
 * одного и того же входа — иначе компонент будет бесконечно «подвисать». Поэтому
 * кэшируем промис по строке запроса.
 */
const cache = new Map<string, Promise<Product[]>>()

export function getSearchPromise(query: string): Promise<Product[]> {
  let promise = cache.get(query)
  if (!promise) {
    promise = searchProducts(query)
    cache.set(query, promise)
  }
  return promise
}
