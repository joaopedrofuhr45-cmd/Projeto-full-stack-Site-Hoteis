import { Injectable, Inject } from '@nestjs/common';
import { NotFoundError } from '../../shared/errors/not-found.error';
import { IHotelRepository, HOTEL_REPOSITORY } from './repositories/hotel.repository.interface';
import { HotelMapper, HotelResponseDTO, HotelFiltroDTO } from './dto/hotel.dto';

@Injectable()
export class HotelService {
  constructor(
    @Inject(HOTEL_REPOSITORY)
    private readonly repository: IHotelRepository,
  ) {}

  async buscarPorId(id: number): Promise<HotelResponseDTO> {
    const hotel = await this.repository.findById(id);
    if (!hotel) throw new NotFoundError('Hotel não encontrado');
    return HotelMapper.toDTO(hotel);
  }

  async listar(filtro: HotelFiltroDTO): Promise<HotelResponseDTO[]> {
    const hoteis = await this.repository.findAll(filtro);
    return HotelMapper.toDTOList(hoteis);
  }

  async listarDestaque(): Promise<HotelResponseDTO[]> {
    const hoteis = await this.repository.findDestaque();
    return HotelMapper.toDTOList(hoteis);
  }
}
