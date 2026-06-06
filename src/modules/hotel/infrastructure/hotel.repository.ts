import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../../shared/prisma/prisma.service';
import { IHotelRepository } from '../domain/hotel.repository.interface';
import { HotelMapper, HotelCreateDTO } from '../domain/hotel.dto';
import { HotelEntity } from '../domain/hotel.entity';

@Injectable()
export class HotelRepository implements IHotelRepository {
  constructor(private readonly prisma: PrismaService) {}

  async criar(dados: HotelCreateDTO): Promise<HotelEntity> {
    const row = await this.prisma.hotel.create({
      data: { ...dados, destaque: dados.destaque ?? false },
    });
    return HotelMapper.toEntity(row);
  }

  async findAll(): Promise<HotelEntity[]> {
    const rows = await this.prisma.hotel.findMany();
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
