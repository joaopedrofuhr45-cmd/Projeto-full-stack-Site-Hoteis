import { Controller, Post, Get, Body, Request, UseGuards, UsePipes } from '@nestjs/common';
import { CadastrarUsuarioUseCase } from './application/cadastrar-usuario.usecase';
import { LoginUsuarioUseCase } from './application/login-usuario.usecase';
import { PerfilUsuarioUseCase } from './application/perfil-usuario.usecase';
import { AuthGuard } from '../../shared/guards/auth.guard';
import { ZodValidationPipe } from '../../shared/pipes/zod-validation.pipe';
import { UsuarioCadastroSchema, UsuarioCadastroDTO, UsuarioLoginSchema, UsuarioLoginDTO } from './domain/usuario.dto';

interface RequestComUsuario extends Request {
  userId: number;
}

@Controller('api/usuarios')
export class UsuarioController {
  constructor(
    private readonly cadastrar: CadastrarUsuarioUseCase,
    private readonly login: LoginUsuarioUseCase,
    private readonly perfil: PerfilUsuarioUseCase,
  ) {}

  @Post('cadastro')
  @UsePipes(new ZodValidationPipe(UsuarioCadastroSchema))
  cadastrarUsuario(@Body() body: UsuarioCadastroDTO) {
    return this.cadastrar.execute(body);
  }

  @Post('login')
  @UsePipes(new ZodValidationPipe(UsuarioLoginSchema))
  loginUsuario(@Body() body: UsuarioLoginDTO) {
    return this.login.execute(body);
  }

  @Get('perfil')
  @UseGuards(AuthGuard)
  perfilUsuario(@Request() req: RequestComUsuario) {
    return this.perfil.execute(req.userId);
  }
}
