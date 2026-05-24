import { HttpClient } from '@angular/common/http';
import { Injectable, computed, signal } from '@angular/core';
import { Router } from '@angular/router';
import { tap } from 'rxjs';

interface AuthUser {
  id: string;
  name: string;
  username: string;
  email: string;
}

interface AuthResult {
  accessToken: string;
  user: AuthUser;
}

export interface LoginPayload {
  email: string;
  password: string;
}

export interface SignupPayload extends LoginPayload {
  name: string;
  username: string;
}

const TOKEN_KEY = 'trila.accessToken';
const USER_KEY = 'trila.user';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly apiUrl = 'http://localhost:3000/api/v1/auth';
  private readonly token = signal<string | null>(localStorage.getItem(TOKEN_KEY));
  private readonly user = signal<AuthUser | null>(this.readStoredUser());

  readonly isAuthenticated = computed(() => Boolean(this.token()));
  readonly currentUser = this.user.asReadonly();

  constructor(
    private readonly http: HttpClient,
    private readonly router: Router
  ) {}

  login(payload: LoginPayload) {
    return this.http.post<AuthResult>(`${this.apiUrl}/login`, payload).pipe(tap((result) => this.setSession(result)));
  }

  signup(payload: SignupPayload) {
    return this.http.post<AuthResult>(`${this.apiUrl}/signup`, payload).pipe(tap((result) => this.setSession(result)));
  }

  logout(): void {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
    this.token.set(null);
    this.user.set(null);
    void this.router.navigateByUrl('/access');
  }

  getAccessToken(): string | null {
    return this.token();
  }

  private setSession(result: AuthResult): void {
    localStorage.setItem(TOKEN_KEY, result.accessToken);
    localStorage.setItem(USER_KEY, JSON.stringify(result.user));
    this.token.set(result.accessToken);
    this.user.set(result.user);
  }

  private readStoredUser(): AuthUser | null {
    const raw = localStorage.getItem(USER_KEY);
    if (!raw) {
      return null;
    }

    try {
      return JSON.parse(raw) as AuthUser;
    } catch {
      localStorage.removeItem(USER_KEY);
      return null;
    }
  }
}
