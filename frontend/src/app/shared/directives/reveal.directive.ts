import { Directive, ElementRef, OnDestroy, OnInit, inject, input } from '@angular/core';

/**
 * Faz o elemento aparecer (uma vez) quando entra na tela ao rolar.
 * Sem IntersectionObserver ou com "reduzir movimento" ligado, o elemento já nasce visível.
 */
@Directive({ selector: '[appReveal]' })
export class RevealDirective implements OnInit, OnDestroy {
  private readonly el = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  private observer?: IntersectionObserver;

  /** Atraso em ms, para escalonar itens de uma mesma grade. */
  readonly appReveal = input<number | ''>('');

  ngOnInit(): void {
    const semMovimento = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (semMovimento || typeof IntersectionObserver === 'undefined') return;

    this.el.classList.add('reveal');
    const atraso = Math.min(Number(this.appReveal()) || 0, 300);
    if (atraso) this.el.style.transitionDelay = `${atraso}ms`;

    this.observer = new IntersectionObserver(
      ([entrada]) => {
        if (!entrada.isIntersecting) return;
        this.el.classList.add('reveal-in');
        this.observer?.disconnect();
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
    );
    this.observer.observe(this.el);
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }
}
