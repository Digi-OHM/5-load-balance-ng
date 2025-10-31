import { Component, inject } from '@angular/core';
import { environment } from '../../environments/environment';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faCoffee } from '@fortawesome/free-solid-svg-icons';
import { AuthService } from '../../service/auth/auth-service';
import { CommonModule } from '@angular/common';
import { CategoryService } from '../../service/category/category-service';

@Component({
  selector: 'app-home-page',
  imports: [FontAwesomeModule, CommonModule],
  templateUrl: './home-page.html',
  styleUrl: './home-page.scss',
})
export class HomePage {
  authService = inject(AuthService);
  categoryService = inject(CategoryService);

  profileName: string | undefined = environment.profile;
  faCoffee = faCoffee;

  onFormLogin(): void {
    const username = 'dev';
    const password = '1234';
    this.authService.login(username, password).subscribe({
      next: (res) => {
        console.log('Logged in, token:', res);
        this.authService.clearTokens();
        this.authService.setTokens(res.accessToken, res.refreshToken);
      },
      error: (err) => {
        console.error(err);
      },
    });
  }

  getCategoryPage() {
    this.categoryService.getCategoryPage(0, 10, '').subscribe({
      next: (res) => {
        console.log('res page: ', res);
      },
      error: (err) => {
        console.error(err);
      },
    });
  }

  onLogout() {
    this.authService.clearTokens();
  }
}
