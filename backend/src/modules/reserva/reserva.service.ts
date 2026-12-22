import { Inject, Injectable } from '@nestjs/common';
import { BadRequestError } from '../../shared/errors/bad-request.error';
import { NotFoundError } from '../../shared/errors/not-found.error';
import { HOTEL_REPOSITORY, IHotelRepository } from '../hotel/repositories/hotel.repository.interface';
import { IPassagemRepository, PASSAGEM_REPOSITORY } from '../passagem/repositories/passagem.repository.interface';
import { ReservaCreateDTO, ReservaResponseDTO } from './dto/reserva.dto';
import { totalHospedagem, totalPassagem } from './entities/reserva.entity';
import {
  IReservaRepository,
  RESERVA_REPOSITORY,
  ReservaComItem,
} from './repositories/reserva.repository.interface';

@Injectable()
export class ReservaService {
  constructor(
    @Inject(RESERVA_REPOSITORY) private readonly reservas: IReservaRepository,
    @Inject(HOTEL_REPOSITORY) private readonly hoteis: IHotelRepository,
    @Inject(PASSAGEM_REPOSITORY) private readonly passagens: IPassagemRepository,
  ) {}

  async criar(usuarioId: number, dados: ReservaCreateDTO): Promise<ReservaResponseDTO> {
    if (dados.tipo === 'hotel') {
      const hotel = await this.hoteis.findById(dados.hotelId);
      if (!hotel) throw new NotFoundError('Hotel não encontrado');

      const { tipo, ...estadia } = dados;
      const total = totalHospedagem(hotel.getPreco, estadia, this.hoje());
      return this.paraDTO(await this.reservas.criar({ usuarioId, ...estadia, total }));
    }

    const passagem = await this.passagens.findById(dados.passagemId);
    if (!passagem) throw new NotFoundError('Passagem não encontrada');
    if (!passagem.estaDisponivel()) throw new BadRequestError('Este voo já partiu');

    const total = totalPassagem(passagem.calcularPrecoComDesconto(), dados.viajantes);
    const { passagemId, viajantes } = dados;
    return this.paraDTO(await this.reservas.criar({ usuarioId, passagemId, viajantes, total }));
  }

  async listar(usuarioId: number): Promise<ReservaResponseDTO[]> {
    const reservas = await this.reservas.listarDoUsuario(usuarioId);
    return reservas.map(r => this.paraDTO(r));
  }

  async cancelar(id: number, usuarioId: number): Promise<ReservaResponseDTO> {
    // Busca pelo dono: reserva de outra pessoa responde 404.
    const reserva = await this.reservas.buscarDoUsuario(id, usuarioId);
    if (!reserva) throw new NotFoundError('Reserva não encontrada');
    if (reserva.status === 'CANCELADA') throw new BadRequestError('Reserva já cancelada');

    const inicio = reserva.checkIn ?? reserva.passagem?.dataPartida;
    if (inicio && inicio < this.hoje()) {
      throw new BadRequestError('Não é possível cancelar uma viagem que já começou');
    }

    return this.paraDTO(await this.reservas.cancelar(id));
  }

  // Meia-noite UTC do dia atual no Brasil, mesmo formato das datas recebidas.
  private hoje(): Date {
    const dia = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Sao_Paulo' }).format(new Date());
    return new Date(`${dia}T00:00:00.000Z`);
  }

  private paraDTO(r: ReservaComItem): ReservaResponseDTO {
    return {
      id: r.id,
      tipo: r.hotel ? 'hotel' : 'passagem',
      titulo: r.hotel?.nome ?? `${r.passagem?.origem} → ${r.passagem?.destino}`,
      imagem: r.hotel?.imagem ?? r.passagem?.imagem ?? '',
      checkIn: r.checkIn?.toISOString() ?? null,
      checkOut: r.checkOut?.toISOString() ?? null,
      dataPartida: r.passagem?.dataPartida.toISOString() ?? null,
      viajantes: r.viajantes,
      quartos: r.quartos,
      total: r.total,
      status: r.status,
      criadoEm: r.criadoEm.toISOString(),
    };
  }
}
