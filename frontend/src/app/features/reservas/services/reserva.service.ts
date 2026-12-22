import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';

export type NovaReserva =
  | { tipo: 'hotel'; hotelId: number; checkIn: string; checkOut: string; quartos: number; viajantes: number }
  | { tipo: 'passagem'; passagemId: number; viajantes: number };

export interface Reserva {
  id: number;
  tipo: 'hotel' | 'passagem';
  titulo: string;
  imagem: string;
  checkIn: string | null;
  checkOut: string | null;
  dataPartida: string | null;
  viajantes: number;
  quartos: number | null;
  total: number;
  status: 'CONFIRMADA' | 'CANCELADA';
}

@Injectable({ providedIn: 'root' })
export class ReservaService {
  private readonly http = inject(HttpClient);

  criar(dados: NovaReserva) {
    return this.http.post<Reserva>('/api/reservas', dados);
  }

  listar() {
    return this.http.get<Reserva[]>('/api/reservas');
  }

  cancelar(id: number) {
    return this.http.patch<Reserva>(`/api/reservas/${id}/cancelar`, {});
  }
}
