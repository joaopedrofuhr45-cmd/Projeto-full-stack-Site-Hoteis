import { CurrencyPipe, DatePipe } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import { takeUntilDestroyed, toObservable, toSignal } from '@angular/core/rxjs-interop';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { catchError, debounceTime, of, switchMap, tap } from 'rxjs';
import { Hotel, HotelFiltro, Passagem } from '../../../catalogo/models/catalogo.models';
import { TravelCatalogService } from '../../../catalogo/services/travel-catalog.service';
import { RevealDirective } from '../../../../shared/directives/reveal.directive';
import { BannerCarouselComponent } from '../../components/banner-carousel/banner-carousel.component';

const SEM_FILTRO: HotelFiltro = { busca: '', precoMax: null, estrelas: null, ordem: '' };

@Component({
  selector: 'app-dashboard',
  imports: [BannerCarouselComponent, CurrencyPipe, DatePipe, FormsModule, RevealDirective, RouterLink],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss',
})
export class DashboardComponent {
  private readonly catalogo = inject(TravelCatalogService);

  private readonly todos = toSignal(this.catalogo.hoteis().pipe(catchError(() => of([]))), {
    initialValue: [] as Hotel[],
  });
  readonly banners = toSignal(this.catalogo.banners(), { initialValue: [] });
  readonly filtro = signal<HotelFiltro>(SEM_FILTRO);
  readonly hoteis = signal<Hotel[]>([]);
  readonly passagens = signal<Passagem[]>([]);
  // A busca por destino também vale para os voos.
  readonly voos = computed(() => {
    const termo = this.filtro().busca.trim().toLowerCase();
    const doDestino = this.passagens().filter(p => p.destino.toLowerCase().includes(termo));
    return doDestino.length ? doDestino : this.passagens();
  });
  // Um destino por cidade, com a foto do primeiro hotel dela.
  readonly destaque = computed(() => this.todos().find((h) => h.destaque) ?? this.todos()[0] ?? null);

  readonly destinos = computed(() => {
    const porCidade = new Map<string, string>();
    for (const h of this.todos()) if (h.cidade && !porCidade.has(h.cidade)) porCidade.set(h.cidade, h.imagem);
    return [...porCidade].slice(0, 4).map(([cidade, imagem]) => ({ cidade, imagem }));
  });
  readonly carregando = signal(true);
  readonly erro = signal(false);

  constructor() {
    // switchMap descarta a resposta antiga quando o usuário continua digitando.
    toObservable(this.filtro)
      .pipe(
        tap(() => this.carregando.set(true)),
        debounceTime(250),
        switchMap(filtro =>
          this.catalogo.hoteis(filtro).pipe(
            tap(() => this.erro.set(false)),
            catchError(() => {
              this.erro.set(true);
              return of([]);
            }),
          ),
        ),
        takeUntilDestroyed(),
      )
      .subscribe(hoteis => {
        this.hoteis.set(hoteis);
        this.carregando.set(false);
      });

    this.catalogo
      .passagens()
      .pipe(catchError(() => of([])))
      .subscribe(passagens => this.passagens.set(passagens));
  }

  irPara(cidade: string): void {
    this.filtrar({ busca: cidade });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  filtrar(mudanca: Partial<HotelFiltro>): void {
    this.filtro.update(atual => ({ ...atual, ...mudanca }));
  }

  limpar(): void {
    this.filtro.set(SEM_FILTRO);
  }
}
