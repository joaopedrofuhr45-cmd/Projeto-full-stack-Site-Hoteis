import { HttpInterceptorFn } from '@angular/common/http';

// Faz o navegador enviar o cookie httpOnly nas chamadas à API.
// Não há header Authorization: o token não é acessível ao JavaScript.
export const credentialsInterceptor: HttpInterceptorFn = (request, next) => {
  if (!request.url.startsWith('/api')) {
    return next(request);
  }

  return next(request.clone({ withCredentials: true }));
};
