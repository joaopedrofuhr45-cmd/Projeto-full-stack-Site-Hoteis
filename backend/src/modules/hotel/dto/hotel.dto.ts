import { z } from 'zod';
import { HotelEntity } from '../entities/hotel.entity';

// --- Response DTO ---
export interface HotelResponseDTO {
  id: number;
  nome: string;
  descricao: string;
  preco: number;
  estrelas: number;
  categoria: string;
  imagem: string;
  localizacao: string;
  destaque: boolean;
  cidade: string;
  comodidades: string[];
  latitude: number | null;
  longitude: number | null;
  criadoEm: string;
  atualizadoEm: string;
}

// --- Schema de criação ---
export const HotelCreateSchema = z.object({
  nome: z.string().min(2).max(150),
  descricao: z.string().min(10).max(1000),
  preco: z.number().nonnegative('Preço não pode ser negativo'),
  estrelas: z.number().int().min(1).max(5),
  imagem: z.string().url('Imagem deve ser uma URL válida'),
  localizacao: z.string().min(2).max(200),
  destaque: z.boolean().optional().default(false),
});

export type HotelCreateDTO = z.infer<typeof HotelCreateSchema>;

// --- Filtros de busca (query string) ---
export const HotelFiltroSchema = z.object({
  busca: z.string().trim().max(80).optional(),
  precoMax: z.coerce
    .number({ invalid_type_error: 'Preço máximo deve ser um número' })
    .positive('Preço máximo deve ser positivo').optional(),
  estrelas: z.coerce.number().int().min(1).max(5).optional(),
  ordem: z.enum(['preco_asc', 'preco_desc', 'estrelas']).optional(),
});

export type HotelFiltroDTO = z.infer<typeof HotelFiltroSchema>;

// --- Mapper ---
export class HotelMapper {
  static toEntity(data: {
    id: number;
    nome: string;
    descricao: string;
    preco: number;
    estrelas: number;
    imagem: string;
    localizacao: string;
    destaque: boolean;
    cidade: string;
    comodidades: string[];
    latitude: number | null;
    longitude: number | null;
    criadoEm: Date;
    atualizadoEm: Date;
  }): HotelEntity {
    return new HotelEntity(data);
  }

  static toDTO(h: HotelEntity): HotelResponseDTO {
    return {
      id: h.getId,
      nome: h.getNome,
      descricao: h.getDescricao,
      preco: h.getPreco,
      estrelas: h.getEstrelas,
      categoria: h.categorizar(),
      imagem: h.getImagem,
      localizacao: h.getLocalizacao,
      destaque: h.getDestaque,
      cidade: h.getCidade,
      comodidades: h.getComodidades,
      latitude: h.getLatitude,
      longitude: h.getLongitude,
      criadoEm: h.getCriadoEm.toISOString(),
      atualizadoEm: h.getAtualizadoEm.toISOString(),
    };
  }

  static toDTOList(hoteis: HotelEntity[]): HotelResponseDTO[] {
    return hoteis.map(h => this.toDTO(h));
  }
}
