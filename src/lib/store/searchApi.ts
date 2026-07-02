import { createApi, fakeBaseQuery } from '@reduxjs/toolkit/query/react'
import { searchProducts, type Product } from '../api'

/**
 * RTK Query поверх нашего фейкового API. fakeBaseQuery + queryFn позволяют
 * не настраивать HTTP, а напрямую вызвать функцию — кэш, статусы и дедупликация
 * запросов при этом работают «из коробки».
 */
export const searchApi = createApi({
  reducerPath: 'searchApi',
  baseQuery: fakeBaseQuery<string>(),
  endpoints: (builder) => ({
    search: builder.query<Product[], string>({
      async queryFn(query) {
        try {
          const data = await searchProducts(query)
          return { data }
        } catch (e) {
          return { error: (e as Error).message }
        }
      },
    }),
  }),
})

export const { useSearchQuery } = searchApi
