import { BadRequestError } from '../../../shared/errors/bad-request.error';

export const MAX_NOITES = 30;
export const MAX_HOSPEDES_POR_QUARTO = 4;
const UM_DIA_MS = 24 * 60 * 60 * 1000;

// Regras de preço: funções puras, fáceis de testar. O total é SEMPRE calculado
// no servidor — o front só mostra uma prévia.
export function contarNoites(checkIn: Date, checkOut: Date): number {
  return Math.round((checkOut.getTime() - checkIn.getTime()) / UM_DIA_MS);
}

export function arredondar(valor: number): number {
  return Math.round(valor * 100) / 100;
}

export function totalHospedagem(
  diaria: number,
  estadia: { checkIn: Date; checkOut: Date; quartos: number; viajantes: number },
  hoje: Date,
): number {
  const { checkIn, checkOut, quartos, viajantes } = estadia;
  const noites = contarNoites(checkIn, checkOut);

  if (checkIn < hoje) throw new BadRequestError('O check-in não pode ser no passado');
  if (noites < 1) throw new BadRequestError('O check-out deve ser depois do check-in');
  if (noites > MAX_NOITES) throw new BadRequestError(`A estadia máxima é de ${MAX_NOITES} noites`);
  if (viajantes > quartos * MAX_HOSPEDES_POR_QUARTO) {
    throw new BadRequestError(`Cada quarto acomoda até ${MAX_HOSPEDES_POR_QUARTO} hóspedes`);
  }

  return arredondar(diaria * noites * quartos);
}

export function totalPassagem(precoComDesconto: number, viajantes: number): number {
  return arredondar(precoComDesconto * viajantes);
}
