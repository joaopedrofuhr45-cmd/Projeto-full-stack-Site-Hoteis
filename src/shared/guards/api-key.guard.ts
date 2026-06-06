import { CanActivate, ExecutionContext, Injectable } from '@nestjs/common';
import { UnauthorizedError } from '../errors/unauthorized.error';

@Injectable()
export class ApiKeyGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest();
    const apiKey = request.headers['x-api-key'];

    if (!apiKey) throw new UnauthorizedError('API Key não fornecida');
    if (apiKey !== process.env.API_KEY) throw new UnauthorizedError('API Key inválida');

    return true;
  }
}
