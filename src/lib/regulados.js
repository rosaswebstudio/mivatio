// Peajes y cargos del TÉRMINO DE ENERGÍA en la tarifa 2.0TD (la de los hogares).
//
// Complementa a potencia.js, que tiene los del término de potencia. Las cifras de cada año,
// con su referencia del BOE, están en tarifas.js.
import { ANIO_DATOS, FUENTE_CARGOS, FUENTE_PEAJES, TARIFA } from './tarifas.js';

export { ANIO_DATOS, FUENTE_CARGOS, FUENTE_PEAJES };

/** €/kWh, sin impuestos. */
export const TERMINO_ENERGIA = TARIFA.energia;

/** Lo que se suma al precio de la energía en cada periodo, peajes y cargos juntos. */
export const REGULADO_KWH = {
  punta: TERMINO_ENERGIA.punta.peajes + TERMINO_ENERGIA.punta.cargos,
  llano: TERMINO_ENERGIA.llano.peajes + TERMINO_ENERGIA.llano.cargos,
  valle: TERMINO_ENERGIA.valle.peajes + TERMINO_ENERGIA.valle.cargos,
};

/**
 * Tramos horarios del 2.0TD. Son los que mandan en peajes y cargos, y en las tarifas de
 * mercado libre con discriminación horaria. NO son los que mandan en el precio de la
 * energía del PVPC, que cambia hora a hora con el mercado.
 *
 * Sábados, domingos y festivos de ámbito nacional son valle las 24 horas. Los festivos
 * autonómicos y locales no cuentan: ese día se factura como laborable.
 */
export const TRAMOS = [
  { id: 'punta', nombre: 'Punta', horas: 'De 10:00 a 14:00 y de 18:00 a 22:00', dias: 'Solo días laborables' },
  { id: 'llano', nombre: 'Llano', horas: 'De 8:00 a 10:00, de 14:00 a 18:00 y de 22:00 a 24:00', dias: 'Solo días laborables' },
  { id: 'valle', nombre: 'Valle', horas: 'De 00:00 a 8:00', dias: 'Laborables, y las 24 horas de sábados, domingos y festivos nacionales' },
];

/** Formatea un €/kWh como céntimos con los decimales que hacen falta para no mentir. */
export const centKwh = (n) =>
  (n * 100).toLocaleString('es-ES', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
