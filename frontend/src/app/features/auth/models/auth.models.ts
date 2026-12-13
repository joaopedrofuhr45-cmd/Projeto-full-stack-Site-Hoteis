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
  id: number;
  nome: string;
  nomeFormatado: string;
  email: string;
  diasCadastrado?: number;
  criadoEm?: string;
}

// A resposta de login/cadastro não traz token: ele vai no cookie httpOnly.
export interface AuthResponse {
  usuario: AuthUser;
}
