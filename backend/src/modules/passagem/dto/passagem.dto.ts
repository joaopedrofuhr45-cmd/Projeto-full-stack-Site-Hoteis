import { z } from 'zod';
import { Passagem } from '../entities/passagem.entity';

// --- Response DTO ---
export interface PassagemResponseDTO {
  id: number;
  origem: string;
  destino: string;
  preco: number;
  precoComDesconto: number;
  desconto: number;
  classificacaoDesconto: string;
  disponivel: boolean;
  imagem: string;
  dataPartida: string; // ISO string para a API
  companhia: string;
  duracaoMinutos: number;
}

// --- Schema de criação (Zod) ---
export const PassagemCreateSchema = z.object({
  origem: z.string().min(2, 'Origem muito curta').max(100),
  destino: z.string().min(2, 'Destino muito curto').max(100),
  preco: z.number().nonnegative('Preço não pode ser negativo'),
  desconto: z.number().int().min(0).max(100),
  imagem: z.string().url('Imagem deve ser uma URL válida'),
  dataPartida: z.string().datetime({ message: 'Data de partida inválida' }),
  companhia: z.string().min(2).max(100),
});

export type PassagemCreateDTO = z.infer<typeof PassagemCreateSchema>;

// --- Mapper ---
export class PassagemMapper {
  static toEntity(data: {
    id: number;
    origem: string;
    destino: string;
    preco: number;
    desconto: number;
    imagem: string;
    dataPartida: string | Date;
    companhia: string;
    duracaoMinutos: number;
  }): Passagem {
    return new Passagem({
      ...data,
      dataPartida: new Date(data.dataPartida),
    });
  }

  static toDTO(p: Passagem): PassagemResponseDTO {
    return {
      id: p.getId,
      origem: p.getOrigem,
      destino: p.getDestino,
      preco: p.getPreco,
      precoComDesconto: p.calcularPrecoComDesconto(),
      desconto: p.getDesconto,
      classificacaoDesconto: p.classificarDesconto(),
      disponivel: p.estaDisponivel(),
      imagem: p.getImagem,
      dataPartida: p.getDataPartida.toISOString(),
      companhia: p.getCompanhia,
      duracaoMinutos: p.getDuracaoMinutos,
    };
  }

  static toDTOList(passagens: Passagem[]): PassagemResponseDTO[] {
    return passagens.map(p => this.toDTO(p));
  }
}
