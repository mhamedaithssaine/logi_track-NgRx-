export const API_CONFIG = {
  baseUrl: 'http://localhost:8080/api',
  endpoints: {
    auth: {
      login: '/auth/login',
      refresh: '/auth/refresh',
      logout: '/auth/logout',
    },
  },
} as const;
