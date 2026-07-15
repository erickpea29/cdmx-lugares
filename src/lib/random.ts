import { Categoria, Lugar, lugares } from '@/data/lugares';

export function normalizar(texto: string): string {
  return texto
    .toLowerCase()
    .normalize('NFD')
    .replace(/\p{M}/gu, '');
}

export function pickRandom<T>(pool: T[]): T | null {
  if (pool.length === 0) return null;
  return pool[Math.floor(Math.random() * pool.length)];
}

/**
 * Elige un lugar al azar de una categoría (o de todas), evitando visitados
 * y exclusiones. Si el filtro deja la pila vacía, cae de vuelta a la pila
 * completa de la categoría y lo reporta con `agotado`.
 */
export function sacarCarta(opciones: {
  categoria: Categoria | 'todas';
  visitados?: Set<number>;
  excluir?: Set<number>;
}): { lugar: Lugar | null; agotado: boolean } {
  const { categoria, visitados, excluir } = opciones;
  const base = categoria === 'todas' ? lugares : lugares.filter((l) => l.etiqueta === categoria);
  const disponibles = base.filter(
    (l) => !visitados?.has(l.id) && !excluir?.has(l.id),
  );
  if (disponibles.length > 0) return { lugar: pickRandom(disponibles), agotado: false };
  const sinExcluir = base.filter((l) => !excluir?.has(l.id));
  const pila = sinExcluir.length > 0 ? sinExcluir : base;
  return { lugar: pickRandom(pila), agotado: true };
}

export interface SlotPlan {
  clave: string;
  momento: string;
  emoji: string;
  titulo: string;
  categoria: Categoria;
}

export const SLOTS_PLAN: SlotPlan[] = [
  { clave: 'desayuno', momento: 'Mañana', emoji: '☕', titulo: 'Desayuno', categoria: 'comida' },
  { clave: 'cultura', momento: 'Mediodía', emoji: '🏛️', titulo: 'Algo de cultura', categoria: 'cultura' },
  { clave: 'comida', momento: 'Tarde', emoji: '🌮', titulo: 'La comida fuerte', categoria: 'comida' },
  { clave: 'compras', momento: 'Tarde', emoji: '🛍️', titulo: 'De compras', categoria: 'compras' },
  { clave: 'noche', momento: 'Noche', emoji: '🎉', titulo: 'Para cerrar', categoria: 'entretenimiento' },
];

const DESAYUNO_REGEX = /caf[eé]|cafeter|desayun|brunch|panader|pasteler|reposter|chilaquil|churro/;

function poolDesayuno(): Lugar[] {
  return lugares.filter(
    (l) => l.etiqueta === 'comida' && DESAYUNO_REGEX.test(normalizar(l.texto + ' ' + l.titulo)),
  );
}

function elegirParaSlot(slot: SlotPlan, usados: Set<number>): Lugar | null {
  if (slot.clave === 'desayuno') {
    const especial = poolDesayuno().filter((l) => !usados.has(l.id));
    const elegido = pickRandom(especial);
    if (elegido) return elegido;
  }
  return sacarCarta({ categoria: slot.categoria, excluir: usados }).lugar;
}

/** Genera un plan completo: un lugar por slot, sin repetir dentro del plan. */
export function generarPlan(): Lugar[] {
  const usados = new Set<number>();
  return SLOTS_PLAN.map((slot) => {
    const lugar = elegirParaSlot(slot, usados);
    if (lugar) usados.add(lugar.id);
    return lugar!;
  });
}

/** Reemplaza solo un slot del plan, evitando los lugares ya usados. */
export function reRollSlot(plan: Lugar[], indice: number): Lugar[] {
  const usados = new Set(plan.filter((_, i) => i !== indice).map((l) => l.id));
  usados.add(plan[indice].id);
  let nuevo = elegirParaSlot(SLOTS_PLAN[indice], usados);
  if (!nuevo) {
    usados.delete(plan[indice].id);
    nuevo = elegirParaSlot(SLOTS_PLAN[indice], usados);
  }
  if (!nuevo) return plan;
  const copia = [...plan];
  copia[indice] = nuevo;
  return copia;
}

export function planComoTexto(plan: Lugar[]): string {
  const lineas = plan.map((lugar, i) => {
    const slot = SLOTS_PLAN[i];
    return `${slot.emoji} ${slot.momento} — ${slot.titulo}: ${lugar.titulo}\n   📍 ${lugar.url}`;
  });
  return `Mi plan del día en CDMX 🎴\n\n${lineas.join('\n\n')}\n\nHecho con Lotería CDMX`;
}
