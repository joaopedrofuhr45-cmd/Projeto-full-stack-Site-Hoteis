import { CurrencyPipe, DatePipe } from '@angular/common';
import { Component, computed, inject, input, signal } from '@angular/core';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { catchError, of, switchMap } from 'rxjs';
import { RevealDirective } from '../../../../shared/directives/reveal.directive';
import { TravelCatalogService } from '../../services/travel-catalog.service';

@Component({
  selector: 'app-passagem-detalhe',
  imports: [CurrencyPipe, DatePipe, FormsModule, RevealDirective, RouterLink],
  templateUrl: './passagem-detalhe.component.html',
})
export class PassagemDetalheComponent {
  private readonly catalogo = inject(TravelCatalogService);
  private readonly router = inject(Router);

  readonly id = input.required<string>();
  readonly voo = toSignal(
    toObservable(this.id).pipe(
      switchMap(id => this.catalogo.passagem(id).pipe(catchError(() => of(null)))),
    ),
  );
  private readonly todos = toSignal(this.catalogo.hoteis().pipe(catchError(() => of([]))), {
    initialValue: [],
  });
  readonly hoteis = computed(() => this.todos().filter(h => h.cidade === this.voo()?.destino));

  readonly viajantes = signal(1);
  readonly total = computed(() => (this.voo()?.precoComDesconto ?? 0) * this.viajantes());

  chegada(partida: string, minutos: number): Date {
    return new Date(Date.parse(partida) + minutos * 60_000);
  }

  comprar(): void {
    const voo = this.voo();
    if (!voo?.disponivel) return;
    this.router.navigate(['/pagamento'], {
      queryParams: { tipo: 'passagem', id: voo.id, viajantes: this.viajantes() },
    });
  }
}
