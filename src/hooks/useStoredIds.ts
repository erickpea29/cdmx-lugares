'use client';

import { useCallback, useEffect, useState } from 'react';

/**
 * Set de ids persistido en localStorage, seguro para SSR: el primer render
 * (servidor y cliente) siempre es un set vacío; el contenido real se carga
 * en un efecto y `hydrated` avisa cuándo ya se puede confiar en él.
 */
export function useStoredIds(key: string) {
  const [ids, setIds] = useState<Set<number>>(new Set());
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const crudo = window.localStorage.getItem(key);
      if (crudo) {
        const lista = JSON.parse(crudo);
        if (Array.isArray(lista)) {
          setIds(new Set(lista.filter((n) => typeof n === 'number')));
        }
      }
    } catch {
      // dato corrupto: se ignora y se empieza de cero
    }
    setHydrated(true);
  }, [key]);

  const persistir = useCallback(
    (siguiente: Set<number>) => {
      setIds(siguiente);
      try {
        window.localStorage.setItem(key, JSON.stringify([...siguiente]));
      } catch {
        // almacenamiento lleno o bloqueado: la sesión sigue en memoria
      }
    },
    [key],
  );

  const toggle = useCallback(
    (id: number) => {
      const siguiente = new Set(ids);
      if (siguiente.has(id)) siguiente.delete(id);
      else siguiente.add(id);
      persistir(siguiente);
      return siguiente.has(id);
    },
    [ids, persistir],
  );

  const limpiar = useCallback(() => persistir(new Set()), [persistir]);

  return { ids, hydrated, toggle, limpiar };
}
