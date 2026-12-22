import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../../shared/prisma/prisma.service';
import { IPassagemRepository } from './passagem.repository.interface';
import { PassagemMapper } from '../dto/passagem.dto';
import { Passagem } from '../entities/passagem.entity';

@Injectable()
export class PassagemRepository implements IPassagemRepository {
  constructor(private readonly prisma: PrismaService) {}

  async findAll(): Promise<Passagem[]> {
    const rows = await this.prisma.passagem.findMany({
      where: { dataPartida: { gt: new Date() } },
      orderBy: { dataPartida: 'asc' },
    });
    return rows.map(r => PassagemMapper.toEntity(r));
  }

  async findById(id: number): Promise<Passagem | null> {
    const row = await this.prisma.passagem.findUnique({ where: { id } });
    return row ? PassagemMapper.toEntity(row) : null;
  }

  async findMaioresDescontos(limit = 10): Promise<Passagem[]> {
    const rows = await this.prisma.passagem.findMany({
      where: { dataPartida: { gt: new Date() } },
      orderBy: { desconto: 'desc' },
      take: limit,
    });
    return rows.map(r => PassagemMapper.toEntity(r));
  }

  async findMaisVisitados(limit = 10): Promise<Passagem[]> {
    // Quando houver campo de visitas, ordenar por ele.
    // Por ora retorna os mais recentes como proxy.
    const rows = await this.prisma.passagem.findMany({
      where: { dataPartida: { gt: new Date() } },
      take: limit,
    });
    return rows.map(r => PassagemMapper.toEntity(r));
  }
}
