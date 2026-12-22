import { CurrencyPipe, DatePipe } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { Component, computed, inject, input, signal } from '@angular/core';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { DomSanitizer } from '@angular/platform-browser';
import { catchError, of, switchMap } from 'rxjs';
import { ReservaService } from '../../../reservas/services/reserva.service';
import { TravelCatalogService } from '../../services/travel-catalog.service';

const UM_DIA_MS = 24 * 60 * 60 * 1000;

// AAAA-MM-DD no fuso local, daqui a `dias` dias.
function dataLocal(dias: number): string {
  return new Date(Date.now() + dias * UM_DIA_MS).toLocaleDateString('en-CA');
}

@Component({
  selector: 'app-hotel-detalhe',
  imports: [CurrencyPipe, DatePipe, FormsModule, RouterLink],
  templateUrl: './hotel-detalhe.component.html',
  styleUrl: './hotel-detalhe.component.scss',
})
export class HotelDetalheComponent {
  private readonly catalogo = inject(TravelCatalogService);
  private readonly reservas = inject(ReservaService);
  private readonly sanitizer = inject(DomSanitizer);

  readonly id = input.required<string>();
  // undefined = carregando, null = não encontrado
  readonly hotel = toSignal(
    toObservable(this.id).pipe(
      switchMap(id => this.catalogo.hotel(id).pipe(catchError(() => of(null)))),
    ),
  );
  private readonly passagens = toSignal(this.catalogo.passagens().pipe(catchError(() => of([]))), {
    initialValue: [],
  });
  readonly voos = computed(() => this.passagens().filter(p => p.destino === this.hotel()?.cidade));

  readonly hoje = dataLocal(0);
  readonly checkIn = signal(dataLocal(7));
  readonly checkOut = signal(dataLocal(10));
  readonly viajantes = signal(2);
  readonly quartos = signal(1);

  readonly noites = computed(() => {
    const dias = (Date.parse(this.checkOut()) - Date.parse(this.checkIn())) / UM_DIA_MS;
    return dias > 0 ? Math.round(dias) : 0;
  });
  // Só uma prévia: o valor cobrado é recalculado pela API.
  readonly total = computed(() => (this.hotel()?.preco ?? 0) * this.noites() * this.quartos());

  readonly enviando = signal(false);
  readonly confirmado = signal(false);
  readonly erro = signal('');

  // Só números entram na URL, por isso é seguro liberar o iframe.
  readonly mapa = computed(() => {
    const { latitude: lat, longitude: lon } = this.hotel() ?? {};
    if (typeof lat !== 'number' || typeof lon !== 'number') return null;
    const caixa = [lon - 0.02, lat - 0.012, lon + 0.02, lat + 0.012].join(',');
    return this.sanitizer.bypassSecurityTrustResourceUrl(
      `https://www.openstreetmap.org/export/embed.html?bbox=${caixa}&marker=${lat},${lon}`,
    );
  });

  reservar(): void {
    const hotel = this.hotel();
    if (!hotel || this.enviando()) return;
    this.enviando.set(true);
    this.erro.set('');

    this.reservas
      .criar({
        tipo: 'hotel',
        hotelId: hotel.id,
        checkIn: this.checkIn(),
        checkOut: this.checkOut(),
        quartos: this.quartos(),
        viajantes: this.viajantes(),
      })
      .subscribe({
        next: () => {
          this.enviando.set(false);
          this.confirmado.set(true);
        },
        error: (e: HttpErrorResponse) => {
          this.enviando.set(false);
          this.erro.set(e.error?.message ?? 'Não foi possível reservar. Tente de novo.');
        },
      });
  }

  alterar(): void {
    this.confirmado.set(false);
    this.erro.set('');
  }
}
