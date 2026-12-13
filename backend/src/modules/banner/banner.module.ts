import { Module } from '@nestjs/common';
import { BannerController } from './banner.controller';
import { BannerService } from './banner.service';
import { BannerRepository } from './repositories/banner.repository';
import { BANNER_REPOSITORY } from './repositories/banner.repository.interface';

@Module({
  controllers: [BannerController],
  providers: [
    BannerService,
    { provide: BANNER_REPOSITORY, useClass: BannerRepository },
  ],
})
export class BannerModule {}
