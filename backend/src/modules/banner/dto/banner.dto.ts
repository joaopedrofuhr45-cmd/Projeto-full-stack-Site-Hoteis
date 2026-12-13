import { z } from 'zod';
import { BannerEntity, TipoBanner } from '../entities/banner.entity';

// --- Response DTO ---
export interface BannerResponseDTO {
  id: number;
  titulo: string;
  descricao: string;
  imagem: string;
  linkDestino: string;
  ativo: boolean;
  tipo: TipoBanner;
  criadoEm: string;
  atualizadoEm: string;
}

// --- Schema de criação ---
export const BannerCreateSchema = z.object({
  titulo: z.string().min(3, 'Título deve ter ao menos 3 caracteres').max(150),
  descricao: z.string().min(5).max(500),
  imagem: z.string().url('Imagem deve ser uma URL válida'),
  linkDestino: z.string().url('Link de destino deve ser uma URL válida'),
  tipo: z.enum(['hero', 'carousel'], {
    errorMap: () => ({ message: 'Tipo deve ser "hero" ou "carousel"' }),
  }),
});

export type BannerCreateDTO = z.infer<typeof BannerCreateSchema>;

// --- Mapper ---
export class BannerMapper {
  static toEntity(data: {
    id: number;
    titulo: string;
    descricao: string;
    imagem: string;
    linkDestino: string;
    ativo: boolean;
    tipo: string;
    criadoEm: Date;
    atualizadoEm: Date;
  }): BannerEntity {
    return new BannerEntity({
      ...data,
      tipo: data.tipo as TipoBanner,
    });
  }

  static toDTO(b: BannerEntity): BannerResponseDTO {
    return {
      id: b.getId,
      titulo: b.getTitulo,
      descricao: b.getDescricao,
      imagem: b.getImagem,
      linkDestino: b.getLinkDestino,
      ativo: b.getAtivo,
      tipo: b.getTipo,
      criadoEm: b.getCriadoEm.toISOString(),
      atualizadoEm: b.getAtualizadoEm.toISOString(),
    };
  }

  static toDTOList(banners: BannerEntity[]): BannerResponseDTO[] {
    return banners.map(b => this.toDTO(b));
  }
}
