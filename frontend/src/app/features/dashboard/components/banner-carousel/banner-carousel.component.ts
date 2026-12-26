import { Component, DestroyRef, computed, effect, inject, input, signal } from '@angular/core';
import { Banner } from '../../../catalogo/models/catalogo.models';

const INTERVALO_MS = 6000;

@Component({
  selector: 'app-banner-carousel',
  templateUrl: './banner-carousel.component.html',
  styleUrl: './banner-carousel.component.scss',
})
export class BannerCarouselComponent {
  readonly banners = input.required<Banner[]>();
  readonly indice = signal(0);
  readonly pausado = signal(false);
  readonly deslocamento = computed(() => `translateX(-${this.indice() * 100}%)`);

  private readonly destroyRef = inject(DestroyRef);

  constructor() {
    // Avança sozinho, mas para quando a pessoa está com o mouse/foco no banner
    // ou pediu menos movimento no sistema.
    const reduzido = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    effect((limpar) => {
      if (reduzido || this.pausado() || this.banners().length < 2) return;
      const id = setInterval(() => this.proximo(), INTERVALO_MS);
      limpar(() => clearInterval(id));
    });
    this.destroyRef.onDestroy(() => this.pausado.set(true));
  }

  proximo(): void {
    this.indice.update((i) => (i + 1) % this.banners().length);
  }

  anterior(): void {
    this.indice.update((i) => (i - 1 + this.banners().length) % this.banners().length);
  }

  ir(i: number): void {
    this.indice.set(i);
  }

  verHoteis(): void {
    document.getElementById('hoteis')?.scrollIntoView({ behavior: 'smooth' });
  }
}
