/**
 * Фейковый in-memory «API» с искусственной задержкой.
 * Реального сервера нет — этого достаточно, чтобы воспроизвести гонки запросов,
 * статусы загрузки и отмену через AbortSignal.
 */

export interface Product {
  id: number
  name: string
  price: number
}

export interface User {
  id: number
  name: string
  bio: string
}

const PRODUCTS: Product[] = [
  { id: 1, name: 'React', price: 0 },
  { id: 2, name: 'React Router', price: 0 },
  { id: 3, name: 'Redux Toolkit', price: 0 },
  { id: 4, name: 'React Query', price: 0 },
  { id: 5, name: 'Vite', price: 0 },
  { id: 6, name: 'Vitest', price: 0 },
  { id: 7, name: 'TypeScript', price: 0 },
  { id: 8, name: 'Zustand', price: 0 },
  { id: 9, name: 'Zod', price: 0 },
  { id: 10, name: 'Next.js', price: 0 },
]

const USERS: Record<number, User> = {
  1: { id: 1, name: 'Алиса', bio: 'Любит чистый рендер и тестируемую логику.' },
  2: { id: 2, name: 'Боб', bio: 'Раньше клал всё в useEffect. Теперь — нет.' },
  3: { id: 3, name: 'Вера', bio: 'Пишет хуки, которые не текут.' },
}

class AbortError extends DOMException {
  constructor() {
    super('Aborted', 'AbortError')
  }
}

function sleep(ms: number, signal?: AbortSignal): Promise<void> {
  return new Promise((resolve, reject) => {
    if (signal?.aborted) return reject(new AbortError())
    const timer = setTimeout(resolve, ms)
    signal?.addEventListener(
      'abort',
      () => {
        clearTimeout(timer)
        reject(new AbortError())
      },
      { once: true },
    )
  })
}

/**
 * Задержка специально сделана БОЛЬШЕ для коротких запросов: набирая «react»
 * по букве, вы получите ответ на «r» позже, чем на «react» — и без защиты
 * старый ответ перезапишет новый (классическая гонка).
 */
function searchLatency(query: string): number {
  const clamped = Math.min(query.length, 8)
  return 300 + (8 - clamped) * 120 + Math.random() * 150
}

export async function searchProducts(query: string, signal?: AbortSignal): Promise<Product[]> {
  await sleep(searchLatency(query), signal)
  const q = query.trim().toLowerCase()
  if (!q) return []
  return PRODUCTS.filter((p) => p.name.toLowerCase().includes(q))
}

export async function getUser(id: number, signal?: AbortSignal): Promise<User> {
  await sleep(500 + Math.random() * 300, signal)
  const user = USERS[id]
  if (!user) throw new Error(`Пользователь #${id} не найден`)
  return user
}

export interface RegisterPayload {
  firstName: string
  lastName: string
}

export async function registerUser(
  payload: RegisterPayload,
  signal?: AbortSignal,
): Promise<{ ok: true; id: number }> {
  await sleep(700 + Math.random() * 300, signal)
  if (!payload.firstName.trim() || !payload.lastName.trim()) {
    throw new Error('Имя и фамилия обязательны')
  }
  return { ok: true, id: Math.floor(Math.random() * 10_000) }
}
