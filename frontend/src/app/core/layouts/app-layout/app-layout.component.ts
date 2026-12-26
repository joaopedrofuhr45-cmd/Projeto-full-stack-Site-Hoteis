import { Component, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { AuthService } from '../../auth/auth.service';

@Component({
  selector: 'app-layout',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <header class="topo">
      <nav class="container">
        <a routerLink="/dashboard" class="marca"><svg class="logo" viewBox="0 0 24 24" aria-hidden="true"><path d="M2 20v-8a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v8"/><path d="M4 10V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v4"/><path d="M12 4v6"/><path d="M2 18h20"/></svg>Hotel &amp; Travel</a>
        <a routerLink="/dashboard" routerLinkActive="ativo">Explorar</a>
        <a routerLink="/minhas-viagens" routerLinkActive="ativo">Minhas viagens</a>
        <span class="quem">{{ usuario()?.nomeFormatado }}</span>
        <button type="button" class="btn btn-contorno" (click)="sair()">Sair</button>
      </nav>
    </header>

    <router-outlet />

    <footer class="rodape">
      <div class="container grade-rodape">
        <div>
          <strong class="marca">Hotel &amp; Travel</strong>
          <p>Hotéis e passagens para viajar pelo Brasil.</p>
        </div>
        <div>
          <strong>Explorar</strong>
          <a routerLink="/dashboard">Hotéis e voos</a>
        </div>
        <div>
          <strong>Sua conta</strong>
          <a routerLink="/minhas-viagens">Minhas viagens</a>
          <a href="#" (click)="sair(); $event.preventDefault()">Sair</a>
        </div>
      </div>
      <p class="container legal">Projeto de estudo. Os pagamentos são simulados e nada é cobrado.</p>
    </footer>
  `,
  styles: `
    :host { display: flex; flex-direction: column; min-height: 100vh; }
    router-outlet + * { flex: 1; }
    .topo { position: sticky; top: 0; z-index: 10; background: var(--fundo); border-bottom: 1px solid var(--linha); }
    nav { display: flex; align-items: center; flex-wrap: wrap; gap: 24px; min-height: 64px; color: var(--suave); }
    .marca { display: inline-flex; align-items: center; gap: 8px; font-family: var(--titulo); font-size: 1.375rem; font-weight: 600; color: var(--texto); margin-right: auto; }
    nav a:not(.marca):hover { color: var(--texto); }
    .logo { width: 22px; height: 22px; fill: none; stroke: var(--ouro); stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; }
    nav a.ativo { color: var(--texto); text-decoration: underline; text-decoration-color: var(--ouro); text-decoration-thickness: 2px; text-underline-offset: 8px; }
    .quem { color: var(--mudo); }
    .btn { min-height: 36px; padding: 0 16px; }
    .rodape { margin-top: auto; border-top: 1px solid var(--linha); color: var(--suave); padding-block: 48px 24px; }
    .grade-rodape { display: grid; grid-template-columns: 2fr 1fr 1fr; gap: 32px; }
    .grade-rodape strong { display: block; margin-bottom: 12px; font-weight: 600; color: var(--texto); }
    .grade-rodape strong.marca { font-size: 1.25rem; margin-right: 0; }
    .grade-rodape a { display: block; margin-bottom: 8px; }
    .grade-rodape a:hover { color: var(--texto); }
    .legal { margin-top: 32px; padding-top: 16px; border-top: 1px solid var(--linha); font-size: 0.8125rem; color: var(--mudo); }
    @media (max-width: 620px) {
      nav { gap: 14px; padding-block: 8px; }
      .marca { width: 100%; }
      .quem { display: none; }
      nav .btn { margin-left: auto; }
      .grade-rodape { grid-template-columns: 1fr; }
    }
  `,
})
export class AppLayoutComponent {
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);
  readonly usuario = this.auth.usuario;

  sair(): void {
    this.auth.logout().subscribe(() => this.router.navigateByUrl('/login'));
  }
}
