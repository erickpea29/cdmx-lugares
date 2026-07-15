const COLORES = ['#f23d8c', '#2e5ef2', '#ffb520', '#17b87b', '#8a4fff'];

function Banderin({ color }: { color: string }) {
  return (
    <svg
      viewBox="0 0 48 52"
      className="h-10 w-8 shrink-0 sm:h-12 sm:w-10"
      aria-hidden="true"
    >
      <path
        d="M1 0 H47 V38 L41.2 46 L35.5 38 L29.8 46 L24 38 L18.2 46 L12.5 38 L6.8 46 L1 38 Z"
        fill={color}
        stroke="#2b1b12"
        strokeWidth="2"
      />
      <circle cx="24" cy="14" r="5" fill="#fff6e9" />
      <rect
        x="19"
        y="24"
        width="10"
        height="10"
        rx="1"
        transform="rotate(45 24 29)"
        fill="#fff6e9"
      />
    </svg>
  );
}

/** Tira decorativa de papel picado; se usa como corona del hero y divisor de secciones. */
export function PapelPicado({ cantidad = 24 }: { cantidad?: number }) {
  return (
    <div
      className="flex justify-center gap-1 overflow-hidden border-t-4 border-tinta pt-0"
      aria-hidden="true"
    >
      {Array.from({ length: cantidad }, (_, i) => (
        <div
          key={i}
          className="origin-top animate-meneo"
          style={{
            animationDelay: `${(i % 6) * 0.25}s`,
            animationDuration: '3.5s',
          }}
        >
          <Banderin color={COLORES[i % COLORES.length]} />
        </div>
      ))}
    </div>
  );
}
