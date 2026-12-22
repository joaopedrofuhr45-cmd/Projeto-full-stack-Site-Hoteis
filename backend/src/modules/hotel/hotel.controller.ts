import { Controller, Get, Param, ParseIntPipe, Query } from '@nestjs/common';
import { HotelService } from './hotel.service';
import { HotelFiltroDTO, HotelFiltroSchema } from './dto/hotel.dto';
import { ZodValidationPipe } from '../../shared/pipes/zod-validation.pipe';

@Controller('api/hoteis')
export class HotelController {
  constructor(private readonly hotelService: HotelService) {}

  @Get()
  listar(@Query(new ZodValidationPipe(HotelFiltroSchema)) filtro: HotelFiltroDTO) {
    return this.hotelService.listar(filtro);
  }

  @Get('destaque')
  destaque() {
    return this.hotelService.listarDestaque();
  }

  // Precisa ficar depois das rotas fixas, senão ':id' captura 'destaque'.
  @Get(':id')
  buscar(@Param('id', ParseIntPipe) id: number) {
    return this.hotelService.buscarPorId(id);
  }
}
