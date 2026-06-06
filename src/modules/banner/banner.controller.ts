import { Controller, Get, Post, Body, Inject, UsePipes } from '@nestjs/common';
import { IBannerRepository, BANNER_REPOSITORY } from './domain/banner.repository.interface';
import { BannerMapper, BannerCreateSchema } from './domain/banner.dto';
import { ZodValidationPipe } from '../../shared/pipes/zod-validation.pipe';
import { NotFoundError } from '../../shared/errors/not-found.error';

@Controller('api/banners')
export class BannerController {
  constructor(
    @Inject(BANNER_REPOSITORY)
    private readonly repository: IBannerRepository,
  ) {}

  @Post()
  @UsePipes(new ZodValidationPipe(BannerCreateSchema))
  async criar(@Body() body: any) {
    const banner = await this.repository.criar(body);
    return BannerMapper.toDTO(banner);
  }

  @Get('hero')
  async hero() {
    const banner = await this.repository.findHero();
    if (!banner) throw new NotFoundError('Nenhum banner hero ativo encontrado');
    return BannerMapper.toDTO(banner);
  }

  @Get('carousel')
  async carousel() {
    const banners = await this.repository.findCarousel();
    return BannerMapper.toDTOList(banners);
  }
}
