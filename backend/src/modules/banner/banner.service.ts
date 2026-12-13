import { Injectable, Inject } from '@nestjs/common';
import { IBannerRepository, BANNER_REPOSITORY } from './repositories/banner.repository.interface';
import { BannerMapper, BannerCreateDTO, BannerResponseDTO } from './dto/banner.dto';
import { NotFoundError } from '../../shared/errors/not-found.error';

@Injectable()
export class BannerService {
  constructor(
    @Inject(BANNER_REPOSITORY)
    private readonly repository: IBannerRepository,
  ) {}

  async criar(dados: BannerCreateDTO): Promise<BannerResponseDTO> {
    const banner = await this.repository.criar(dados);
    return BannerMapper.toDTO(banner);
  }

  async buscarHero(): Promise<BannerResponseDTO> {
    const banner = await this.repository.findHero();
    if (!banner) throw new NotFoundError('Nenhum banner hero ativo encontrado');
    return BannerMapper.toDTO(banner);
  }

  async listarCarousel(): Promise<BannerResponseDTO[]> {
    const banners = await this.repository.findCarousel();
    return BannerMapper.toDTOList(banners);
  }
}
