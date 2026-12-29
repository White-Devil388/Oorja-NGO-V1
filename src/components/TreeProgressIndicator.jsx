import { useTranslation } from 'react-i18next';
import { SkipForward, Play } from 'lucide-react';
import { useExperience } from '../hooks/useCapabilities';

export function TreeProgressIndicator({ progress }) {
  const { t } = useTranslation();
  const { skipAnimation, setSkipAnimation, prefersReducedMotion, hasWebGL } = useExperience();

  const growthHeight = Math.max(8, Math.min(100, progress * 100));

  return (
    <div className="fixed left-3 top-1/2 z-30 hidden -translate-y-1/2 flex-col items-center gap-3 md:flex">
      <div
        className="glass-card flex flex-col items-center gap-2 px-2 py-3"
        aria-label="Scroll story tree progress"
      >
        <svg viewBox="0 0 36 44" className="h-10 w-8" aria-hidden="true">
          <circle
            cx="18"
            cy="15"
            r={Math.max(2, progress * 12)}
            fill="#4C9A5B"
            opacity={Math.max(0.25, progress)}
          />
          <rect
            x="16.5"
            y={40 - Math.max(4, progress * 24)}
            width="3"
            height={Math.max(4, progress * 24)}
            rx="1.5"
            fill="#5D4037"
          />
          <circle cx="18" cy="39" r="3.5" fill="#F59E0B" />
        </svg>

        <div className="relative h-28 w-1.5 overflow-hidden rounded-full bg-forest/15">
          <div
            className="absolute bottom-0 left-0 right-0 rounded-full bg-gradient-to-t from-marigold via-leaf to-forest transition-all duration-150"
            style={{ height: `${growthHeight}%` }}
          />
        </div>
        <span className="text-[10px] font-bold text-forest">{Math.round(growthHeight)}%</span>
      </div>

      {hasWebGL && !prefersReducedMotion && (
        <button
          type="button"
          onClick={() => setSkipAnimation(!skipAnimation)}
          className="glass-card inline-flex items-center gap-1 rounded-full px-2.5 py-1.5 text-[10px] font-semibold text-forest transition-colors hover:bg-forest hover:text-cream"
          title={skipAnimation ? 'Enable 3D animation' : t('cta.skipAnimation')}
        >
          {skipAnimation ? <Play className="h-3 w-3" /> : <SkipForward className="h-3 w-3" />}
          <span>{skipAnimation ? '3D' : 'Skip'}</span>
        </button>
      )}
    </div>
  );
}
