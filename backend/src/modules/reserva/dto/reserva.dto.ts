import { z } from 'zod';

const data = z
  .string()
  .regex(/^\d{4}-\d{2}-\d{2}$/, 'Data deve estar no formato AAAA-MM-DD')
  .transform(valor => new Date(`${valor}T00:00:00.000Z`))
  .refine(valor => !Number.isNaN(valor.getTime()), 'Data inválida');

const id = z.number().int().positive();
const viajantes = z.number().int().min(1, 'Informe ao menos 1 viajante').max(9);

export const ReservaCreateSchema = z.discriminatedUnion('tipo', [
  z.object({
    tipo: z.literal('hotel'),
    hotelId: id,
    checkIn: data,
    checkOut: data,
    quartos: z.number().int().min(1).max(5),
    viajantes,
  }),
  z.object({ tipo: z.literal('passagem'), passagemId: id, viajantes }),
]);

export type ReservaCreateDTO = z.infer<typeof ReservaCreateSchema>;

export interface ReservaResponseDTO {
  id: number;
  tipo: 'hotel' | 'passagem';
  titulo: string;
  imagem: string;
  checkIn: string | null;
  checkOut: string | null;
  dataPartida: string | null;
  viajantes: number;
  quartos: number | null;
  total: number;
  status: StatusReserva;
  criadoEm: string;
}

export type StatusReserva = 'CONFIRMADA' | 'CANCELADA';
