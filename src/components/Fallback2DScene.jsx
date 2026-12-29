export function Fallback2DScene({ stage = 0.5, className = '' }) {
  const growth = Math.max(0.25, Math.min(1, stage));
  return (
    <div
      className={`relative h-full w-full overflow-hidden bg-gradient-to-b from-[#fce6b8] via-[#fff5df] to-[#d9ead0] ${className}`}
      aria-hidden="true"
    >
      <div className="absolute left-1/2 top-[22%] h-56 w-56 -translate-x-1/2 rounded-full bg-gradient-to-b from-marigold/80 to-marigold/10 blur-sm" />
      <svg viewBox="0 0 1200 700" preserveAspectRatio="xMidYMax slice" className="absolute inset-0 h-full w-full">
        <path d="M0 470 Q280 350 600 440 T1200 420 L1200 700 L0 700 Z" fill="#98C89E" opacity="0.7" />
        <path d="M0 520 Q360 410 720 500 T1200 480 L1200 700 L0 700 Z" fill="#4C9A5B" opacity="0.88" />
        <path d="M0 580 Q420 500 840 570 T1200 545 L1200 700 L0 700 Z" fill="#0F3D2E" />
        <g transform={`translate(600, 560) scale(${0.55 + growth * 0.6})`}>
          <path d="M-14 0 L-8 -165 L8 -165 L14 0 Z" fill="#5D4037" />
          <circle cx="0" cy="-210" r="82" fill="#4C9A5B" />
          <circle cx="-62" cy="-168" r="56" fill="#2E7D4A" />
          <circle cx="62" cy="-168" r="58" fill="#74BC80" />
          <circle cx="-25" cy="-255" r="46" fill="#74BC80" opacity="0.9" />
          <circle cx="0" cy="-190" r="14" fill="#F59E0B" opacity="0.95" />
        </g>
        <circle cx="600" cy="560" r="12" fill="#F59E0B" opacity="0.9" />
        <circle cx="600" cy="560" r="24" fill="#F59E0B" opacity="0.25" />
        <path d="M360 220 Q374 206 388 220 Q402 206 416 220" fill="none" stroke="#0F3D2E" strokeWidth="3" strokeLinecap="round" opacity="0.55" />
        <path d="M810 185 Q822 173 834 185 Q846 173 858 185" fill="none" stroke="#0F3D2E" strokeWidth="2.5" strokeLinecap="round" opacity="0.45" />
        <circle cx="280" cy="390" r="4" fill="#F59E0B" opacity="0.7" />
        <circle cx="480" cy="340" r="3" fill="#FDE68A" opacity="0.9" />
        <circle cx="760" cy="360" r="4.5" fill="#F59E0B" opacity="0.75" />
        <circle cx="930" cy="430" r="3" fill="#FDE68A" opacity="0.85" />
      </svg>
    </div>
  );
}
