import { Injectable, Inject } from '@nestjs/common';
import { IUsuarioRepository, USUARIO_REPOSITORY } from '../domain/usuario.repository.interface';
import { UsuarioMapper, UsuarioResponseDTO } from '../domain/usuario.dto';
import { NotFoundError } from '../../../shared/errors/not-found.error';

@Injectable()
export class PerfilUsuarioUseCase {
  constructor(
    @Inject(USUARIO_REPOSITORY)
    private readonly repository: IUsuarioRepository,
  ) {}

  async execute(id: number): Promise<UsuarioResponseDTO> {
    const usuario = await this.repository.findById(id);
    if (!usuario) throw new NotFoundError('Usuário não encontrado');
    return UsuarioMapper.toDTO(usuario);
  }
}
