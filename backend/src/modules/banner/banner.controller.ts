import { Controller, Get, Post, Body, UsePipes } from '@nestjs/common';
import { BannerService } from './banner.service';
import { BannerCreateDTO, BannerCreateSchema } from './dto/banner.dto';
import { ZodValidationPipe } from '../../shared/pipes/zod-validation.pipe';

@Controller('api/banners')
export class BannerController {
  constructor(private readonly bannerService: BannerService) {}

  @Post()
  @UsePipes(new ZodValidationPipe(BannerCreateSchema))
  criar(@Body() body: BannerCreateDTO) {
    return this.bannerService.criar(body);
  }

  @Get('hero')
  hero() {
    return this.bannerService.buscarHero();
  }

  @Get('carousel')
  carousel() {
    return this.bannerService.listarCarousel();
  }
}
