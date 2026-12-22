import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Hotel, HotelFiltro, Passagem } from '../models/catalogo.models';

// Caminho relativo: em dev o proxy do ng serve aponta para localhost:3000;
// no Docker, o nginx faz o proxy de /api para o backend. Nada de URL fixa.
const API_URL = '/api';

@Injectable({ providedIn: 'root' })
export class TravelCatalogService {
  private readonly http = inject(HttpClient);

  hoteis(filtro: Partial<HotelFiltro> = {}) {
    let params = new HttpParams();
    for (const [chave, valor] of Object.entries(filtro)) {
      if (valor) params = params.set(chave, valor);
    }
    return this.http.get<Hotel[]>(`${API_URL}/hoteis`, { params });
  }

  hotel(id: string) {
    return this.http.get<Hotel>(`${API_URL}/hoteis/${encodeURIComponent(id)}`);
  }

  passagens() {
    return this.http.get<Passagem[]>(`${API_URL}/passagens`);
  }

  passagem(id: string) {
    return this.http.get<Passagem>(`${API_URL}/passagens/${encodeURIComponent(id)}`);
  }
}
