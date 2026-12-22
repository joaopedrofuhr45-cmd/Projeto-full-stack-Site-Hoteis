import { Component, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { AuthService } from '../../auth/auth.service';

@Component({
  selector: 'app-layout',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <header class="topo">
      <nav class="container">
        <a routerLink="/dashboard" class="marca">Hotel &amp; Travel</a>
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
    .topo { position: sticky; top: 0; z-index: 10; background: rgba(5, 5, 5, 0.94); border-bottom: 1px solid var(--linha-ouro); backdrop-filter: blur(8px); }
    nav { display: flex; align-items: center; flex-wrap: wrap; gap: 24px; min-height: 68px; font-weight: 500; color: #cfc9bd; }
    .marca { font-family: var(--titulo); font-size: 1.4rem; font-weight: 600; color: var(--ouro-claro); margin-right: auto; }
    nav a.ativo { color: var(--ouro-claro); }
    .quem { color: var(--suave); }
    .btn { min-height: 38px; }
    .rodape { margin-top: auto; background: var(--fundo-fundo); border-top: 1px solid var(--linha-ouro); color: var(--suave); padding-block: 44px 24px; }
    .grade-rodape { display: grid; grid-template-columns: 2fr 1fr 1fr; gap: 28px; }
    .grade-rodape strong { display: block; margin-bottom: 10px; color: var(--ouro-claro); }
    .grade-rodape strong.marca { font-size: 1.2rem; margin-right: 0; }
    .grade-rodape a { display: block; margin-bottom: 6px; }
    .grade-rodape a:hover { color: var(--texto); }
    .legal { margin-top: 30px; padding-top: 18px; border-top: 1px solid var(--linha); font-size: 0.85rem; }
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
