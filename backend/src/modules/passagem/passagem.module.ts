import { Module } from '@nestjs/common';
import { PassagemController } from './passagem.controller';
import { PassagemService } from './passagem.service';
import { PassagemRepository } from './repositories/passagem.repository';
import { PASSAGEM_REPOSITORY } from './repositories/passagem.repository.interface';

@Module({
  controllers: [PassagemController],
  exports: [PASSAGEM_REPOSITORY],
  providers: [
    PassagemService,
    { provide: PASSAGEM_REPOSITORY, useClass: PassagemRepository },
  ],
})
export class PassagemModule {}
