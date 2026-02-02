import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { Observable, tap, catchError, throwError } from 'rxjs';
import { API_CONFIG } from '../config/api.config';
import { LoginRequest, AuthResponse, User } from '../models/auth.models';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private http = inject(HttpClient);
  private router = inject(Router);

  private readonly ACCESS_TOKEN_KEY = 'access_token';
  private readonly REFRESH_TOKEN_KEY = 'refresh_token';
  private readonly USER_KEY = 'user';

  private currentUser: User | null = null;

  constructor() {
    this.loadUserFromStorage();
  }

  login(credentials: LoginRequest): Observable<AuthResponse> {
    return this.http
      .post<AuthResponse>(API_CONFIG.baseUrl + API_CONFIG.endpoints.auth.login, credentials)
      .pipe(
        tap((response) => this.handleAuthSuccess(response)),
        catchError((err) => throwError(() => err?.error?.message || err?.message || 'Erreur de connexion'))
      );
  }

  logout(): void {
    sessionStorage.removeItem(this.ACCESS_TOKEN_KEY);
    sessionStorage.removeItem(this.REFRESH_TOKEN_KEY);
    sessionStorage.removeItem(this.USER_KEY);
    this.currentUser = null;
    this.router.navigate(['/login']);
  }

  getAccessToken(): string | null {
    return sessionStorage.getItem(this.ACCESS_TOKEN_KEY);
  }

  isAuthenticated(): boolean {
    return !!this.getAccessToken();
  }

  getCurrentUser(): User | null {
    return this.currentUser;
  }

  private normalizeRole(role: string | undefined): 'ADMIN' | 'WAREHOUSE_MANAGER' | 'CLIENT' {
    if (!role || typeof role !== 'string') return 'CLIENT';
    const r = role.replace(/^ROLE_/i, '').toUpperCase();
    if (r === 'ADMIN' || r === 'WAREHOUSE_MANAGER' || r === 'CLIENT') return r;
    return 'CLIENT';
  }

  private handleAuthSuccess(response: AuthResponse): void {
    sessionStorage.setItem(this.ACCESS_TOKEN_KEY, response.accessToken);
    sessionStorage.setItem(this.REFRESH_TOKEN_KEY, response.refreshToken ?? '');
    this.currentUser = {
      id: response.userId,
      email: response.email,
      role: this.normalizeRole(response.role),
    };
    sessionStorage.setItem(this.USER_KEY, JSON.stringify(this.currentUser));
  }

  private loadUserFromStorage(): void {
    const userStr = sessionStorage.getItem(this.USER_KEY);
    const token = this.getAccessToken();
    if (userStr && token) {
      try {
        const parsed = JSON.parse(userStr);
        this.currentUser = {
          id: parsed.id,
          email: parsed.email,
          role: this.normalizeRole(parsed.role),
        };
      } catch {
        this.currentUser = null;
      }
    }
  }
}
