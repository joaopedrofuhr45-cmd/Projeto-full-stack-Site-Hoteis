import { Directive, ElementRef, OnDestroy, OnInit, inject, input } from '@angular/core';

export type DirecaoReveal = 'cima' | 'esquerda' | 'direita' | 'zoom';

/**
 * Faz o elemento entrar (uma vez) quando aparece na tela ao rolar.
 * Sem IntersectionObserver ou com "reduzir movimento" ligado, o elemento já nasce visível.
 */
@Directive({ selector: '[appReveal]' })
export class RevealDirective implements OnInit, OnDestroy {
  private readonly el = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  private observer?: IntersectionObserver;

  /** Atraso em ms, para escalonar itens de uma mesma fileira. */
  readonly appReveal = input<number | ''>('');
  /** De onde o elemento vem. */
  readonly revealFrom = input<DirecaoReveal>('cima');

  ngOnInit(): void {
    const semMovimento = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (semMovimento || typeof IntersectionObserver === 'undefined') return;

    const direcao = this.revealFrom();
    this.el.classList.add('reveal');
    if (direcao !== 'cima') this.el.classList.add(`reveal-${direcao}`);

    const atraso = Math.min(Number(this.appReveal()) || 0, 400);
    if (atraso) this.el.style.transitionDelay = `${atraso}ms`;

    this.observer = new IntersectionObserver(
      ([entrada]) => {
        if (!entrada.isIntersecting) return;
        this.el.classList.add('reveal-in');
        this.observer?.disconnect();
        // O atraso só vale para a entrada; depois disso o hover não pode ficar lento.
        this.el.addEventListener(
          'transitionend',
          () => (this.el.style.transitionDelay = ''),
          { once: true },
        );
      },
      { threshold: 0.15, rootMargin: '0px 0px -48px 0px' },
    );
    this.observer.observe(this.el);
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }
}
