import { Injectable, signal } from '@angular/core';
import {
  AuthSession,
  AuthUser,
  LoginRequest,
  RegisterRequest,
} from '../../features/auth/models/auth.models';

const SESSION_KEY = 'travel_auth_session';
const USERS_KEY = 'travel_auth_users';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  readonly session = signal<AuthSession | null>(this.loadSession());

  login(data: LoginRequest): boolean {
    const users = this.loadUsers();
    const user = users.find(
      item => item.email === data.email.trim().toLowerCase() && item.senha === data.senha,
    );

    if (!user) {
      return false;
    }

    this.saveSession({
      token: `demo-token-${Date.now()}`,
      usuario: {
        nome: user.nome,
        email: user.email,
      },
    });

    return true;
  }

  register(data: RegisterRequest): boolean {
    const users = this.loadUsers();
    const email = data.email.trim().toLowerCase();

    if (users.some(user => user.email === email)) {
      return false;
    }

    const newUser = {
      nome: data.nome.trim(),
      email,
      senha: data.senha,
    };

    localStorage.setItem(USERS_KEY, JSON.stringify([...users, newUser]));
    this.saveSession({
      token: `demo-token-${Date.now()}`,
      usuario: {
        nome: newUser.nome,
        email: newUser.email,
      },
    });

    return true;
  }

  logout(): void {
    localStorage.removeItem(SESSION_KEY);
    this.session.set(null);
  }

  isLoggedIn(): boolean {
    return this.session() !== null;
  }

  getToken(): string | null {
    return this.session()?.token ?? null;
  }

  private saveSession(session: AuthSession): void {
    localStorage.setItem(SESSION_KEY, JSON.stringify(session));
    this.session.set(session);
  }

  private loadSession(): AuthSession | null {
    const rawSession = localStorage.getItem(SESSION_KEY);
    return rawSession ? JSON.parse(rawSession) as AuthSession : null;
  }

  private loadUsers(): Array<AuthUser & { senha: string }> {
    const rawUsers = localStorage.getItem(USERS_KEY);
    const users = rawUsers ? JSON.parse(rawUsers) as Array<AuthUser & { senha: string }> : [];

    if (users.length > 0) {
      return users;
    }

    return [
      {
        nome: 'Usuario Demo',
        email: 'demo@email.com',
        senha: '123456',
      },
    ];
  }
}
