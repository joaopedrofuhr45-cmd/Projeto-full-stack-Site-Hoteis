import { Controller, Get } from '@nestjs/common';
import { HotelService } from './hotel.service';

@Controller('api/hoteis')
export class HotelController {
  constructor(private readonly hotelService: HotelService) {}

  @Get()
  listar() {
    return this.hotelService.listar();
  }

  @Get('destaque')
  destaque() {
    return this.hotelService.listarDestaque();
  }
}
