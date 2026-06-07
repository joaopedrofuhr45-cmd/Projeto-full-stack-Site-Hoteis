import { Module } from '@nestjs/common';
import { UsuarioController } from './usuario.controller';
import { CadastrarUsuarioUseCase } from './application/cadastrar-usuario.usecase';
import { LoginUsuarioUseCase } from './application/login-usuario.usecase';
import { PerfilUsuarioUseCase } from './application/perfil-usuario.usecase';
import { UsuarioRepository } from './infrastructure/usuario.repository';
import { USUARIO_REPOSITORY } from './domain/usuario.repository.interface';

@Module({
  controllers: [UsuarioController],
  providers: [
    CadastrarUsuarioUseCase,
    LoginUsuarioUseCase,
    PerfilUsuarioUseCase,
    { provide: USUARIO_REPOSITORY, useClass: UsuarioRepository },
  ],
})
export class UsuarioModule {}
