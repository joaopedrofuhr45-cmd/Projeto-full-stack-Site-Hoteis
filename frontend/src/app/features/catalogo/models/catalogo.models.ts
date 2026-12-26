export interface Hotel {
  id: number;
  nome: string;
  descricao: string;
  preco: number;
  estrelas: number;
  imagem: string;
  localizacao: string;
  cidade: string;
  comodidades: string[];
  latitude: number | null;
  longitude: number | null;
  destaque: boolean;
}

export interface Passagem {
  id: number;
  origem: string;
  destino: string;
  preco: number;
  precoComDesconto: number;
  desconto: number;
  imagem: string;
  companhia: string;
  dataPartida: string;
  duracaoMinutos: number;
  disponivel: boolean;
}

export interface HotelFiltro {
  busca: string;
  precoMax: number | null;
  estrelas: number | null;
  ordem: '' | 'preco_asc' | 'preco_desc' | 'estrelas';
}

export interface Banner {
  id: number;
  titulo: string;
  descricao: string;
  imagem: string;
  linkDestino: string;
  tipo: 'hero' | 'carousel';
}
