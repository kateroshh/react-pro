// app/store/store.ts
import { configureStore } from '@reduxjs/toolkit';
// eslint-disable-next-line boundaries/element-types
import { baseApi } from 'shared/api';

export const store = configureStore({
  reducer: {
    [baseApi.reducerPath]: baseApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(baseApi.middleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
