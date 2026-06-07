import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../../shared/prisma/prisma.service';
import { IPassagemRepository } from '../domain/passagem.repository.interface';
import { PassagemMapper } from '../domain/passagem.dto';
import { Passagem } from '../domain/passagem.entity';

@Injectable()
export class PassagemRepository implements IPassagemRepository {
  constructor(private readonly prisma: PrismaService) {}

  async findAll(): Promise<Passagem[]> {
    const rows = await this.prisma.passagem.findMany();
    return rows.map(r => PassagemMapper.toEntity(r));
  }

  async findMaioresDescontos(limit = 10): Promise<Passagem[]> {
    const rows = await this.prisma.passagem.findMany({
      orderBy: { desconto: 'desc' },
      take: limit,
    });
    return rows.map(r => PassagemMapper.toEntity(r));
  }

  async findMaisVisitados(limit = 10): Promise<Passagem[]> {
    // Quando houver campo de visitas, ordenar por ele.
    // Por ora retorna os mais recentes como proxy.
    const rows = await this.prisma.passagem.findMany({ take: limit });
    return rows.map(r => PassagemMapper.toEntity(r));
  }
}
