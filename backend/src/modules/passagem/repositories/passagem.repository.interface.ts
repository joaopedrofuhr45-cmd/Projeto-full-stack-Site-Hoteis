import { Passagem } from '../entities/passagem.entity';

export interface IPassagemRepository {
  findAll(): Promise<Passagem[]>;
  findById(id: number): Promise<Passagem | null>;
  findMaioresDescontos(limit?: number): Promise<Passagem[]>;
  findMaisVisitados(limit?: number): Promise<Passagem[]>;
}

export const PASSAGEM_REPOSITORY = 'IPassagemRepository';
