import { CurrencyPipe, DatePipe } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Reserva, ReservaService } from '../../services/reserva.service';

@Component({
  selector: 'app-minhas-viagens',
  imports: [CurrencyPipe, DatePipe, RouterLink],
  templateUrl: './minhas-viagens.component.html',
  styleUrl: './minhas-viagens.component.scss',
})
export class MinhasViagensComponent {
  private readonly service = inject(ReservaService);

  readonly reservas = signal<Reserva[] | null>(null);
  readonly erro = signal('');

  constructor() {
    this.service.listar().subscribe({
      next: reservas => this.reservas.set(reservas),
      error: () => this.erro.set('Não foi possível carregar suas viagens.'),
    });
  }

  cancelar(reserva: Reserva): void {
    if (!confirm(`Cancelar a reserva "${reserva.titulo}"?`)) return;
    this.erro.set('');

    this.service.cancelar(reserva.id).subscribe({
      next: atualizada =>
        this.reservas.update(lista => lista?.map(r => (r.id === atualizada.id ? atualizada : r)) ?? null),
      error: (e: HttpErrorResponse) => this.erro.set(e.error?.message ?? 'Não foi possível cancelar.'),
    });
  }
}
