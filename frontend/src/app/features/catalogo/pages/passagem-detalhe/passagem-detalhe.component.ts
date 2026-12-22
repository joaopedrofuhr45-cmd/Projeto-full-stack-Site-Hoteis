import { CurrencyPipe, DatePipe } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { Component, computed, inject, input, signal } from '@angular/core';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { catchError, of, switchMap } from 'rxjs';
import { ReservaService } from '../../../reservas/services/reserva.service';
import { TravelCatalogService } from '../../services/travel-catalog.service';

@Component({
  selector: 'app-passagem-detalhe',
  imports: [CurrencyPipe, DatePipe, FormsModule, RouterLink],
  templateUrl: './passagem-detalhe.component.html',
})
export class PassagemDetalheComponent {
  private readonly catalogo = inject(TravelCatalogService);
  private readonly reservas = inject(ReservaService);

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

  readonly enviando = signal(false);
  readonly confirmado = signal(false);
  readonly erro = signal('');

  chegada(partida: string, minutos: number): Date {
    return new Date(Date.parse(partida) + minutos * 60_000);
  }

  comprar(): void {
    const voo = this.voo();
    if (!voo || this.enviando()) return;
    this.enviando.set(true);
    this.erro.set('');

    this.reservas
      .criar({ tipo: 'passagem', passagemId: voo.id, viajantes: this.viajantes() })
      .subscribe({
        next: () => {
          this.enviando.set(false);
          this.confirmado.set(true);
        },
        error: (e: HttpErrorResponse) => {
          this.enviando.set(false);
          this.erro.set(e.error?.message ?? 'Não foi possível comprar. Tente de novo.');
        },
      });
  }

  alterar(quantidade: number): void {
    this.viajantes.set(quantidade);
    this.confirmado.set(false);
    this.erro.set('');
  }
}
