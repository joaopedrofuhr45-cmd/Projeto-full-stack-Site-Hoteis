import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../../shared/prisma/prisma.service';
import { IHotelRepository } from './hotel.repository.interface';
import { HotelMapper, HotelCreateDTO, HotelFiltroDTO } from '../dto/hotel.dto';
import { HotelEntity } from '../entities/hotel.entity';

@Injectable()
export class HotelRepository implements IHotelRepository {
  constructor(private readonly prisma: PrismaService) {}

  async criar(dados: HotelCreateDTO): Promise<HotelEntity> {
    const row = await this.prisma.hotel.create({
      data: { ...dados, destaque: dados.destaque ?? false },
    });
    return HotelMapper.toEntity(row);
  }

  async findAll({ busca, precoMax, estrelas, ordem }: HotelFiltroDTO = {}): Promise<HotelEntity[]> {
    const contem = { contains: busca, mode: 'insensitive' as const };
    const orderBy = {
      preco_asc: { preco: 'asc' as const },
      preco_desc: { preco: 'desc' as const },
      estrelas: { estrelas: 'desc' as const },
    };

    const rows = await this.prisma.hotel.findMany({
      where: {
        ...(busca ? { OR: [{ nome: contem }, { localizacao: contem }] } : {}),
        preco: { lte: precoMax },
        estrelas: { gte: estrelas },
      },
      orderBy: ordem ? orderBy[ordem] : { destaque: 'desc' },
    });
    return rows.map(r => HotelMapper.toEntity(r));
  }

  async findDestaque(): Promise<HotelEntity[]> {
    const rows = await this.prisma.hotel.findMany({ where: { destaque: true } });
    return rows.map(r => HotelMapper.toEntity(r));
  }

  async findById(id: number): Promise<HotelEntity | null> {
    const row = await this.prisma.hotel.findUnique({ where: { id } });
    return row ? HotelMapper.toEntity(row) : null;
  }
}
