'use client';

import { createContext, useContext } from 'react';
import { useStoredIds } from '@/hooks/useStoredIds';

type Almacen = ReturnType<typeof useStoredIds>;

interface Progreso {
  visitados: Almacen;
  favoritos: Almacen;
}

const ProgresoCtx = createContext<Progreso | null>(null);

export function ProgresoProvider({ children }: { children: React.ReactNode }) {
  const visitados = useStoredIds('cdmx:visitados');
  const favoritos = useStoredIds('cdmx:favoritos');
  return (
    <ProgresoCtx.Provider value={{ visitados, favoritos }}>
      {children}
    </ProgresoCtx.Provider>
  );
}

export function useProgreso(): Progreso {
  const ctx = useContext(ProgresoCtx);
  if (!ctx) throw new Error('useProgreso debe usarse dentro de <ProgresoProvider>');
  return ctx;
}
