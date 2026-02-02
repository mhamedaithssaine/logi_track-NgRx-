import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { LoginRequest } from '../../../core/models/auth.models';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss',
})
export class LoginComponent {
  private auth = inject(AuthService);
  private router = inject(Router);

  credentials: LoginRequest = { email: '', password: '' };
  loading = false;
  error = '';

  submit(): void {
    this.error = '';
    if (!this.credentials.email?.trim() || !this.credentials.password) {
      this.error = 'Email et mot de passe requis.';
      return;
    }
    this.loading = true;
    this.auth.login(this.credentials).subscribe({
      next: () => {
        this.loading = false;
        this.router.navigate(['/client/products']);
      },
      error: (err) => {
        this.loading = false;
        this.error = err?.message || err?.error?.message || 'Connexion impossible.';
      },
    });
  }
}
