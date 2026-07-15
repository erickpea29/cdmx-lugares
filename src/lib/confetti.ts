import confetti from 'canvas-confetti';

const COLORES = ['#F23D8C', '#2E5EF2', '#FFB520', '#17B87B', '#8A4FFF', '#FFF6E9'];

function movimientoReducido(): boolean {
  return (
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

export function lanzarConfetti(origen?: { x: number; y: number }) {
  if (movimientoReducido()) return;
  confetti({
    particleCount: 90,
    spread: 75,
    startVelocity: 38,
    scalar: 1.1,
    colors: COLORES,
    origin: origen ?? { x: 0.5, y: 0.6 },
    disableForReducedMotion: true,
  });
}

/** Ráfaga grande para momentos "¡Lotería!" (revelación, plan completo). */
export function lanzarLoteria() {
  if (movimientoReducido()) return;
  const opciones = { colors: COLORES, disableForReducedMotion: true };
  confetti({ ...opciones, particleCount: 70, angle: 60, spread: 65, origin: { x: 0, y: 0.7 } });
  confetti({ ...opciones, particleCount: 70, angle: 120, spread: 65, origin: { x: 1, y: 0.7 } });
  confetti({ ...opciones, particleCount: 60, spread: 100, startVelocity: 45, origin: { x: 0.5, y: 0.5 } });
}

/** Confetti desde el punto donde se hizo clic. */
export function confettiDesdeElemento(el: HTMLElement | null) {
  if (!el) return lanzarConfetti();
  const rect = el.getBoundingClientRect();
  lanzarConfetti({
    x: (rect.left + rect.width / 2) / window.innerWidth,
    y: (rect.top + rect.height / 2) / window.innerHeight,
  });
}
