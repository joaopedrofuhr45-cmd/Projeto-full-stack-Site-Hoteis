import { Module } from '@nestjs/common';
import { PrismaModule } from './shared/prisma/prisma.module';
import { PassagemModule } from './modules/passagem/passagem.module';
import { UsuarioModule } from './modules/usuario/usuario.module';
import { BannerModule } from './modules/banner/banner.module';
import { HotelModule } from './modules/hotel/hotel.module';
import { ReservaModule } from './modules/reserva/reserva.module';

@Module({
  imports: [
    PrismaModule,
    PassagemModule,
    UsuarioModule,
    BannerModule,
    HotelModule,
    ReservaModule,
  ],
})
export class AppModule {}
