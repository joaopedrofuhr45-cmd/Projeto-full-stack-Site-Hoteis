import { UsuarioEntity } from '../entities/usuario.entity';

export interface IUsuarioRepository {
  cadastrar(dados: { nome: string; email: string; senha: string }): Promise<UsuarioEntity>;
  findByEmail(email: string): Promise<UsuarioEntity | null>;
  findById(id: number): Promise<UsuarioEntity | null>;
}

export const USUARIO_REPOSITORY = 'IUsuarioRepository';
