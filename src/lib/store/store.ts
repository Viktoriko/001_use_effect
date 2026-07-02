import { configureStore } from '@reduxjs/toolkit'
import { searchApi } from './searchApi'

export const store = configureStore({
  reducer: {
    [searchApi.reducerPath]: searchApi.reducer,
  },
  middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(searchApi.middleware),
})
