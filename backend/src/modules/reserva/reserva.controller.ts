import { Body, Controller, Get, Param, ParseIntPipe, Patch, Post, Request, UseGuards } from '@nestjs/common';
import { AuthGuard } from '../../shared/guards/auth.guard';
import { ZodValidationPipe } from '../../shared/pipes/zod-validation.pipe';
import { ReservaCreateDTO, ReservaCreateSchema } from './dto/reserva.dto';
import { ReservaService } from './reserva.service';

interface RequestComUsuario {
  userId: number;
}

@Controller('api/reservas')
@UseGuards(AuthGuard)
export class ReservaController {
  constructor(private readonly reservaService: ReservaService) {}

  @Post()
  criar(
    @Request() req: RequestComUsuario,
    @Body(new ZodValidationPipe(ReservaCreateSchema)) body: ReservaCreateDTO,
  ) {
    return this.reservaService.criar(req.userId, body);
  }

  @Get()
  listar(@Request() req: RequestComUsuario) {
    return this.reservaService.listar(req.userId);
  }

  @Patch(':id/cancelar')
  cancelar(@Request() req: RequestComUsuario, @Param('id', ParseIntPipe) id: number) {
    return this.reservaService.cancelar(id, req.userId);
  }
}
