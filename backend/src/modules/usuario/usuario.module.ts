import { Module } from '@nestjs/common';
import { UsuarioController } from './usuario.controller';
import { UsuarioService } from './usuario.service';
import { UsuarioRepository } from './repositories/usuario.repository';
import { USUARIO_REPOSITORY } from './repositories/usuario.repository.interface';

@Module({
  controllers: [UsuarioController],
  providers: [
    UsuarioService,
    { provide: USUARIO_REPOSITORY, useClass: UsuarioRepository },
  ],
})
export class UsuarioModule {}
