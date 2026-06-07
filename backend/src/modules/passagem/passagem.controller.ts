import { Controller, Get, Inject } from '@nestjs/common';
import { IPassagemRepository, PASSAGEM_REPOSITORY } from './domain/passagem.repository.interface';
import { PassagemMapper } from './domain/passagem.dto';

@Controller('api/passagens')
export class PassagemController {
  constructor(
    @Inject(PASSAGEM_REPOSITORY)
    private readonly repository: IPassagemRepository,
  ) {}

  @Get()
  async listar() {
    const passagens = await this.repository.findAll();
    return PassagemMapper.toDTOList(passagens);
  }

  @Get('descontos')
  async maioresDescontos() {
    const passagens = await this.repository.findMaioresDescontos();
    return PassagemMapper.toDTOList(passagens);
  }

  @Get('mais-visitados')
  async maisVisitados() {
    const passagens = await this.repository.findMaisVisitados();
    return PassagemMapper.toDTOList(passagens);
  }
}
