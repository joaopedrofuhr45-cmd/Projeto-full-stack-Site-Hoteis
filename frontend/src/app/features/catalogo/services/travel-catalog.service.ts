import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { catchError, forkJoin, map, of } from 'rxjs';
import {
  BannerResponse,
  DashboardCard,
  HotelResponse,
  PassagemResponse,
} from '../models/catalogo.models';

// Caminho relativo: em dev o proxy do ng serve aponta para localhost:3000;
// no Docker, o nginx faz o proxy de /api para o backend. Nada de URL fixa.
const API_URL = '/api';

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
