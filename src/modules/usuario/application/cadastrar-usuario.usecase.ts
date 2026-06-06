import { Injectable, Inject } from '@nestjs/common';
import { hash } from 'bcryptjs';
import { IUsuarioRepository, USUARIO_REPOSITORY } from '../domain/usuario.repository.interface';
import { UsuarioCadastroDTO, UsuarioMapper } from '../domain/usuario.dto';
import { ConflictError } from '../../../shared/errors/conflict.error';

@Injectable()
export class CadastrarUsuarioUseCase {
  constructor(
    @Inject(USUARIO_REPOSITORY)
    private readonly repository: IUsuarioRepository,
  ) {}

  async execute(dados: UsuarioCadastroDTO) {
    const emailExistente = await this.repository.findByEmail(dados.email);
    if (emailExistente) throw new ConflictError('Email já cadastrado');

    const senhaHash = await hash(dados.senha, 10);

    const usuario = await this.repository.cadastrar({
      nome: dados.nome,
      email: dados.email,
      senha: senhaHash,
    });

    return UsuarioMapper.toDTO(usuario);
  }
}
