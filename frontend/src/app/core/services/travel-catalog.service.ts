import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { catchError, forkJoin, map, of } from 'rxjs';

const API_URL = 'http://localhost:3000/api';

export interface DashboardCard {
  tag: string;
  title: string;
  description: string;
  image: string;
  meta: string;
}

interface BannerResponse {
  titulo: string;
  descricao: string;
  imagem: string;
  tipo: string;
}

interface HotelResponse {
  nome: string;
  descricao: string;
  preco: number;
  estrelas: number;
  imagem: string;
  localizacao: string;
}

interface PassagemResponse {
  origem: string;
  destino: string;
  precoComDesconto: number;
  desconto: number;
  imagem: string;
  companhia: string;
}

@Injectable({
  providedIn: 'root',
})
export class TravelCatalogService {
  constructor(private readonly http: HttpClient) {}

  getDashboardCards() {
    return forkJoin({
      hero: this.http.get<BannerResponse>(`${API_URL}/banners/hero`).pipe(catchError(() => of(null))),
      hoteis: this.http.get<HotelResponse[]>(`${API_URL}/hoteis/destaque`).pipe(catchError(() => of([]))),
      passagens: this.http.get<PassagemResponse[]>(`${API_URL}/passagens/descontos`).pipe(catchError(() => of([]))),
    }).pipe(
      map(({ hero, hoteis, passagens }) => {
        const cards: DashboardCard[] = [];

        if (hero) {
          cards.push({
            tag: 'Banner',
            title: hero.titulo,
            description: hero.descricao,
            image: hero.imagem,
            meta: hero.tipo,
          });
        }

        cards.push(
          ...hoteis.slice(0, 2).map(hotel => ({
            tag: 'Hotel',
            title: hotel.nome,
            description: hotel.descricao,
            image: hotel.imagem,
            meta: `${hotel.localizacao} - ${hotel.estrelas} estrelas`,
          })),
        );

        cards.push(
          ...passagens.slice(0, 3).map(passagem => ({
            tag: 'Passagem',
            title: `${passagem.origem} para ${passagem.destino}`,
            description: `${passagem.companhia} com ${passagem.desconto}% de desconto.`,
            image: passagem.imagem,
            meta: `A partir de R$ ${passagem.precoComDesconto.toFixed(2)}`,
          })),
        );

        return cards;
      }),
    );
  }
}
