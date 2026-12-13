import { Injectable, Inject } from '@nestjs/common';
import { IHotelRepository, HOTEL_REPOSITORY } from './repositories/hotel.repository.interface';
import { HotelMapper, HotelResponseDTO } from './dto/hotel.dto';

@Injectable()
export class HotelService {
  constructor(
    @Inject(HOTEL_REPOSITORY)
    private readonly repository: IHotelRepository,
  ) {}

  async listar(): Promise<HotelResponseDTO[]> {
    const hoteis = await this.repository.findAll();
    return HotelMapper.toDTOList(hoteis);
  }

  async listarDestaque(): Promise<HotelResponseDTO[]> {
    const hoteis = await this.repository.findDestaque();
    return HotelMapper.toDTOList(hoteis);
  }
}
