import { Module } from '@nestjs/common';
import { BannerController } from './banner.controller';
import { BannerRepository } from './infrastructure/banner.repository';
import { BANNER_REPOSITORY } from './domain/banner.repository.interface';

@Module({
  controllers: [BannerController],
  providers: [
    { provide: BANNER_REPOSITORY, useClass: BannerRepository },
  ],
})
export class BannerModule {}
