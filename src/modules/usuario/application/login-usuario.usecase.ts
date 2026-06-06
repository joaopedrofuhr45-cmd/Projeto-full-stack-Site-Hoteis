import { Injectable, Inject } from '@nestjs/common';
import { compare } from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { IUsuarioRepository, USUARIO_REPOSITORY } from '../domain/usuario.repository.interface';
import { UsuarioLoginDTO, AuthResponseDTO } from '../domain/usuario.dto';
import { UnauthorizedError } from '../../../shared/errors/unauthorized.error';

@Injectable()
export class LoginUsuarioUseCase {
  constructor(
    @Inject(USUARIO_REPOSITORY)
    private readonly repository: IUsuarioRepository,
  ) {}

  async execute(dados: UsuarioLoginDTO): Promise<AuthResponseDTO> {
    const usuario = await this.repository.findByEmail(dados.email);

    // Mensagem genérica proposital — não revela se o email existe
    if (!usuario) throw new UnauthorizedError('Email ou senha inválidos');

    const senhaCorreta = await compare(dados.senha, usuario.getSenhaHash);
    if (!senhaCorreta) throw new UnauthorizedError('Email ou senha inválidos');

    const secret = process.env.JWT_SECRET;
    if (!secret) throw new Error('JWT_SECRET não configurado');

    const token = jwt.sign(
      { id: usuario.getId, email: usuario.getEmail },
      secret,
      { expiresIn: '1d' },
    );

    return {
      token,
      usuario: {
        id: usuario.getId,
        nome: usuario.getNome,
        nomeFormatado: usuario.nomeFormatado(),
        email: usuario.getEmail,
      },
    };
  }
}
