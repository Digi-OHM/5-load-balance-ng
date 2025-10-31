// src/app/services/auth.service.ts
import { Injectable, signal, computed } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

interface JwtResponse {
  accessToken: string;
  refreshToken: string;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly API_AUTH = environment.apiUrl + '/api/auth';

  // Signals
  private _accessToken = signal<string | null>(null);
  private _refreshToken = signal<string | null>(null);
  readonly isLoggedIn = computed(() => !!this._accessToken());

  constructor(private http: HttpClient) {
    // Initialize from localStorage if running in browser
    if (typeof window !== 'undefined' && window.localStorage) {
      const savedAccess = localStorage.getItem('access_token');
      const savedRefresh = localStorage.getItem('refresh_token');
      this._accessToken.set(savedAccess);
      this._refreshToken.set(savedRefresh);
    }
  }

  login(username: string, password: string): Observable<JwtResponse> {
    return this.http.post<JwtResponse>(`${this.API_AUTH}/login`, { username, password });
  }

  refreshAccessToken(refreshToken: string): Observable<JwtResponse> {
    return this.http.post<JwtResponse>(this.API_AUTH + '/refresh', { refreshToken });
  }

  setTokens(access: string, refresh: string) {
    this._accessToken.set(access);
    this._refreshToken.set(refresh);
    if (typeof window !== 'undefined' && window.localStorage) {
      localStorage.setItem('access_token', access);
      localStorage.setItem('refresh_token', refresh);
    }
  }

  clearTokens() {
    this._accessToken.set(null);
    this._refreshToken.set(null);
    if (typeof window !== 'undefined' && window.localStorage) {
      localStorage.removeItem('access_token');
      localStorage.removeItem('refresh_token');
    }
  }

  get accessToken() {
    return this._accessToken();
  }

  get refreshToken() {
    return this._refreshToken();
  }
}
