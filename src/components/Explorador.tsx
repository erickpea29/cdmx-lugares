'use client';

import { useDeferredValue, useMemo, useState } from 'react';
import {
  CATEGORIAS,
  Categoria,
  ORDEN_CATEGORIAS,
  lugares,
} from '@/data/lugares';
import { normalizar } from '@/lib/random';
import { CategoryChip } from './CategoryChip';
import { PlaceCard } from './PlaceCard';
import { useProgreso } from './ProgresoContext';

type FiltroCategoria = Categoria | 'todas';
type FiltroEstado = 'todos' | 'pendientes' | 'visitados' | 'favoritos';

const ESTADOS: Array<{ clave: FiltroEstado; emoji: string; label: string }> = [
  { clave: 'todos', emoji: '🃏', label: 'Todos' },
  { clave: 'pendientes', emoji: '🕵️', label: 'Pendientes' },
  { clave: 'visitados', emoji: '✅', label: 'Visitados' },
  { clave: 'favoritos', emoji: '⭐', label: 'Favoritos' },
];

export function Explorador() {
  const { visitados, favoritos } = useProgreso();
  const [busqueda, setBusqueda] = useState('');
  const [categoria, setCategoria] = useState<FiltroCategoria>('todas');
  const [estado, setEstado] = useState<FiltroEstado>('todos');
  const busquedaDiferida = useDeferredValue(busqueda);

  const filtrados = useMemo(() => {
    const termino = normalizar(busquedaDiferida.trim());
    return lugares.filter((l) => {
      if (categoria !== 'todas' && l.etiqueta !== categoria) return false;
      if (estado === 'pendientes' && visitados.ids.has(l.id)) return false;
      if (estado === 'visitados' && !visitados.ids.has(l.id)) return false;
      if (estado === 'favoritos' && !favoritos.ids.has(l.id)) return false;
      if (termino) {
        const pajar = normalizar(`${l.titulo} ${l.texto} ${l.direccion}`);
        if (!pajar.includes(termino)) return false;
      }
      return true;
    });
  }, [busquedaDiferida, categoria, estado, visitados.ids, favoritos.ids]);

  const limpiar = () => {
    setBusqueda('');
    setCategoria('todas');
    setEstado('todos');
  };

  return (
    <section id="explorar" className="scroll-mt-8 px-4 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl">
        <div className="text-center">
          <p className="cartoon-sm mx-auto mb-4 w-fit bg-anil px-4 py-1 text-sm font-bold text-white">
            Toda la baraja sobre la mesa
          </p>
          <h2 className="text-4xl sm:text-5xl">Explora los {lugares.length} lugares 🔍</h2>
        </div>

        <div className="mx-auto mt-8 max-w-xl">
          <input
            type="search"
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
            placeholder="Busca tacos, museos, café, una calle…"
            aria-label="Buscar lugares"
            className="cartoon w-full bg-white px-5 py-3 text-lg font-semibold placeholder:text-tinta/40 focus:outline-none focus:ring-4 focus:ring-anil/40"
          />
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
          <CategoryChip
            emoji="🌈"
            label="Todas"
            cantidad={lugares.length}
            activo={categoria === 'todas'}
            onClick={() => setCategoria('todas')}
          />
          {ORDEN_CATEGORIAS.map((cat) => (
            <CategoryChip
              key={cat}
              emoji={CATEGORIAS[cat].emoji}
              label={CATEGORIAS[cat].label}
              cantidad={lugares.filter((l) => l.etiqueta === cat).length}
              activo={categoria === cat}
              color={CATEGORIAS[cat].color}
              onClick={() => setCategoria(cat)}
            />
          ))}
        </div>

        <div className="mt-3 flex flex-wrap items-center justify-center gap-2">
          {ESTADOS.map((e) => (
            <CategoryChip
              key={e.clave}
              emoji={e.emoji}
              label={e.label}
              activo={estado === e.clave}
              color="var(--color-jade)"
              onClick={() => setEstado(e.clave)}
            />
          ))}
        </div>

        <p className="mt-6 text-center font-bold text-tinta/60">
          {filtrados.length === lugares.length
            ? 'Toda la colección a la vista'
            : `${filtrados.length} ${filtrados.length === 1 ? 'carta encontrada' : 'cartas encontradas'}`}
        </p>

        {filtrados.length > 0 ? (
          <div
            key={`${categoria}-${estado}-${busquedaDiferida}`}
            className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            {filtrados.map((lugar, i) => (
              <PlaceCard key={lugar.id} lugar={lugar} compacta indice={i} />
            ))}
          </div>
        ) : (
          <div className="cartoon mx-auto mt-10 max-w-md bg-white p-10 text-center">
            <p className="text-5xl" aria-hidden="true">
              🫥
            </p>
            <p className="mt-4 text-xl font-display">Ninguna carta coincide</p>
            <p className="mt-2 text-tinta/70">
              Prueba con otra palabra o quita algún filtro.
            </p>
            <button
              type="button"
              onClick={limpiar}
              className="cartoon-sm presionable mt-5 cursor-pointer bg-cempasuchil px-5 py-2 font-bold"
            >
              Limpiar filtros
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
