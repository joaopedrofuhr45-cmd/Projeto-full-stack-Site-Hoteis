import { BadRequestError } from '../../../shared/errors/bad-request.error';

export type TipoBanner = 'hero' | 'carousel';

export class BannerEntity {
  private readonly id: number;
  private readonly titulo: string;
  private readonly descricao: string;
  private readonly imagem: string;
  private readonly linkDestino: string;
  private ativo: boolean;
  private readonly tipo: TipoBanner;
  private readonly criadoEm: Date;
  private atualizadoEm: Date;

  constructor(props: {
    id: number;
    titulo: string;
    descricao: string;
    imagem: string;
    linkDestino: string;
    ativo: boolean;
    tipo: TipoBanner;
    criadoEm: Date;
    atualizadoEm: Date;
  }) {
    if (!props.titulo?.trim()) throw new BadRequestError('Título do banner é obrigatório');
    if (!props.descricao?.trim()) throw new BadRequestError('Descrição do banner é obrigatória');
    if (!props.imagem?.trim()) throw new BadRequestError('Imagem do banner é obrigatória');
    if (!props.linkDestino?.trim()) throw new BadRequestError('Link de destino é obrigatório');
    if (!['hero', 'carousel'].includes(props.tipo)) {
      throw new BadRequestError('Tipo de banner deve ser "hero" ou "carousel"');
    }

    this.id = props.id;
    this.titulo = props.titulo.trim();
    this.descricao = props.descricao.trim();
    this.imagem = props.imagem.trim();
    this.linkDestino = props.linkDestino.trim();
    this.ativo = props.ativo;
    this.tipo = props.tipo;
    this.criadoEm = props.criadoEm;
    this.atualizadoEm = props.atualizadoEm;
  }

  // --- Comportamentos de domínio ---

  estaAtivo(): boolean {
    return this.ativo;
  }

  eHero(): boolean {
    return this.tipo === 'hero';
  }

  eCarousel(): boolean {
    return this.tipo === 'carousel';
  }

  desativar(): void {
    if (!this.ativo) throw new BadRequestError('Banner já está desativado');
    this.ativo = false;
    this.atualizadoEm = new Date();
  }

  ativar(): void {
    if (this.ativo) throw new BadRequestError('Banner já está ativo');
    this.ativo = true;
    this.atualizadoEm = new Date();
  }

  // --- Getters ---

  get getId(): number { return this.id; }
  get getTitulo(): string { return this.titulo; }
  get getDescricao(): string { return this.descricao; }
  get getImagem(): string { return this.imagem; }
  get getLinkDestino(): string { return this.linkDestino; }
  get getAtivo(): boolean { return this.ativo; }
  get getTipo(): TipoBanner { return this.tipo; }
  get getCriadoEm(): Date { return this.criadoEm; }
  get getAtualizadoEm(): Date { return this.atualizadoEm; }
}
