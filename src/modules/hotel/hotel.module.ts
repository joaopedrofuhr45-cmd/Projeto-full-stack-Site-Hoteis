import { Module } from '@nestjs/common';
import { HotelController } from './hotel.controller';
import { HotelRepository } from './infrastructure/hotel.repository';
import { HOTEL_REPOSITORY } from './domain/hotel.repository.interface';

@Module({
  controllers: [HotelController],
  providers: [
    { provide: HOTEL_REPOSITORY, useClass: HotelRepository },
  ],
})
export class HotelModule {}
