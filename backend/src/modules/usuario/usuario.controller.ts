import { Controller, Post, Get, Body, Request, Res, UseGuards, UsePipes } from '@nestjs/common';
import { Response } from 'express';
import { UsuarioService } from './usuario.service';
import { AuthGuard } from '../../shared/guards/auth.guard';
import { ZodValidationPipe } from '../../shared/pipes/zod-validation.pipe';
import {
  UsuarioCadastroSchema,
  UsuarioCadastroDTO,
  UsuarioLoginSchema,
  UsuarioLoginDTO,
  AuthResponseDTO,
} from './dto/usuario.dto';
import {
  AUTH_COOKIE_NAME,
  authCookieOptions,
  clearAuthCookieOptions,
} from '../../shared/utils/auth-cookie.util';

interface RequestComUsuario extends Request {
  userId: number;
}

@Controller('api/usuarios')
export class UsuarioController {
  constructor(private readonly usuarioService: UsuarioService) {}

  @Post('cadastro')
  @UsePipes(new ZodValidationPipe(UsuarioCadastroSchema))
  async cadastrarUsuario(
    @Body() body: UsuarioCadastroDTO,
    @Res({ passthrough: true }) res: Response,
  ): Promise<AuthResponseDTO> {
    const { token, usuario } = await this.usuarioService.cadastrar(body);
    res.cookie(AUTH_COOKIE_NAME, token, authCookieOptions());
    return { usuario };
  }

  @Post('login')
  @UsePipes(new ZodValidationPipe(UsuarioLoginSchema))
  async loginUsuario(
    @Body() body: UsuarioLoginDTO,
    @Res({ passthrough: true }) res: Response,
  ): Promise<AuthResponseDTO> {
    const { token, usuario } = await this.usuarioService.login(body);
    res.cookie(AUTH_COOKIE_NAME, token, authCookieOptions());
    return { usuario };
  }

  @Post('logout')
  logoutUsuario(@Res({ passthrough: true }) res: Response) {
    res.clearCookie(AUTH_COOKIE_NAME, clearAuthCookieOptions());
    return { message: 'Logout realizado' };
  }

  @Get('perfil')
  @UseGuards(AuthGuard)
  perfilUsuario(@Request() req: RequestComUsuario) {
    return this.usuarioService.perfil(req.userId);
  }
}
