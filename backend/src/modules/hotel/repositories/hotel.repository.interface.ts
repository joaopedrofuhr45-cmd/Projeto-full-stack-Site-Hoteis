import { HotelEntity } from '../entities/hotel.entity';
import { HotelCreateDTO, HotelFiltroDTO } from '../dto/hotel.dto';

export interface IHotelRepository {
  criar(dados: HotelCreateDTO): Promise<HotelEntity>;
  findAll(filtro?: HotelFiltroDTO): Promise<HotelEntity[]>;
  findDestaque(): Promise<HotelEntity[]>;
  findById(id: number): Promise<HotelEntity | null>;
}

export const HOTEL_REPOSITORY = 'IHotelRepository';
