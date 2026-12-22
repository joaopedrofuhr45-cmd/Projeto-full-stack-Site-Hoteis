import { BadRequestError } from '../../../shared/errors/bad-request.error';

export type CategoriaHotel = 'economico' | 'conforto' | 'superior' | 'luxo' | 'grand-luxo';

export class HotelEntity {
  private readonly id: number;
  private readonly nome: string;
  private readonly descricao: string;
  private readonly preco: number;
  private readonly estrelas: number;
  private readonly imagem: string;
  private readonly localizacao: string;
  private readonly destaque: boolean;
  private readonly cidade: string;
  private readonly comodidades: string[];
  private readonly latitude: number | null;
  private readonly longitude: number | null;
  private readonly criadoEm: Date;
  private readonly atualizadoEm: Date;

  constructor(props: {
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
  }) {
    if (!props.nome?.trim()) throw new BadRequestError('Nome do hotel é obrigatório');
    if (!props.descricao?.trim()) throw new BadRequestError('Descrição do hotel é obrigatória');
    if (!props.localizacao?.trim()) throw new BadRequestError('Localização é obrigatória');
    if (props.preco < 0) throw new BadRequestError('Preço não pode ser negativo');
    if (!Number.isInteger(props.estrelas) || props.estrelas < 1 || props.estrelas > 5) {
      throw new BadRequestError('Estrelas deve ser um inteiro entre 1 e 5');
    }

    this.id = props.id;
    this.nome = props.nome.trim();
    this.descricao = props.descricao.trim();
    this.preco = props.preco;
    this.estrelas = props.estrelas;
    this.imagem = props.imagem;
    this.localizacao = props.localizacao.trim();
    this.destaque = props.destaque;
    this.cidade = props.cidade;
    this.comodidades = props.comodidades;
    this.latitude = props.latitude;
    this.longitude = props.longitude;
    this.criadoEm = props.criadoEm;
    this.atualizadoEm = props.atualizadoEm;
  }

  // --- Comportamentos de domínio ---

  categorizar(): CategoriaHotel {
    switch (this.estrelas) {
      case 1: return 'economico';
      case 2: return 'conforto';
      case 3: return 'superior';
      case 4: return 'luxo';
      case 5: return 'grand-luxo';
      default: return 'economico';
    }
  }

  estaEmDestaque(): boolean {
    return this.destaque;
  }

  precoPorNoite(): number {
    return this.preco;
  }

  estimarPrecoPorEstadia(noites: number): number {
    if (noites <= 0) throw new BadRequestError('Número de noites deve ser maior que zero');
    return this.preco * noites;
  }

  // --- Getters ---

  get getId(): number { return this.id; }
  get getNome(): string { return this.nome; }
  get getDescricao(): string { return this.descricao; }
  get getPreco(): number { return this.preco; }
  get getEstrelas(): number { return this.estrelas; }
  get getImagem(): string { return this.imagem; }
  get getLocalizacao(): string { return this.localizacao; }
  get getDestaque(): boolean { return this.destaque; }
  get getCidade(): string { return this.cidade; }
  get getComodidades(): string[] { return [...this.comodidades]; }
  get getLatitude(): number | null { return this.latitude; }
  get getLongitude(): number | null { return this.longitude; }
  get getCriadoEm(): Date { return this.criadoEm; }
  get getAtualizadoEm(): Date { return this.atualizadoEm; }
}
