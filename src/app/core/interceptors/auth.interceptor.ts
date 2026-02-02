import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { AuthService } from '../services/auth.service';
import { API_CONFIG } from '../config/api.config';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const auth = inject(AuthService);

  const isPublic =
    req.url.includes(API_CONFIG.endpoints.auth.login) ||
    req.url.includes(API_CONFIG.endpoints.auth.refresh);

  if (isPublic) return next(req);

  const token = auth.getAccessToken();
  if (token) {
    return next(
      req.clone({
        setHeaders: { Authorization: 'Bearer ' + token },
      })
    );
  }
  return next(req);
};
