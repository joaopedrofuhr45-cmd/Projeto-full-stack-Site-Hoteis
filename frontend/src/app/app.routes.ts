import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';
import { AuthLayoutComponent } from './core/layouts/auth-layout/auth-layout.component';
import { LoginComponent } from './features/auth/pages/login/login.component';
import { RegisterComponent } from './features/auth/pages/register/register.component';

export const routes: Routes = [
  {
    path: '',
    component: AuthLayoutComponent,
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'login' },
      { path: 'login', component: LoginComponent },
      { path: 'cadastro', component: RegisterComponent },
    ],
  },
  {
    path: '',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./core/layouts/app-layout/app-layout.component').then(m => m.AppLayoutComponent),
    children: [
      {
        path: 'dashboard',
        title: 'Explorar',
        loadComponent: () =>
          import('./features/dashboard/pages/dashboard/dashboard.component').then(m => m.DashboardComponent),
      },
      {
        path: 'hoteis/:id',
        title: 'Hotel',
        loadComponent: () =>
          import('./features/catalogo/pages/hotel-detalhe/hotel-detalhe.component').then(m => m.HotelDetalheComponent),
      },
      {
        path: 'passagens/:id',
        title: 'Passagem',
        loadComponent: () =>
          import('./features/catalogo/pages/passagem-detalhe/passagem-detalhe.component').then(m => m.PassagemDetalheComponent),
      },
      {
        path: 'pagamento',
        title: 'Pagamento',
        loadComponent: () =>
          import('./features/reservas/pages/pagamento/pagamento.component').then(m => m.PagamentoComponent),
      },
      {
        path: 'minhas-viagens',
        title: 'Minhas viagens',
        loadComponent: () =>
          import('./features/reservas/pages/minhas-viagens/minhas-viagens.component').then(m => m.MinhasViagensComponent),
      },
    ],
  },
  { path: '**', redirectTo: 'login' },
];
