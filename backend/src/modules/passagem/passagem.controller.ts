import { Controller, Get, Param, ParseIntPipe } from '@nestjs/common';
import { PassagemService } from './passagem.service';

@Controller('api/passagens')
export class PassagemController {
  constructor(private readonly passagemService: PassagemService) {}

  @Get()
  listar() {
    return this.passagemService.listar();
  }

  @Get('descontos')
  maioresDescontos() {
    return this.passagemService.listarMaioresDescontos();
  }

  @Get('mais-visitados')
  maisVisitados() {
    return this.passagemService.listarMaisVisitados();
  }

  // Precisa ficar depois das rotas fixas.
  @Get(':id')
  buscar(@Param('id', ParseIntPipe) id: number) {
    return this.passagemService.buscarPorId(id);
  }
}
