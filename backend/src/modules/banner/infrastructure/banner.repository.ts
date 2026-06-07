import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../../shared/prisma/prisma.service';
import { IBannerRepository } from '../domain/banner.repository.interface';
import { BannerMapper, BannerCreateDTO } from '../domain/banner.dto';
import { BannerEntity } from '../domain/banner.entity';

@Injectable()
export class BannerRepository implements IBannerRepository {
  constructor(private readonly prisma: PrismaService) {}

  async criar(dados: BannerCreateDTO): Promise<BannerEntity> {
    const row = await this.prisma.banner.create({
      data: { ...dados, ativo: true },
    });
    return BannerMapper.toEntity(row);
  }

  async findHero(): Promise<BannerEntity | null> {
    const row = await this.prisma.banner.findFirst({
      where: { tipo: 'hero', ativo: true },
    });
    return row ? BannerMapper.toEntity(row) : null;
  }

  async findCarousel(): Promise<BannerEntity[]> {
    const rows = await this.prisma.banner.findMany({
      where: { tipo: 'carousel', ativo: true },
    });
    return rows.map(r => BannerMapper.toEntity(r));
  }

  async findAll(): Promise<BannerEntity[]> {
    const rows = await this.prisma.banner.findMany({ where: { ativo: true } });
    return rows.map(r => BannerMapper.toEntity(r));
  }

  async findById(id: number): Promise<BannerEntity | null> {
    const row = await this.prisma.banner.findUnique({ where: { id } });
    return row ? BannerMapper.toEntity(row) : null;
  }
}
