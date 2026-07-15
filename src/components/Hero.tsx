'use client';

import { lugares } from '@/data/lugares';
import { PapelPicado } from './PapelPicado';
import { useProgreso } from './ProgresoContext';

const FLOTANTES = [
  { emoji: '🌮', clase: 'left-[6%] top-[30%] text-5xl', retraso: '0s' },
  { emoji: '🏛️', clase: 'left-[14%] top-[65%] text-4xl', retraso: '1.2s' },
  { emoji: '🎡', clase: 'right-[8%] top-[28%] text-5xl', retraso: '0.6s' },
  { emoji: '🛍️', clase: 'right-[15%] top-[68%] text-4xl', retraso: '1.8s' },
  { emoji: '☕', clase: 'left-[26%] top-[14%] text-3xl', retraso: '2.4s' },
  { emoji: '🪅', clase: 'right-[26%] top-[12%] text-3xl', retraso: '0.9s' },
];

const COLORES_TITULO = [
  'var(--color-rosa)',
  'var(--color-anil)',
  'var(--color-cempasuchil)',
  'var(--color-jade)',
  'var(--color-morado)',
];

function TituloColorido({ texto }: { texto: string }) {
  let visible = 0;
  return (
    <>
      {texto.split('').map((letra, i) => {
        const color =
          letra === ' ' ? undefined : COLORES_TITULO[visible++ % COLORES_TITULO.length];
        return (
          <span
            key={i}
            style={{
              color,
              textShadow: letra === ' ' ? undefined : '3px 3px 0 var(--color-tinta)',
            }}
          >
            {letra}
          </span>
        );
      })}
    </>
  );
}

export function Hero() {
  const { visitados } = useProgreso();
  const cuantos = visitados.ids.size;

  return (
    <header className="relative overflow-hidden">
      <PapelPicado />
      <div className="fondo-rayos relative mx-auto max-w-5xl px-4 pb-20 pt-14 text-center sm:pb-24 sm:pt-16">
        {FLOTANTES.map((f) => (
          <span
            key={f.emoji}
            aria-hidden="true"
            className={`animate-flotar pointer-events-none absolute hidden select-none sm:block ${f.clase}`}
            style={{ animationDelay: f.retraso }}
          >
            {f.emoji}
          </span>
        ))}

        <p className="cartoon-sm mx-auto mb-6 w-fit bg-white px-4 py-1 text-sm font-bold">
          🎴 {lugares.length} lugares de la Ciudad de México
        </p>

        <h1 className="text-6xl leading-none sm:text-8xl">
          <TituloColorido texto="Lotería CDMX" />
        </h1>

        <p className="mx-auto mt-6 max-w-xl text-lg font-semibold text-tinta/80 sm:text-xl">
          La ciudad es una baraja: saca una carta al azar, arma tu plan del día
          y colecciona los lugares que ya viviste.
        </p>

        <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
          <a
            href="#ruleta"
            className="cartoon presionable bg-rosa px-7 py-3 text-lg font-bold text-white"
          >
            🎴 ¡Sácame una carta!
          </a>
          <a
            href="#plan"
            className="cartoon presionable bg-morado px-7 py-3 text-lg font-bold text-white"
          >
            🗓️ Plan del día
          </a>
          <a
            href="#explorar"
            className="cartoon presionable bg-white px-7 py-3 text-lg font-bold"
          >
            🔍 Explorar todo
          </a>
        </div>

        {visitados.hydrated && cuantos > 0 && (
          <p className="cartoon-sm animate-pop mx-auto mt-8 w-fit bg-jade-pastel px-4 py-1 font-bold">
            ✓ Ya coleccionaste {cuantos} {cuantos === 1 ? 'lugar' : 'lugares'}
          </p>
        )}
      </div>
    </header>
  );
}
