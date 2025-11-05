import { Component, inject } from '@angular/core';
import { AuthService } from '../../service/auth/auth-service';
import { CategoryService } from '../../service/category/category-service';
import { environment } from '../../environments/environment';
import { faCoffee } from '@fortawesome/free-solid-svg-icons';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';

@Component({
  selector: 'app-developer-page',
  imports: [FaIconComponent],
  templateUrl: './developer-page.html',
  styleUrl: './developer-page.scss',
})
export class DeveloperPage {
  authService = inject(AuthService);
  categoryService = inject(CategoryService);

  profileName: string | undefined = environment.profile;
  faCoffee = faCoffee;

  onFormLogin(): void {
    const username = 'dev';
    const password = '1234';
    this.authService.clearTokens();
    this.authService.login(username, password).subscribe({
      next: (res) => {
        console.log('Logged in, token:', res);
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
