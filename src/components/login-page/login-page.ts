import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../../service/auth/auth-service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login-page',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './login-page.html',
  styleUrl: './login-page.scss',
})
export class LoginPage {
  authService = inject(AuthService);
  router = inject(Router);

  loginForm = new FormGroup({
    username: new FormControl<null | string>(null, Validators.required),
    password: new FormControl<null | string>(null, Validators.required),
  });

  onLoginForm(): void {
    if (this.loginForm.valid) {
      const username = this.loginForm.value.username ?? '';
      const password = this.loginForm.value.password ?? '';

      this.authService.clearTokens();
      this.authService.login(username, password).subscribe({
        next: (res) => {
          this.router.navigateByUrl('');
          this.authService.setTokens(res.accessToken, res.refreshToken);
        },
        error: (err) => {
          console.error(err);
        },
      });
    } else {
      console.warn('Form is invalid');
    }
  }

  onLogout() {
    this.authService.clearTokens();
  }

  goHome(): void {
    this.router.navigateByUrl('/');
  }

  // end
}
