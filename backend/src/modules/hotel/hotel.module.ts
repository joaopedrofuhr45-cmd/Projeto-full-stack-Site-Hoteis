import { Module } from '@nestjs/common';
import { HotelController } from './hotel.controller';
import { HotelService } from './hotel.service';
import { HotelRepository } from './repositories/hotel.repository';
import { HOTEL_REPOSITORY } from './repositories/hotel.repository.interface';

@Module({
  controllers: [HotelController],
  exports: [HOTEL_REPOSITORY],
  providers: [
    HotelService,
    { provide: HOTEL_REPOSITORY, useClass: HotelRepository },
  ],
})
export class HotelModule {}
