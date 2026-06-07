import { CanActivate, ExecutionContext, Injectable } from '@nestjs/common';
import * as jwt from 'jsonwebtoken';
import { UnauthorizedError } from '../errors/unauthorized.error';

@Injectable()
export class AuthGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest();
    const authHeader = request.headers.authorization;

    if (!authHeader) {
      throw new UnauthorizedError('Token não fornecido');
    }

    const parts = authHeader.split(' ');
    if (parts.length !== 2 || parts[0] !== 'Bearer') {
      throw new UnauthorizedError('Formato de token inválido. Use "Bearer <token>"');
    }

    const token = parts[1];
    const secret = process.env.JWT_SECRET;

    if (!secret) {
      console.error('JWT_SECRET não configurado no ambiente');
      throw new Error('Erro interno de configuração');
    }

    try {
      const decoded = jwt.verify(token, secret) as any;
      request.userId = decoded.id;
      return true;
    } catch (err) {
      throw new UnauthorizedError('Token inválido ou expirado');
    }
  }
}
