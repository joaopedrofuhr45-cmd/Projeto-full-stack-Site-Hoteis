import { BannerEntity } from '../entities/banner.entity';
import { BannerCreateDTO } from '../dto/banner.dto';

export interface IBannerRepository {
  criar(dados: BannerCreateDTO): Promise<BannerEntity>;
  findHero(): Promise<BannerEntity | null>;
  findCarousel(): Promise<BannerEntity[]>;
  findAll(): Promise<BannerEntity[]>;
  findById(id: number): Promise<BannerEntity | null>;
}

export const BANNER_REPOSITORY = 'IBannerRepository';
