'use client';

import { CATEGORIAS, ORDEN_CATEGORIAS, lugares } from '@/data/lugares';
import { useProgreso } from './ProgresoContext';

const INSIGNIAS = [
  { meta: 1, emoji: '🎟️', nombre: 'Primer sello' },
  { meta: 10, emoji: '🌟', nombre: 'Turista curioso' },
  { meta: 25, emoji: '🎒', nombre: 'Explorador' },
  { meta: 50, emoji: '🧭', nombre: 'Cronista urbano' },
  { meta: 100, emoji: '🏆', nombre: 'Leyenda chilanga' },
  { meta: 189, emoji: '👑', nombre: '¡Lotería completa!' },
];

export function Estadisticas() {
  const { visitados } = useProgreso();
  const total = visitados.ids.size;
  const porcentaje = Math.round((total / lugares.length) * 100);

  const reiniciar = () => {
    if (window.confirm('¿Seguro que quieres borrar todo tu progreso de lugares visitados?')) {
      visitados.limpiar();
    }
  };

  return (
    <section
      id="progreso"
      className="scroll-mt-8 border-t-4 border-tinta bg-cempasuchil-pastel px-4 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-3xl text-center">
        <p className="cartoon-sm mx-auto mb-4 w-fit bg-jade px-4 py-1 text-sm font-bold text-white">
          Tu colección
        </p>
        <h2 className="text-4xl sm:text-5xl">Pasaporte chilango 📖</h2>

        <div className="cartoon mx-auto mt-8 w-fit bg-white px-10 py-6">
          <p className="font-display text-6xl">
            {visitados.hydrated ? total : '·'}
            <span className="text-2xl text-tinta/50"> / {lugares.length}</span>
          </p>
          <p className="mt-1 font-bold text-tinta/70">
            lugares visitados · {visitados.hydrated ? porcentaje : 0}%
          </p>
        </div>

        <div className="mt-10 space-y-5 text-left">
          {ORDEN_CATEGORIAS.map((cat) => {
            const meta = CATEGORIAS[cat];
            const delCat = lugares.filter((l) => l.etiqueta === cat);
            const hechos = delCat.filter((l) => visitados.ids.has(l.id)).length;
            const pct = visitados.hydrated ? (hechos / delCat.length) * 100 : 0;
            return (
              <div key={cat}>
                <div className="mb-1 flex items-baseline justify-between font-bold">
                  <span>
                    {meta.emoji} {meta.label}
                  </span>
                  <span className="text-sm text-tinta/60">
                    {hechos} / {delCat.length}
                  </span>
                </div>
                <div className="relative h-7 overflow-visible rounded-full border-3 border-tinta bg-white">
                  <div
                    className="h-full rounded-full transition-[width] duration-700 ease-out"
                    style={{ width: `${pct}%`, backgroundColor: meta.color }}
                  />
                  {pct > 0 && (
                    <span
                      className="animate-meneo absolute top-1/2 -translate-y-1/2 text-xl"
                      style={{ left: `calc(${Math.min(pct, 96)}% - 10px)` }}
                      aria-hidden="true"
                    >
                      {meta.emoji}
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        <h3 className="mt-12 text-2xl">Insignias 🏅</h3>
        <div className="mt-5 flex flex-wrap justify-center gap-3">
          {INSIGNIAS.map((ins) => {
            const ganada = visitados.hydrated && total >= ins.meta;
            return (
              <div
                key={ins.meta}
                className={`cartoon flex w-32 flex-col items-center gap-1 bg-white p-4 ${
                  ganada ? '' : 'opacity-45 grayscale'
                }`}
                title={ganada ? '¡Conseguida!' : `Visita ${ins.meta} lugares`}
              >
                <span className={`text-3xl ${ganada ? 'animate-meneo' : ''}`} aria-hidden="true">
                  {ins.emoji}
                </span>
                <span className="text-center text-sm font-bold leading-tight">{ins.nombre}</span>
                <span className="text-xs text-tinta/60">{ins.meta} lugares</span>
              </div>
            );
          })}
        </div>

        {total > 0 && (
          <button
            type="button"
            onClick={reiniciar}
            className="cartoon-sm presionable mt-10 cursor-pointer bg-white px-5 py-2 text-sm font-bold text-tinta/70"
          >
            🧹 Reiniciar progreso
          </button>
        )}
      </div>
    </section>
  );
}
