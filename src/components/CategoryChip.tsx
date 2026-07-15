'use client';

interface Props {
  emoji: string;
  label: string;
  cantidad?: number;
  activo: boolean;
  color?: string;
  onClick: () => void;
}

export function CategoryChip({ emoji, label, cantidad, activo, color, onClick }: Props) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={activo}
      className="cartoon-sm presionable flex items-center gap-1.5 px-4 py-2 font-semibold cursor-pointer"
      style={{
        backgroundColor: activo ? (color ?? 'var(--color-tinta)') : '#ffffff',
        color: activo ? '#ffffff' : 'var(--color-tinta)',
      }}
    >
      <span className={activo ? 'animate-meneo inline-block' : 'inline-block'}>{emoji}</span>
      <span>{label}</span>
      {cantidad !== undefined && (
        <span
          className="ml-1 rounded-full border-2 border-tinta px-2 text-sm"
          style={{
            backgroundColor: activo ? '#ffffff' : 'var(--color-papel)',
            color: 'var(--color-tinta)',
          }}
        >
          {cantidad}
        </span>
      )}
    </button>
  );
}
