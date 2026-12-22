import { strict as assert } from 'node:assert';
import { test } from 'node:test';
import { totalHospedagem, totalPassagem } from '../src/modules/reserva/entities/reserva.entity';

const dia = (d: string) => new Date(`${d}T00:00:00.000Z`);
const hoje = dia('2027-01-10');
const base = { checkIn: dia('2027-01-12'), checkOut: dia('2027-01-15'), quartos: 2, viajantes: 4 };

test('hospedagem = diária x noites x quartos', () => {
  assert.equal(totalHospedagem(420, base, hoje), 2520);
});

test('recusa check-in no passado', () => {
  assert.throws(() => totalHospedagem(420, { ...base, checkIn: dia('2027-01-09') }, hoje), /passado/);
});

test('recusa check-out antes do check-in', () => {
  assert.throws(() => totalHospedagem(420, { ...base, checkOut: base.checkIn }, hoje), /depois/);
});

test('recusa hóspedes demais por quarto', () => {
  assert.throws(() => totalHospedagem(420, { ...base, quartos: 1, viajantes: 5 }, hoje), /quarto/);
});

test('passagem multiplica e arredonda em centavos', () => {
  assert.equal(totalPassagem(496.799999, 3), 1490.4);
});
