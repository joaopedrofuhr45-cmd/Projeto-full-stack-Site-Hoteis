import { Module } from '@nestjs/common';
import { HotelModule } from '../hotel/hotel.module';
import { PassagemModule } from '../passagem/passagem.module';
import { ReservaController } from './reserva.controller';
import { ReservaService } from './reserva.service';
import { ReservaRepository } from './repositories/reserva.repository';
import { RESERVA_REPOSITORY } from './repositories/reserva.repository.interface';

@Module({
  imports: [HotelModule, PassagemModule],
  controllers: [ReservaController],
  providers: [ReservaService, { provide: RESERVA_REPOSITORY, useClass: ReservaRepository }],
})
export class ReservaModule {}
