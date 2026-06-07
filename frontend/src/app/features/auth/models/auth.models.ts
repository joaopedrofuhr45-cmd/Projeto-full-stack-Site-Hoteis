export interface LoginRequest {
  email: string;
  senha: string;
}

export interface RegisterRequest {
  nome: string;
  email: string;
  senha: string;
}

export interface AuthUser {
  nome: string;
  email: string;
}

export interface AuthSession {
  token: string;
  usuario: AuthUser;
}
