import { Component, OnInit, computed, signal } from '@angular/core';
import { RouterOutlet, Router } from '@angular/router';
import { AuthService } from '../../service/auth/auth-service';
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App implements OnInit {
  protected readonly title = signal('load-balance-ng');
  constructor(private auth: AuthService, private router: Router) {}

  ngOnInit() {
    const refresh = this.auth.refreshToken();

    if (refresh) {
      this.auth.refreshAccessToken(refresh).subscribe({
        next: (res) => {
          this.auth.setTokens(res.accessToken, res.refreshToken);
        },
        error: (err) => {
          console.warn('❌ Refresh failed, clearing tokens');
        },
      });
    }
  }
}
