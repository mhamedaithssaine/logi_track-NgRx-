export interface LoginRequest {
  email: string;
  password: string;
}

export interface AuthResponse {
  userId: number;
  email: string;
  role: string;
  accessToken: string;
  refreshToken: string;
  tokenType?: string;
  message?: string;
}

export interface User {
  id: number;
  email: string;
  role: 'ADMIN' | 'WAREHOUSE_MANAGER' | 'CLIENT';
}
