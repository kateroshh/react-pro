# LESSON-3 — RTK Query и управление задачами

Студент: Рощупкина Екатерина, @kateroshh

Ветка: lesson-3

## Запуск

npm ci && npm run dev npm run build

## Чеклист

#### 1. Создание API-модуля через RTK Query (3 балла)

- [x] API корректно описан и экспортирует хук `useGetTasksQuery` — 1 балл.
- [x] Загрузка задач происходит без ошибок — 1 балл.
- [x] Используется `transformResponse` для получения массива — 1 балл.

#### 2. Отображение задач в интерфейсе (3 балла)

- [x] Реализован хук `useTasks`, в котором данные загружаются через
      `useGetTasksQuery` — 1 балл.
- [x] Задачи отображаются в интерфейсе — 1 балл.
- [x] Код структурирован и соответствует FSD — 1 балл.

#### 3. Локальное удаление задачи (3 балла)

- [x] Использован `useEffect` для загрузки данных в `useState` — 1 балл.
- [x] Реализована функция `removeTask` — 1 балл.
- [x] После удаления задача исчезает из UI — 1 балл.

#### 4. Общий `baseApi` + `injectEndpoints` для `tasksApi` (3 бонусных балла)

- [x] `baseApi` создан и экспортирован из `shared/api/baseApi.ts`, `tagTypes`
      включает `Tasks` — 1 балл.
- [x] `tasksApi` использует `injectEndpoints` от `baseApi`; `getTasks` корректно
      возвращает `Task[]` — 1 балл.
- [x] В `store` подключены `baseApi.reducer` и `baseApi.middleware` один раз — 1
      балл.

## Вопросы

### Проксирование запросов в `vite.config.ts`

При прямом обращении из браузера к `https://jsonplaceholder.typicode.com`
соединение обрывалось на уровне сети (`net::ERR_CONNECTION_RESET`) при получении
тела ответа из-за особенностей маршрутизации и фильтрации трафика до серверов
Cloudflare у провайдера.

Чтобы локально протестировать загрузку задач, фильтрацию и их удаление, в
`vite.config.ts` был добавлен прокси-сервер для маршрута `/api`:

```ts
server: {
  proxy: {
    '/api': {
      target: 'https://jsonplaceholder.typicode.com',
      changeOrigin: true,
      rewrite: (path) => path.replace(/^\/api/, ''),
    },
  },
},
```

### **Если при проверке не будет работать**

Для сдачи работы, я убрала эту заглушку. Если список не будет отображаться,
исправьте в фале "react-pro\src\shared\api\baseApi.ts" это место:

```ts
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const baseApi = createApi({
  reducerPath: 'api',
  baseQuery: fetchBaseQuery({
    // baseUrl: '/api', //РАСКОММЕНТИРУЙ
    baseUrl: 'https://jsonplaceholder.typicode.com', //ЗАКОММЕНТИРУЙ
  }),
  tagTypes: ['Tasks'],
  endpoints: () => ({}),
});
```
