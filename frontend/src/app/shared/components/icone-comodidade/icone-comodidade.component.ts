import { Component, computed, input } from '@angular/core';

type Icone = 'agua' | 'wifi' | 'cafe' | 'bar' | 'carro' | 'check';

/** Escolhe o ícone pelo nome da comodidade; o que não tem ícone próprio usa um "check". */
function iconeDe(nome: string): Icone {
  const n = nome.toLowerCase();
  if (n.includes('piscina') || n.includes('mar') || n.includes('spa')) return 'agua';
  if (n.includes('wi-fi') || n.includes('wifi')) return 'wifi';
  if (n.includes('café')) return 'cafe';
  if (n.includes('bar')) return 'bar';
  if (n.includes('estacion')) return 'carro';
  return 'check';
}

@Component({
  selector: 'app-icone-comodidade',
  template: `
    <svg viewBox="0 0 24 24" aria-hidden="true">
      @switch (icone()) {
        @case ('agua') {
          <path d="M2 6c.6.5 1.2 1 2.5 1C7 7 7 5 9.5 5c2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1" />
          <path d="M2 12c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1" />
          <path d="M2 18c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1" />
        }
        @case ('wifi') {
          <path d="M12 20h.01" /><path d="M2 8.82a15 15 0 0 1 20 0" /><path d="M5 12.859a10 10 0 0 1 14 0" /><path d="M8.5 16.429a5 5 0 0 1 7 0" />
        }
        @case ('cafe') {
          <path d="M10 2v2" /><path d="M14 2v2" /><path d="M6 2v2" />
          <path d="M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1" />
        }
        @case ('bar') {
          <path d="M8 22h8" /><path d="M12 11v11" /><path d="m19 3-7 8-7-8Z" />
        }
        @case ('carro') {
          <path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2" />
          <circle cx="7" cy="17" r="2" /><path d="M9 17h6" /><circle cx="17" cy="17" r="2" />
        }
        @default {
          <path d="M20 6 9 17l-5-5" />
        }
      }
    </svg>
  `,
  styles: `
    :host { display: inline-flex; }
    svg { width: 18px; height: 18px; fill: none; stroke: currentColor; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; }
  `,
})
export class IconeComodidadeComponent {
  readonly nome = input.required<string>();
  protected readonly icone = computed(() => iconeDe(this.nome()));
}
