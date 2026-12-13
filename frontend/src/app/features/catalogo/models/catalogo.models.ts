export interface DashboardCard {
  tag: string;
  title: string;
  description: string;
  image: string;
  meta: string;
}

export interface BannerResponse {
  titulo: string;
  descricao: string;
  imagem: string;
  tipo: string;
}

export interface HotelResponse {
  nome: string;
  descricao: string;
  preco: number;
  estrelas: number;
  imagem: string;
  localizacao: string;
}

export interface PassagemResponse {
  origem: string;
  destino: string;
  precoComDesconto: number;
  desconto: number;
  imagem: string;
  companhia: string;
}
