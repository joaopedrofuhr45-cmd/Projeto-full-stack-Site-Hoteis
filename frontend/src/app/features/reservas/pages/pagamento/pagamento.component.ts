import { CurrencyPipe, DatePipe } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { Component, computed, inject, input, signal } from '@angular/core';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { catchError, of, switchMap } from 'rxjs';
import { Hotel, Passagem } from '../../../catalogo/models/catalogo.models';
import { TravelCatalogService } from '../../../catalogo/services/travel-catalog.service';
import { RevealDirective } from '../../../../shared/directives/reveal.directive';
import { NovaReserva, ReservaService } from '../../services/reserva.service';

const UM_DIA_MS = 24 * 60 * 60 * 1000;

type Metodo = 'cartao' | 'pix' | 'boleto';

@Component({
  selector: 'app-pagamento',
  imports: [CurrencyPipe, DatePipe, FormsModule, RevealDirective, RouterLink],
  templateUrl: './pagamento.component.html',
  styleUrl: './pagamento.component.scss',
})
export class PagamentoComponent {
  private readonly catalogo = inject(TravelCatalogService);
  private readonly reservas = inject(ReservaService);
  private readonly router = inject(Router);

  // Tudo chega pela URL (?tipo=hotel&id=1&checkIn=...), vindo da página do hotel ou do voo.
  readonly tipo = input<string>();
  readonly id = input<string>();
  readonly checkIn = input<string>();
  readonly checkOut = input<string>();
  readonly quartos = input<string>();
  readonly viajantes = input<string>();

  readonly metodos: { id: Metodo; nome: string; detalhe: string }[] = [
    { id: 'cartao', nome: 'Cartão de crédito', detalhe: 'Visa, Mastercard, Elo' },
    { id: 'pix', nome: 'Pix', detalhe: 'Pagamento instantâneo' },
    { id: 'boleto', nome: 'Boleto bancário', detalhe: 'Compensação em até 3 dias úteis' },
  ];
  readonly metodo = signal<Metodo>('cartao');

  // undefined = carregando, null = não encontrado ou link inválido
  readonly item = toSignal(
    toObservable(computed(() => ({ tipo: this.tipo(), id: this.id() }))).pipe(
      switchMap(({ tipo, id }) => {
        if (!id) return of(null);
        if (tipo === 'hotel') return this.catalogo.hotel(id).pipe(catchError(() => of(null)));
        if (tipo === 'passagem') return this.catalogo.passagem(id).pipe(catchError(() => of(null)));
        return of(null);
      }),
    ),
  );

  readonly hotel = computed(() => (this.tipo() === 'hotel' ? (this.item() as Hotel | null | undefined) : null));
  readonly voo = computed(() => (this.tipo() === 'passagem' ? (this.item() as Passagem | null | undefined) : null));

  readonly pessoas = computed(() => Number(this.viajantes()) || 1);
  readonly nQuartos = computed(() => Number(this.quartos()) || 1);
  readonly noites = computed(() => {
    const dias = (Date.parse(this.checkOut() ?? '') - Date.parse(this.checkIn() ?? '')) / UM_DIA_MS;
    return dias > 0 ? Math.round(dias) : 0;
  });
  // Só uma prévia: o valor cobrado é recalculado pela API.
  readonly total = computed(() => {
    const h = this.hotel();
    if (h) return h.preco * this.noites() * this.nQuartos();
    const v = this.voo();
    return v ? v.precoComDesconto * this.pessoas() : 0;
  });
  readonly pronto = computed(() => (this.hotel() ? this.noites() > 0 : !!this.voo()?.disponivel));

  readonly enviando = signal(false);
  readonly erro = signal('');

  concluir(): void {
    if (!this.pronto() || this.enviando()) return;
    const h = this.hotel();
    const v = this.voo();
    const dados: NovaReserva | null = h
      ? {
          tipo: 'hotel',
          hotelId: h.id,
          checkIn: this.checkIn()!,
          checkOut: this.checkOut()!,
          quartos: this.nQuartos(),
          viajantes: this.pessoas(),
        }
      : v
        ? { tipo: 'passagem', passagemId: v.id, viajantes: this.pessoas() }
        : null;
    if (!dados) return;

    this.enviando.set(true);
    this.erro.set('');
    this.reservas.criar(dados).subscribe({
      next: () => this.router.navigateByUrl('/minhas-viagens'),
      error: (e: HttpErrorResponse) => {
        this.enviando.set(false);
        this.erro.set(e.error?.message ?? 'Não foi possível concluir. Tente de novo.');
      },
    });
  }
}
