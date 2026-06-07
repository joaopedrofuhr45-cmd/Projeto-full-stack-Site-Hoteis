import { Module } from '@nestjs/common';
import { PassagemController } from './passagem.controller';
import { PassagemRepository } from './infrastructure/passagem.repository';
import { PASSAGEM_REPOSITORY } from './domain/passagem.repository.interface';

@Module({
  controllers: [PassagemController],
  providers: [
    { provide: PASSAGEM_REPOSITORY, useClass: PassagemRepository },
  ],
})
export class PassagemModule {}
