import { Controller, Get, Inject } from '@nestjs/common';
import { IHotelRepository, HOTEL_REPOSITORY } from './domain/hotel.repository.interface';
import { HotelMapper } from './domain/hotel.dto';

@Controller('api/hoteis')
export class HotelController {
  constructor(
    @Inject(HOTEL_REPOSITORY)
    private readonly repository: IHotelRepository,
  ) {}

  @Get()
  async listar() {
    const hoteis = await this.repository.findAll();
    return HotelMapper.toDTOList(hoteis);
  }

  @Get('destaque')
  async destaque() {
    const hoteis = await this.repository.findDestaque();
    return HotelMapper.toDTOList(hoteis);
  }
}
