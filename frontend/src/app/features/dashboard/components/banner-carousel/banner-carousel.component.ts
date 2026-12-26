import { Component, DestroyRef, ElementRef, computed, effect, inject, input, signal } from '@angular/core';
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

  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  private readonly destroyRef = inject(DestroyRef);

  constructor() {
    const reduzido = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    // Avança sozinho, mas para quando a pessoa está com o mouse/foco no banner
    // ou pediu menos movimento no sistema.
    effect((limpar) => {
      if (reduzido || this.pausado() || this.banners().length < 2) return;
      const id = setInterval(() => this.proximo(), INTERVALO_MS);
      limpar(() => clearInterval(id));
    });

    // Paralaxe: a foto desce mais devagar que a página (só enquanto o banner está visível).
    if (!reduzido) {
      let quadro = 0;
      const aoRolar = () => {
        cancelAnimationFrame(quadro);
        quadro = requestAnimationFrame(() => {
          const topo = this.host.getBoundingClientRect().bottom;
          if (topo < 0) return;
          this.host.style.setProperty('--py', `${Math.min(window.scrollY * 0.18, 80)}px`);
        });
      };
      window.addEventListener('scroll', aoRolar, { passive: true });
      this.destroyRef.onDestroy(() => {
        window.removeEventListener('scroll', aoRolar);
        cancelAnimationFrame(quadro);
      });
    }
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
}
