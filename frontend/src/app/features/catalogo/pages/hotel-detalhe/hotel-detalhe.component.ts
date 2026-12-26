import { CurrencyPipe, DatePipe } from '@angular/common';
import { Component, computed, inject, input, linkedSignal } from '@angular/core';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { DomSanitizer } from '@angular/platform-browser';
import { catchError, of, switchMap } from 'rxjs';
import { IconeComodidadeComponent } from '../../../../shared/components/icone-comodidade/icone-comodidade.component';
import { RevealDirective } from '../../../../shared/directives/reveal.directive';
import { TravelCatalogService } from '../../services/travel-catalog.service';

const UM_DIA_MS = 24 * 60 * 60 * 1000;

// AAAA-MM-DD no fuso local, daqui a `dias` dias.
function dataLocal(dias: number): string {
  return new Date(Date.now() + dias * UM_DIA_MS).toLocaleDateString('en-CA');
}

@Component({
  selector: 'app-hotel-detalhe',
  imports: [CurrencyPipe, DatePipe, FormsModule, IconeComodidadeComponent, RevealDirective, RouterLink],
  templateUrl: './hotel-detalhe.component.html',
  styleUrl: './hotel-detalhe.component.scss',
})
export class HotelDetalheComponent {
  private readonly catalogo = inject(TravelCatalogService);
  private readonly router = inject(Router);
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
  // Vindos da busca da home (?entrada=&saida=&hospedes=); sem eles, um padrão razoável.
  readonly entrada = input<string>();
  readonly saida = input<string>();
  readonly hospedes = input<string>();
  readonly checkIn = linkedSignal(() => this.entrada() || dataLocal(7));
  readonly checkOut = linkedSignal(() => this.saida() || dataLocal(10));
  readonly viajantes = linkedSignal(() => Number(this.hospedes()) || 2);
  readonly quartos = linkedSignal(() => 1);

  readonly noites = computed(() => {
    const dias = (Date.parse(this.checkOut()) - Date.parse(this.checkIn())) / UM_DIA_MS;
    return dias > 0 ? Math.round(dias) : 0;
  });
  // Só uma prévia: o valor cobrado é recalculado pela API.
  readonly total = computed(() => (this.hotel()?.preco ?? 0) * this.noites() * this.quartos());

  // Só números entram na URL, por isso é seguro liberar o iframe.
  readonly mapa = computed(() => {
    const { latitude: lat, longitude: lon } = this.hotel() ?? {};
    if (typeof lat !== 'number' || typeof lon !== 'number') return null;
    const caixa = [lon - 0.02, lat - 0.012, lon + 0.02, lat + 0.012].join(',');
    return this.sanitizer.bypassSecurityTrustResourceUrl(
      `https://www.openstreetmap.org/export/embed.html?bbox=${caixa}&marker=${lat},${lon}`,
    );
  });

  // O pagamento é uma etapa própria: aqui só levamos o que foi escolhido.
  reservar(): void {
    const hotel = this.hotel();
    if (!hotel || !this.noites()) return;
    this.router.navigate(['/pagamento'], {
      queryParams: {
        tipo: 'hotel',
        id: hotel.id,
        checkIn: this.checkIn(),
        checkOut: this.checkOut(),
        quartos: this.quartos(),
        viajantes: this.viajantes(),
      },
    });
  }
}
