import { Injectable, Inject } from '@nestjs/common';
import { IPassagemRepository, PASSAGEM_REPOSITORY } from './repositories/passagem.repository.interface';
import { PassagemMapper, PassagemResponseDTO } from './dto/passagem.dto';

@Injectable()
export class PassagemService {
  constructor(
    @Inject(PASSAGEM_REPOSITORY)
    private readonly repository: IPassagemRepository,
  ) {}

  async listar(): Promise<PassagemResponseDTO[]> {
    const passagens = await this.repository.findAll();
    return PassagemMapper.toDTOList(passagens);
  }

  async listarMaioresDescontos(): Promise<PassagemResponseDTO[]> {
    const passagens = await this.repository.findMaioresDescontos();
    return PassagemMapper.toDTOList(passagens);
  }

  async listarMaisVisitados(): Promise<PassagemResponseDTO[]> {
    const passagens = await this.repository.findMaisVisitados();
    return PassagemMapper.toDTOList(passagens);
  }
}
