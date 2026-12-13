import { BadRequestError } from '../../../shared/errors/bad-request.error';

export class UsuarioEntity {
  private readonly id: number;
  private readonly nome: string;
  private readonly email: string;
  private readonly senhaHash: string;
  private readonly criadoEm: Date;

  constructor(props: {
    id: number;
    nome: string;
    email: string;
    senhaHash: string;
    criadoEm: Date;
  }) {
    if (!props.nome?.trim()) throw new BadRequestError('Nome é obrigatório');
    if (props.nome.trim().length < 3) throw new BadRequestError('Nome deve ter ao menos 3 caracteres');
    if (!this.emailValido(props.email)) throw new BadRequestError('Email inválido');
    if (!props.senhaHash?.trim()) throw new BadRequestError('Senha hash é obrigatória');

    this.id = props.id;
    this.nome = props.nome.trim();
    this.email = props.email.toLowerCase().trim();
    this.senhaHash = props.senhaHash;
    this.criadoEm = props.criadoEm;
  }

  // --- Comportamentos de domínio ---

  private emailValido(email: string): boolean {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  temMesmoEmail(email: string): boolean {
    return this.email === email.toLowerCase().trim();
  }

  nomeFormatado(): string {
    return this.nome
      .split(' ')
      .map(p => p.charAt(0).toUpperCase() + p.slice(1).toLowerCase())
      .join(' ');
  }

  diasDesdeOCadastro(): number {
    const diff = Date.now() - this.criadoEm.getTime();
    return Math.floor(diff / (1000 * 60 * 60 * 24));
  }

  // --- Getters (sem setters — estado imutável) ---

  get getId(): number { return this.id; }
  get getNome(): string { return this.nome; }
  get getEmail(): string { return this.email; }
  get getSenhaHash(): string { return this.senhaHash; }
  get getCriadoEm(): Date { return this.criadoEm; }
}
