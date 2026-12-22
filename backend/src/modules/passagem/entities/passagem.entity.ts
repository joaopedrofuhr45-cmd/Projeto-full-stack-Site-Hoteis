import { BadRequestError } from '../../../shared/errors/bad-request.error';

export type TipoDesconto = 'nenhum' | 'baixo' | 'medio' | 'alto';

export class Passagem {
  private readonly id: number;
  private readonly origem: string;
  private readonly destino: string;
  private readonly preco: number;
  private readonly desconto: number;
  private readonly imagem: string;
  private readonly dataPartida: Date;
  private readonly companhia: string;
  private readonly duracaoMinutos: number;

  constructor(props: {
    id: number;
    origem: string;
    destino: string;
    preco: number;
    desconto: number;
    imagem: string;
    dataPartida: Date;
    companhia: string;
    duracaoMinutos: number;
  }) {
    if (!props.origem?.trim()) throw new BadRequestError('Origem é obrigatória');
    if (!props.destino?.trim()) throw new BadRequestError('Destino é obrigatório');
    if (props.origem.trim().toLowerCase() === props.destino.trim().toLowerCase()) {
      throw new BadRequestError('Origem e destino não podem ser iguais');
    }
    if (props.preco < 0) throw new BadRequestError('Preço não pode ser negativo');
    if (props.desconto < 0 || props.desconto > 100) {
      throw new BadRequestError('Desconto deve ser entre 0 e 100');
    }
    if (!props.companhia?.trim()) throw new BadRequestError('Companhia é obrigatória');

    this.id = props.id;
    this.origem = props.origem.trim();
    this.destino = props.destino.trim();
    this.preco = props.preco;
    this.desconto = props.desconto;
    this.imagem = props.imagem;
    this.dataPartida = props.dataPartida;
    this.companhia = props.companhia.trim();
    this.duracaoMinutos = props.duracaoMinutos;
  }

  // --- Comportamentos de domínio ---

  calcularPrecoComDesconto(): number {
    return this.preco * (1 - this.desconto / 100);
  }

  temDesconto(): boolean {
    return this.desconto > 0;
  }

  classificarDesconto(): TipoDesconto {
    if (this.desconto === 0) return 'nenhum';
    if (this.desconto <= 20) return 'baixo';
    if (this.desconto <= 50) return 'medio';
    return 'alto';
  }

  estaDisponivel(): boolean {
    return this.dataPartida > new Date();
  }

  // --- Getters (sem setters — imutável após construção) ---

  get getId(): number { return this.id; }
  get getOrigem(): string { return this.origem; }
  get getDestino(): string { return this.destino; }
  get getPreco(): number { return this.preco; }
  get getDesconto(): number { return this.desconto; }
  get getImagem(): string { return this.imagem; }
  get getDataPartida(): Date { return this.dataPartida; }
  get getCompanhia(): string { return this.companhia; }
  get getDuracaoMinutos(): number { return this.duracaoMinutos; }
}
