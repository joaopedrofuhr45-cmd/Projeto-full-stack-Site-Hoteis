import { Component, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../../../core/auth/auth.service';
import { TravelCatalogService } from '../../../catalogo/services/travel-catalog.service';
import { DashboardCard } from '../../../catalogo/models/catalogo.models';
import { ButtonComponent } from '../../../../shared/components/button/button.component';

@Component({
  selector: 'app-dashboard',
  imports: [ButtonComponent],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss',
})
export class DashboardComponent {
  private readonly authService = inject(AuthService);
  private readonly catalogService = inject(TravelCatalogService);
  private readonly router = inject(Router);
  readonly usuario = this.authService.usuario;
  readonly cards = signal<DashboardCard[]>([]);
  readonly loading = signal(true);

  constructor() {
    this.catalogService.getDashboardCards().subscribe(cards => {
      this.cards.set(cards);
      this.loading.set(false);
    });
  }

  sair(): void {
    this.authService.logout().subscribe(() => {
      this.router.navigateByUrl('/login');
    });
  }
}
