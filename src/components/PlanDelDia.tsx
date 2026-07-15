'use client';

import { useEffect, useState } from 'react';
import { CATEGORIAS, Lugar, direccionDe, lugares } from '@/data/lugares';
import { SLOTS_PLAN, generarPlan, planComoTexto, reRollSlot } from '@/lib/random';
import { lanzarConfetti } from '@/lib/confetti';
import { emojiDe } from '@/lib/emoji';
import { useProgreso } from './ProgresoContext';

const CLAVE_PLAN = 'cdmx:plan';

function guardarPlan(plan: Lugar[]) {
  try {
    window.localStorage.setItem(
      CLAVE_PLAN,
      JSON.stringify({ slots: plan.map((l) => l.id) }),
    );
  } catch {
    // sin almacenamiento disponible: el plan vive solo en memoria
  }
}

function cargarPlan(): Lugar[] | null {
  try {
    const crudo = window.localStorage.getItem(CLAVE_PLAN);
    if (!crudo) return null;
    const { slots } = JSON.parse(crudo);
    if (!Array.isArray(slots) || slots.length !== SLOTS_PLAN.length) return null;
    const porId = new Map(lugares.map((l) => [l.id, l]));
    const plan = slots.map((id: number) => porId.get(id));
    return plan.every(Boolean) ? (plan as Lugar[]) : null;
  } catch {
    return null;
  }
}

export function PlanDelDia() {
  const { visitados } = useProgreso();
  const [plan, setPlan] = useState<Lugar[] | null>(null);
  const [copiado, setCopiado] = useState(false);

  useEffect(() => {
    setPlan(cargarPlan());
  }, []);

  const generar = () => {
    const nuevo = generarPlan();
    setPlan(nuevo);
    guardarPlan(nuevo);
    lanzarConfetti({ x: 0.5, y: 0.4 });
  };

  const reRoll = (indice: number) => {
    if (!plan) return;
    const nuevo = reRollSlot(plan, indice);
    setPlan(nuevo);
    guardarPlan(nuevo);
  };

  const copiar = async () => {
    if (!plan) return;
    try {
      await navigator.clipboard.writeText(planComoTexto(plan));
      setCopiado(true);
      setTimeout(() => setCopiado(false), 2000);
    } catch {
      // el navegador bloqueó el portapapeles: no rompemos nada
    }
  };

  return (
    <section
      id="plan"
      className="scroll-mt-8 border-y-4 border-tinta bg-morado-pastel px-4 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-3xl text-center">
        <p className="cartoon-sm mx-auto mb-4 w-fit bg-morado px-4 py-1 text-sm font-bold text-white">
          Un día completo, cero decisiones
        </p>
        <h2 className="text-4xl sm:text-5xl">Tu plan del día 🗓️</h2>
        <p className="mx-auto mt-3 max-w-lg font-semibold text-tinta/70">
          Desayuno, cultura, comida, compras y fiesta: la baraja arma tu
          itinerario de la mañana a la noche.
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={generar}
            className="cartoon presionable cursor-pointer bg-morado px-8 py-3 text-xl font-bold text-white"
          >
            {plan ? '🎲 Otro plan' : '✨ Generar mi plan'}
          </button>
          {plan && (
            <button
              type="button"
              onClick={copiar}
              className="cartoon presionable cursor-pointer bg-white px-8 py-3 text-xl font-bold"
            >
              {copiado ? '✅ ¡Copiado!' : '📋 Copiar plan'}
            </button>
          )}
        </div>

        {plan && (
          <ol className="mt-10 space-y-0 text-left">
            {plan.map((lugar, i) => {
              const slot = SLOTS_PLAN[i];
              const meta = CATEGORIAS[lugar.etiqueta];
              const direccion = direccionDe(lugar);
              const visitado = visitados.hydrated && visitados.ids.has(lugar.id);
              return (
                <li key={slot.clave} className="relative">
                  {i > 0 && (
                    <div
                      aria-hidden="true"
                      className="mx-auto h-8 w-1 border-l-4 border-dashed border-tinta/50"
                    />
                  )}
                  <div
                    className="cartoon animate-pop flex flex-wrap items-center gap-4 p-4 sm:flex-nowrap"
                    style={
                      {
                        backgroundColor: meta.pastel,
                        '--giro': `${(i % 2 === 0 ? 1 : -1) * 0.6}deg`,
                        animationDelay: `${i * 90}ms`,
                      } as React.CSSProperties
                    }
                  >
                    <div className="flex w-24 shrink-0 flex-col items-center">
                      <span className="text-3xl" aria-hidden="true">
                        {slot.emoji}
                      </span>
                      <span className="font-display text-sm">{slot.momento}</span>
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-bold uppercase tracking-wider text-tinta/60">
                        {slot.titulo}
                      </p>
                      <p className="font-display text-xl leading-tight">
                        {emojiDe(lugar)} {lugar.titulo}
                        {visitado && (
                          <span className="ml-2 align-middle text-sm text-jade">
                            ✓ ya lo conoces
                          </span>
                        )}
                      </p>
                      {direccion && (
                        <p className="truncate text-sm text-tinta/70">📍 {direccion}</p>
                      )}
                    </div>
                    <div className="flex shrink-0 items-center gap-2">
                      <a
                        href={lugar.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="cartoon-sm presionable bg-white px-3 py-1.5 text-sm font-bold"
                        aria-label={`Cómo llegar a ${lugar.titulo}`}
                      >
                        🗺️
                      </a>
                      <button
                        type="button"
                        onClick={() => reRoll(i)}
                        className="cartoon-sm presionable cursor-pointer bg-white px-3 py-1.5 text-sm font-bold"
                        aria-label={`Cambiar ${slot.titulo}`}
                        title="Cambiar este lugar"
                      >
                        🎲
                      </button>
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>
        )}
      </div>
    </section>
  );
}
