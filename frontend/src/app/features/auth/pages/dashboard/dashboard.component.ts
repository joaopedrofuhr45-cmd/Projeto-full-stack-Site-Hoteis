import { Component, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../../../core/services/auth.service';
import { DashboardCard, TravelCatalogService } from '../../../../core/services/travel-catalog.service';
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
  readonly session = this.authService.session;
  readonly cards = signal<DashboardCard[]>([]);
  readonly loading = signal(true);

  constructor() {
    this.catalogService.getDashboardCards().subscribe(cards => {
      this.cards.set(cards);
      this.loading.set(false);
    });
  }

  sair(): void {
    this.authService.logout();
    this.router.navigateByUrl('/login');
  }
}
