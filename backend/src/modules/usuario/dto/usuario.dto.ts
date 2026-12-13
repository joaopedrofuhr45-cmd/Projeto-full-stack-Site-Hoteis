import { z } from 'zod';
import { UsuarioEntity } from '../entities/usuario.entity';

// --- Response DTO ---
export interface UsuarioResponseDTO {
  id: number;
  nome: string;
  nomeFormatado: string;
  email: string;
  diasCadastrado: number;
  criadoEm: string;
}

// --- Auth DTO ---
// O JWT não vai no corpo: ele é entregue no cookie httpOnly `access_token`.
export interface AuthResponseDTO {
  usuario: UsuarioResponseDTO;
}

// --- Schemas Zod ---
export const UsuarioCadastroSchema = z.object({
  nome: z.string().min(3, 'Nome deve ter ao menos 3 caracteres').max(50),
  email: z.string().email('Email inválido'),
  senha: z
    .string()
    .min(6, 'Senha deve ter ao menos 6 caracteres')
    .max(20, 'Senha deve ter no máximo 20 caracteres'),
});

export const UsuarioLoginSchema = z.object({
  email: z.string().email('Email inválido'),
  senha: z.string().min(1, 'Senha é obrigatória'),
});

export type UsuarioCadastroDTO = z.infer<typeof UsuarioCadastroSchema>;
export type UsuarioLoginDTO = z.infer<typeof UsuarioLoginSchema>;

// --- Mapper ---
export class UsuarioMapper {
  static toEntity(data: {
    id: number;
    nome: string;
    email: string;
    senha: string; // vem do banco já como hash
    criadoEm: Date;
  }): UsuarioEntity {
    return new UsuarioEntity({
      id: data.id,
      nome: data.nome,
      email: data.email,
      senhaHash: data.senha,
      criadoEm: data.criadoEm,
    });
  }

  static toDTO(u: UsuarioEntity): UsuarioResponseDTO {
    return {
      id: u.getId,
      nome: u.getNome,
      nomeFormatado: u.nomeFormatado(),
      email: u.getEmail,
      diasCadastrado: u.diasDesdeOCadastro(),
      criadoEm: u.getCriadoEm.toISOString(),
    };
  }
}
