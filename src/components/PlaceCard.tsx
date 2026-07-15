'use client';

import { CATEGORIAS, Lugar, descripcionDe, direccionDe } from '@/data/lugares';
import { emojiDe } from '@/lib/emoji';
import { confettiDesdeElemento } from '@/lib/confetti';
import { useProgreso } from './ProgresoContext';

interface Props {
  lugar: Lugar;
  /** Versión reducida para el grid del explorador. */
  compacta?: boolean;
  /** Índice en el grid, para escalonar la animación de entrada. */
  indice?: number;
  /** Desactiva el giro decorativo (útil dentro de la ruleta). */
  sinGiro?: boolean;
}

export function PlaceCard({ lugar, compacta = false, indice = 0, sinGiro = false }: Props) {
  const { visitados, favoritos } = useProgreso();
  const meta = CATEGORIAS[lugar.etiqueta];
  const visitado = visitados.hydrated && visitados.ids.has(lugar.id);
  const favorito = favoritos.hydrated && favoritos.ids.has(lugar.id);
  const descripcion = descripcionDe(lugar);
  const direccion = direccionDe(lugar);
  const giro = sinGiro ? 0 : ((lugar.id % 5) - 2) * 0.8;

  const marcarVisitado = (e: React.MouseEvent<HTMLButtonElement>) => {
    const ahora = visitados.toggle(lugar.id);
    if (ahora) confettiDesdeElemento(e.currentTarget);
  };

  return (
    <article
      className="cartoon carta-jitter animate-pop relative flex flex-col gap-3 p-5"
      style={
        {
          '--giro': `${giro}deg`,
          backgroundColor: meta.pastel,
          animationDelay: `${Math.min(indice * 45, 450)}ms`,
        } as React.CSSProperties
      }
    >
      <header className="flex items-start justify-between gap-2">
        <span className="cartoon-sm bg-white px-3 py-0.5 font-display text-sm shadow-none">
          #{lugar.id}
        </span>
        <span
          className="cartoon-sm px-3 py-0.5 text-xs font-bold text-white shadow-none"
          style={{ backgroundColor: meta.color }}
        >
          {meta.emoji} {meta.label}
        </span>
        <button
          type="button"
          onClick={() => favoritos.toggle(lugar.id)}
          aria-pressed={favorito}
          aria-label={favorito ? 'Quitar de favoritos' : 'Guardar en favoritos'}
          title={favorito ? 'Quitar de favoritos' : 'Guardar en favoritos'}
          className={`cursor-pointer text-2xl leading-none transition-transform hover:scale-125 ${
            favorito ? 'text-cempasuchil drop-shadow-[1px_2px_0_var(--color-tinta)]' : 'text-tinta/25'
          }`}
        >
          ★
        </button>
      </header>

      <div className="flex items-center gap-3">
        <span
          className={`flex shrink-0 items-center justify-center rounded-full border-3 border-tinta bg-white ${
            compacta ? 'h-12 w-12 text-2xl' : 'h-16 w-16 text-3xl'
          }`}
          aria-hidden="true"
        >
          {emojiDe(lugar)}
        </span>
        <h3 className={compacta ? 'text-lg leading-tight' : 'text-2xl leading-tight'}>
          {lugar.titulo}
        </h3>
      </div>

      {descripcion && (
        <p className={`text-tinta/80 ${compacta ? 'line-clamp-3 text-sm' : 'text-base'}`}>
          {descripcion}
        </p>
      )}

      {direccion && (
        <p className="text-sm font-semibold text-tinta/70">📍 {direccion}</p>
      )}

      <footer className="mt-auto flex flex-wrap items-center gap-2 pt-1">
        <a
          href={lugar.url}
          target="_blank"
          rel="noopener noreferrer"
          className="cartoon-sm presionable bg-white px-4 py-1.5 text-sm font-bold"
        >
          🗺️ Cómo llegar
        </a>
        <button
          type="button"
          onClick={marcarVisitado}
          aria-pressed={visitado}
          className={`cartoon-sm presionable cursor-pointer px-4 py-1.5 text-sm font-bold ${
            visitado ? 'bg-jade text-white' : 'bg-papel'
          }`}
        >
          {visitado ? '✓ Visitado' : 'Marcar visitado'}
        </button>
      </footer>

      {visitado && (
        <span
          className="animate-sello pointer-events-none absolute right-3 top-12 rounded-lg border-3 border-jade bg-white/85 px-3 py-1 font-display text-sm tracking-widest text-jade"
          aria-hidden="true"
        >
          ¡VISITADO!
        </span>
      )}
    </article>
  );
}
