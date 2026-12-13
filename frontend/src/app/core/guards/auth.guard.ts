import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { firstValueFrom } from 'rxjs';
import { AuthService } from '../auth/auth.service';

export const authGuard: CanActivateFn = async () => {
  const authService = inject(AuthService);
  const router = inject(Router);

  // Sem sessão em memória (ex.: recarregou a página), tenta restaurar pelo cookie.
  const logado = await firstValueFrom(authService.carregarSessao());

  if (logado) {
    return true;
  }

  return router.createUrlTree(['/login']);
};
