import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const baseApi = createApi({
  reducerPath: 'api',
  baseQuery: fetchBaseQuery({
    baseUrl: 'https://your-backend.com',
    // Здесь можно добавить получение токена из стейта
  }),
  tagTypes: ['User', 'Blog'], // Теги для инвалидации
  endpoints: () => ({}), // Пусто, будем наполнять в других слоях
});
