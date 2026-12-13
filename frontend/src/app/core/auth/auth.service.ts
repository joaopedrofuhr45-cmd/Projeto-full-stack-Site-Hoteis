import { HttpClient } from '@angular/common/http';
import { Injectable, inject, signal } from '@angular/core';
import { Observable, catchError, map, of, tap } from 'rxjs';
import {
  AuthResponse,
  AuthUser,
  LoginRequest,
  RegisterRequest,
} from '../../features/auth/models/auth.models';

// O JWT vive no cookie httpOnly `access_token`, setado pelo backend.
// O front nunca lê nem guarda o token: só mantém os dados do usuário logado.
@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private readonly http = inject(HttpClient);

  readonly usuario = signal<AuthUser | null>(null);

  login(data: LoginRequest): Observable<AuthUser> {
    return this.http
      .post<AuthResponse>('/api/usuarios/login', data)
      .pipe(
        map(resposta => resposta.usuario),
        tap(usuario => this.usuario.set(usuario)),
      );
  }

  register(data: RegisterRequest): Observable<AuthUser> {
    return this.http
      .post<AuthResponse>('/api/usuarios/cadastro', data)
      .pipe(
        map(resposta => resposta.usuario),
        tap(usuario => this.usuario.set(usuario)),
      );
  }

  logout(): Observable<void> {
    return this.http
      .post('/api/usuarios/logout', {})
      .pipe(
        map(() => undefined),
        catchError(() => of(undefined)),
        tap(() => this.usuario.set(null)),
      );
  }

  // Restaura a sessão a partir do cookie: se o cookie for válido, /perfil responde.
  carregarSessao(): Observable<boolean> {
    if (this.usuario()) {
      return of(true);
    }

    return this.http.get<AuthUser>('/api/usuarios/perfil').pipe(
      map(usuario => {
        this.usuario.set(usuario);
        return true;
      }),
      catchError(() => of(false)),
    );
  }

  isLoggedIn(): boolean {
    return this.usuario() !== null;
  }
}
