'use client';

import { useEffect, useRef, useState } from 'react';
import {
  CATEGORIAS,
  Categoria,
  Lugar,
  ORDEN_CATEGORIAS,
  lugares,
} from '@/data/lugares';
import { pickRandom, sacarCarta } from '@/lib/random';
import { lanzarLoteria } from '@/lib/confetti';
import { CategoryChip } from './CategoryChip';
import { PlaceCard } from './PlaceCard';
import { useProgreso } from './ProgresoContext';

type Seleccion = Categoria | 'todas';

export function Ruleta() {
  const { visitados } = useProgreso();
  const [seleccion, setSeleccion] = useState<Seleccion>('todas');
  const [incluirVisitados, setIncluirVisitados] = useState(false);
  const [girando, setGirando] = useState(false);
  const [nombreCiclo, setNombreCiclo] = useState('');
  const [resultado, setResultado] = useState<Lugar | null>(null);
  const [agotado, setAgotado] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  const sacar = () => {
    if (girando) return;
    setGirando(true);
    setResultado(null);
    setAgotado(false);

    const pool =
      seleccion === 'todas'
        ? lugares
        : lugares.filter((l) => l.etiqueta === seleccion);

    // Barajado tipo tragamonedas: los nombres pasan rápido y van frenando.
    let espera = 55;
    const paso = () => {
      setNombreCiclo(pickRandom(pool)?.titulo ?? '');
      espera *= 1.22;
      if (espera < 300) {
        timeoutRef.current = setTimeout(paso, espera);
      } else {
        timeoutRef.current = setTimeout(() => {
          const { lugar, agotado } = sacarCarta({
            categoria: seleccion,
            visitados: incluirVisitados ? undefined : visitados.ids,
          });
          setResultado(lugar);
          setAgotado(agotado);
          setGirando(false);
          lanzarLoteria();
        }, espera);
      }
    };
    paso();
  };

  return (
    <section id="ruleta" className="relative scroll-mt-8 px-4 py-16 sm:py-20">
      <div className="fondo-lunares pointer-events-none absolute inset-0 opacity-[0.06]" />
      <div className="relative mx-auto max-w-4xl text-center">
        <p className="cartoon-sm mx-auto mb-4 w-fit bg-rosa px-4 py-1 text-sm font-bold text-white">
          La suerte decide
        </p>
        <h2 className="text-4xl sm:text-5xl">¿A dónde hoy? 🎴</h2>
        <p className="mx-auto mt-3 max-w-lg font-semibold text-tinta/70">
          Elige un palo de la baraja (o déjalo todo al azar) y saca una carta.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <CategoryChip
            emoji="🎲"
            label="Sorpréndeme"
            activo={seleccion === 'todas'}
            color="var(--color-morado)"
            onClick={() => setSeleccion('todas')}
          />
          {ORDEN_CATEGORIAS.map((cat) => (
            <CategoryChip
              key={cat}
              emoji={CATEGORIAS[cat].emoji}
              label={CATEGORIAS[cat].label}
              activo={seleccion === cat}
              color={CATEGORIAS[cat].color}
              onClick={() => setSeleccion(cat)}
            />
          ))}
        </div>

        <label className="mt-4 inline-flex cursor-pointer items-center gap-2 text-sm font-semibold text-tinta/70">
          <input
            type="checkbox"
            checked={incluirVisitados}
            onChange={(e) => setIncluirVisitados(e.target.checked)}
            className="h-4 w-4 accent-jade"
          />
          Incluir lugares que ya visité
        </label>

        <div className="mt-8">
          <button
            type="button"
            onClick={sacar}
            disabled={girando}
            className="cartoon presionable cursor-pointer bg-cempasuchil px-10 py-4 text-2xl font-bold disabled:cursor-wait disabled:opacity-80"
          >
            {girando ? 'Barajando… 🌀' : '¡Sácame una carta!'}
          </button>
        </div>

        <div className="mx-auto mt-10 max-w-xl">
          {girando && (
            <div className="cartoon animate-tembleque bg-morado px-6 py-14 text-white">
              <div className="fondo-rombos -m-6 -my-14 rounded-3xl px-6 py-14">
                <p className="text-sm font-bold uppercase tracking-widest text-white/80">
                  Barajando la ciudad…
                </p>
                <p className="mt-3 min-h-[2.5rem] text-2xl font-display">
                  {nombreCiclo}
                </p>
              </div>
            </div>
          )}

          {!girando && resultado && (
            <div key={resultado.id} className="animate-voltear text-left">
              {agotado && (
                <p className="cartoon-sm mx-auto mb-4 w-fit bg-jade-pastel px-4 py-1 text-center text-sm font-bold">
                  🎉 ¡Ya visitaste todos los de esta categoría! Va una repetida.
                </p>
              )}
              <PlaceCard lugar={resultado} sinGiro />
              <div className="mt-4 text-center">
                <button
                  type="button"
                  onClick={sacar}
                  className="cartoon-sm presionable cursor-pointer bg-white px-5 py-2 font-bold"
                >
                  🔁 Otra carta
                </button>
              </div>
            </div>
          )}

          {!girando && !resultado && (
            <div className="cartoon fondo-rombos mx-auto flex h-64 max-w-sm items-center justify-center bg-morado">
              <span className="cartoon-sm flex h-20 w-20 items-center justify-center bg-papel text-4xl font-display">
                ?
              </span>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
