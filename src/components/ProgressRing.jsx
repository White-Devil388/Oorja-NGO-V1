import { memo, useMemo } from 'react';

function ProgressRingInner({ percent, size = 64, stroke = 6 }) {
  const { clamped, r, circ, offset } = useMemo(() => {
    const c = Math.max(0, Math.min(100, percent));
    const radius = (size - stroke) / 2;
    const circumference = 2 * Math.PI * radius;
    return {
      clamped: c,
      r: radius,
      circ: circumference,
      offset: circumference - (c / 100) * circumference,
    };
  }, [percent, size, stroke]);

  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke="rgba(15,61,46,0.12)"
          strokeWidth={stroke}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke="#4C9A5B"
          strokeWidth={stroke}
          strokeDasharray={circ}
          strokeDashoffset={offset}
          strokeLinecap="round"
          className="transition-all duration-700 ease-out"
        />
      </svg>
      <span className="absolute text-xs font-bold text-forest">{Math.round(clamped)}%</span>
    </div>
  );
}

export const ProgressRing = memo(ProgressRingInner);
