import { StatusReserva } from '../dto/reserva.dto';

export interface NovaReserva {
  usuarioId: number;
  hotelId?: number;
  passagemId?: number;
  checkIn?: Date;
  checkOut?: Date;
  quartos?: number;
  viajantes: number;
  total: number;
}

export interface ReservaComItem {
  id: number;
  checkIn: Date | null;
  checkOut: Date | null;
  viajantes: number;
  quartos: number | null;
  total: number;
  status: StatusReserva;
  criadoEm: Date;
  hotel: { nome: string; imagem: string } | null;
  passagem: { origem: string; destino: string; imagem: string; dataPartida: Date } | null;
}

export interface IReservaRepository {
  criar(dados: NovaReserva): Promise<ReservaComItem>;
  listarDoUsuario(usuarioId: number): Promise<ReservaComItem[]>;
  buscarDoUsuario(id: number, usuarioId: number): Promise<ReservaComItem | null>;
  cancelar(id: number): Promise<ReservaComItem>;
}

export const RESERVA_REPOSITORY = 'IReservaRepository';
