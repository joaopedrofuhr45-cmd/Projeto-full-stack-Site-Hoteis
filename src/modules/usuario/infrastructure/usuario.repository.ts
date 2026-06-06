import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../../shared/prisma/prisma.service';
import { IUsuarioRepository } from '../domain/usuario.repository.interface';
import { UsuarioMapper } from '../domain/usuario.dto';
import { UsuarioEntity } from '../domain/usuario.entity';

@Injectable()
export class UsuarioRepository implements IUsuarioRepository {
  constructor(private readonly prisma: PrismaService) {}

  async cadastrar(dados: { nome: string; email: string; senha: string }): Promise<UsuarioEntity> {
    const row = await this.prisma.usuario.create({ data: dados });
    return UsuarioMapper.toEntity(row);
  }

  async findByEmail(email: string): Promise<UsuarioEntity | null> {
    const row = await this.prisma.usuario.findUnique({ where: { email } });
    return row ? UsuarioMapper.toEntity(row) : null;
  }

  async findById(id: number): Promise<UsuarioEntity | null> {
    const row = await this.prisma.usuario.findUnique({ where: { id } });
    return row ? UsuarioMapper.toEntity(row) : null;
  }
}
