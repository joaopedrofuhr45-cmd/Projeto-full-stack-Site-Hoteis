import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../../shared/prisma/prisma.service';
import { IReservaRepository, NovaReserva, ReservaComItem } from './reserva.repository.interface';

const COM_ITEM = {
  hotel: { select: { nome: true, imagem: true } },
  passagem: { select: { origem: true, destino: true, imagem: true, dataPartida: true } },
};

@Injectable()
export class ReservaRepository implements IReservaRepository {
  constructor(private readonly prisma: PrismaService) {}

  async criar(dados: NovaReserva): Promise<ReservaComItem> {
    const row = await this.prisma.reserva.create({ data: dados, include: COM_ITEM });
    return row as ReservaComItem;
  }

  async listarDoUsuario(usuarioId: number): Promise<ReservaComItem[]> {
    const rows = await this.prisma.reserva.findMany({
      where: { usuarioId },
      include: COM_ITEM,
      orderBy: { criadoEm: 'desc' },
    });
    return rows as ReservaComItem[];
  }

  async buscarDoUsuario(id: number, usuarioId: number): Promise<ReservaComItem | null> {
    const row = await this.prisma.reserva.findFirst({
      where: { id, usuarioId },
      include: COM_ITEM,
    });
    return row as ReservaComItem | null;
  }

  async cancelar(id: number): Promise<ReservaComItem> {
    const row = await this.prisma.reserva.update({
      where: { id },
      data: { status: 'CANCELADA' },
      include: COM_ITEM,
    });
    return row as ReservaComItem;
  }
}
