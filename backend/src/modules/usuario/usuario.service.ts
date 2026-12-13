import { Injectable, Inject } from '@nestjs/common';
import { hash, compare } from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { IUsuarioRepository, USUARIO_REPOSITORY } from './repositories/usuario.repository.interface';
import {
  UsuarioCadastroDTO,
  UsuarioLoginDTO,
  UsuarioMapper,
  UsuarioResponseDTO,
} from './dto/usuario.dto';
import { UsuarioEntity } from './entities/usuario.entity';
import { ConflictError } from '../../shared/errors/conflict.error';
import { UnauthorizedError } from '../../shared/errors/unauthorized.error';
import { NotFoundError } from '../../shared/errors/not-found.error';

// O token volta só para o controller, que o entrega no cookie httpOnly.
// Ele nunca vai no corpo da resposta.
export interface AutenticacaoResult {
  token: string;
  usuario: UsuarioResponseDTO;
}

@Injectable()
export class UsuarioService {
  constructor(
    @Inject(USUARIO_REPOSITORY)
    private readonly repository: IUsuarioRepository,
  ) {}

  async cadastrar(dados: UsuarioCadastroDTO): Promise<AutenticacaoResult> {
    const emailExistente = await this.repository.findByEmail(dados.email);
    if (emailExistente) throw new ConflictError('Email já cadastrado');

    const senhaHash = await hash(dados.senha, 10);

    const usuario = await this.repository.cadastrar({
      nome: dados.nome,
      email: dados.email,
      senha: senhaHash,
    });

    return { token: this.gerarToken(usuario), usuario: UsuarioMapper.toDTO(usuario) };
  }

  async login(dados: UsuarioLoginDTO): Promise<AutenticacaoResult> {
    const usuario = await this.repository.findByEmail(dados.email);

    // Mensagem genérica proposital — não revela se o email existe
    if (!usuario) throw new UnauthorizedError('Email ou senha inválidos');

    const senhaCorreta = await compare(dados.senha, usuario.getSenhaHash);
    if (!senhaCorreta) throw new UnauthorizedError('Email ou senha inválidos');

    return { token: this.gerarToken(usuario), usuario: UsuarioMapper.toDTO(usuario) };
  }

  async perfil(id: number): Promise<UsuarioResponseDTO> {
    const usuario = await this.repository.findById(id);
    if (!usuario) throw new NotFoundError('Usuário não encontrado');
    return UsuarioMapper.toDTO(usuario);
  }

  private gerarToken(usuario: UsuarioEntity): string {
    const secret = process.env.JWT_SECRET;
    if (!secret) throw new Error('JWT_SECRET não configurado');

    return jwt.sign(
      { id: usuario.getId, email: usuario.getEmail },
      secret,
      { expiresIn: '1d' },
    );
  }
}
