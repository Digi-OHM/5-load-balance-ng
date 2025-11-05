// src/app/services/auth.service.ts
import { Injectable, signal, computed, inject } from '@angular/core';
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

  accessToken = signal<string | null>(null);
  refreshToken = signal<string | null>(null);

  isLogin = computed(() => !!this.refreshToken());

  constructor(private http: HttpClient) {
    if (typeof window !== 'undefined' && window.localStorage) {
      const savedRefresh = localStorage.getItem('refresh_token');
      this.refreshToken.set(savedRefresh);
    }
  }

  login(username: string, password: string): Observable<JwtResponse> {
    return this.http.post<JwtResponse>(this.API_AUTH + '/login', { username, password });
  }

  refreshAccessToken(refreshToken: string): Observable<JwtResponse> {
    return this.http.post<JwtResponse>(this.API_AUTH + '/refresh', { refreshToken });
  }

  setTokens(access: string, refresh: string) {
    this.accessToken.set(access);
    this.refreshToken.set(refresh);
    if (typeof window !== 'undefined' && window.localStorage) {
      localStorage.setItem('refresh_token', refresh);
    }
  }

  clearTokens() {
    this.accessToken.set(null);
    this.refreshToken.set(null);
    if (typeof window !== 'undefined' && window.localStorage) {
      localStorage.removeItem('refresh_token');
    }
  }
}
