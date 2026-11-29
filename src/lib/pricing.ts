// Motor de cálculo del presupuesto orientativo.
// Las tarifas de partida están alineadas con las publicadas en /precios.
// El resultado es una horquilla: el precio final se confirma tras la visita.

export type ServicioPrecio = {
  /** € por m² en cada visita de mantenimiento */
  tarifa: number;
  /** € mínimo por visita (para espacios pequeños) */
  minimo: number;
};

export const SERVICIOS_PRECIO: Record<string, ServicioPrecio> = {
  "Comunidad de propietarios": { tarifa: 0.09, minimo: 55 },
  "Oficina o despacho": { tarifa: 0.42, minimo: 45 },
  "Garaje o trasteros": { tarifa: 0.1, minimo: 60 },
  "Local comercial": { tarifa: 0.38, minimo: 55 },
  "Limpieza puntual": { tarifa: 0.65, minimo: 120 },
  "Limpieza de hogar": { tarifa: 0.4, minimo: 55 },
  "Alfombras y tapicerías": { tarifa: 0.7, minimo: 90 },
  "Apartamento turístico (Airbnb)": { tarifa: 0.55, minimo: 50 },
  "Fachadas y cristales": { tarifa: 0.4, minimo: 90 },
  "Fin de alquiler o mudanza": { tarifa: 0.6, minimo: 150 },
  "Restaurante o bar": { tarifa: 0.55, minimo: 90 },
  "Hotel o alojamiento": { tarifa: 0.45, minimo: 90 },
  "Colegio o escuela": { tarifa: 0.25, minimo: 120 },
  "Gimnasio o centro deportivo": { tarifa: 0.45, minimo: 100 },
  "Clínica o centro sanitario": { tarifa: 0.55, minimo: 100 },
  "Nave industrial": { tarifa: 0.14, minimo: 180 },
};

export const SERVICIOS = Object.keys(SERVICIOS_PRECIO);

export type Frecuencia = "Puntual" | "Semanal" | "Varias veces por semana" | "Diaria";

export type TramoFrecuencia = {
  /** visitas al mes que asume el cálculo */
  visitas: number;
  /** ajuste sobre la tarifa base (a más recurrencia, menos coste por visita) */
  factor: number;
  detalle: string;
};

export const FRECUENCIAS: Record<Frecuencia, TramoFrecuencia> = {
  Puntual: { visitas: 1, factor: 1.15, detalle: "una sola intervención" },
  Semanal: { visitas: 4, factor: 1, detalle: "4 visitas al mes" },
  "Varias veces por semana": { visitas: 8, factor: 0.95, detalle: "8 visitas al mes (2 por semana)" },
  Diaria: { visitas: 20, factor: 0.85, detalle: "20 visitas al mes (5 días por semana)" },
};

export type Presupuesto = {
  servicio: string;
  frecuencia: Frecuencia;
  superficie: number;
  /** € estimados por visita (o por el servicio completo si es puntual) */
  porVisita: number;
  /** horquilla por visita, redondeada a 5 € */
  min: number;
  max: number;
  /** estimación mensual (igual a porVisita si es puntual) */
  mensual: number;
  visitas: number;
  /** coste del trabajo base antes del ajuste por frecuencia */
  base: number;
  /** true si se aplicó el mínimo en lugar de la tarifa por m² */
  aplicaMinimo: boolean;
  esPuntual: boolean;
};

const redondear5 = (n: number) => Math.round(n / 5) * 5;

export function calcularPresupuesto(
  servicio: string,
  superficie: number,
  frecuencia: Frecuencia
): Presupuesto {
  const cfg = SERVICIOS_PRECIO[servicio] ?? { tarifa: 0.4, minimo: 60 };
  const tramo = FRECUENCIAS[frecuencia] ?? FRECUENCIAS.Semanal;
  const m2 = Math.min(Math.max(superficie || 0, 10), 20000);

  const porTarifa = m2 * cfg.tarifa;
  const base = Math.max(cfg.minimo, porTarifa);
  const esPuntual = frecuencia === "Puntual";
  const porVisita = Math.round(base * tramo.factor);

  return {
    servicio,
    frecuencia,
    superficie: m2,
    porVisita,
    min: redondear5(porVisita * 0.88),
    max: redondear5(porVisita * 1.12),
    mensual: esPuntual ? porVisita : porVisita * tramo.visitas,
    visitas: tramo.visitas,
    base: Math.round(base),
    aplicaMinimo: porTarifa < cfg.minimo,
    esPuntual,
  };
}

export const eur = (n: number) =>
  new Intl.NumberFormat("es-ES", { style: "currency", currency: "EUR", maximumFractionDigits: 0 }).format(n);
