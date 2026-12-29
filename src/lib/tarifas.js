// Peajes y cargos de la tarifa 2.0TD por año, leídos en el BOE. Los consumen potencia.js
// (término de potencia) y regulados.js (término de energía).
//
// El año se elige solo con la fecha de Madrid: los precios se publican a finales de
// diciembre pero no se aplican hasta el 1 de enero, así que se pueden dejar puestos antes y
// el primer build del año nuevo los activa. Si falta el año en curso se usa el último que
// haya, y ANIO_DATOS lo dice en la página.
//
// CADA DICIEMBRE: añadir un bloque nuevo con los dos documentos. En la orden de cargos, el
// 2.0TD es el SEGMENTO TARIFARIO 1.
const TARIFAS = {
  2026: {
    potencia: {
      punta: { peajes: 23.324952, cargos: 4.379461 },
      valle: { peajes: 0.44377, cargos: 0.281653 },
    },
    energia: {
      punta: { peajes: 0.033261, cargos: 0.064292 },
      llano: { peajes: 0.016409, cargos: 0.012858 },
      valle: { peajes: 0.000077, cargos: 0.003215 },
    },
    fuentePeajes: 'Resolución de 18 de diciembre de 2025 de la CNMC (BOE-A-2025-26348)',
    fuenteCargos: 'Orden TED/1524/2025, de 23 de diciembre (BOE-A-2025-26705)',
  },
  // Verificado en el BOE del 29-12-2026. Los peajes cuadran con la suma de transporte y
  // distribución: 3,513090 + 19,541555 = 23,054645 y 0,004684 + 0,026277 = 0,030961.
  2027: {
    potencia: {
      punta: { peajes: 23.054645, cargos: 4.194775 },
      valle: { peajes: 0.431288, cargos: 0.269775 },
    },
    energia: {
      punta: { peajes: 0.030961, cargos: 0.061581 },
      llano: { peajes: 0.015197, cargos: 0.012316 },
      valle: { peajes: 0.000071, cargos: 0.003079 },
    },
    fuentePeajes: 'Resolución de 23 de diciembre de 2026 de la CNMC (BOE-A-2026-27471)',
    fuenteCargos: 'Orden TED/1395/2026, de 23 de diciembre (BOE-A-2026-27419)',
  },
};

/** Año de las tarifas que se aplican en una fecha. */
export function anioVigente(fecha = new Date()) {
  const anio = Number(
    new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Madrid', year: 'numeric' }).format(fecha)
  );
  const anios = Object.keys(TARIFAS).map(Number);
  return Math.max(...anios.filter((a) => a <= anio), Math.min(...anios));
}

export const ANIO_DATOS = anioVigente();
export const TARIFA = TARIFAS[ANIO_DATOS];
export const FUENTE_PEAJES = TARIFA.fuentePeajes;
export const FUENTE_CARGOS = TARIFA.fuenteCargos;
