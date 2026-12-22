import { Controller, Get, Post, Body, UsePipes, UseGuards } from '@nestjs/common';
import { ApiKeyGuard } from '../../shared/guards/api-key.guard';
import { BannerService } from './banner.service';
import { BannerCreateDTO, BannerCreateSchema } from './dto/banner.dto';
import { ZodValidationPipe } from '../../shared/pipes/zod-validation.pipe';

@Controller('api/banners')
export class BannerController {
  constructor(private readonly bannerService: BannerService) {}

  @Post()
  @UseGuards(ApiKeyGuard)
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
