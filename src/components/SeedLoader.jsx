import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';

export function SeedLoader({ progress = 60, compact = false }) {
  const { t } = useTranslation();

  return (
    <div
      className={`flex flex-col items-center justify-center bg-gradient-to-b from-cream via-cream-dark to-[#e7f0df] ${
        compact ? 'h-48 w-full rounded-card' : 'min-h-[60vh] w-full'
      }`}
      role="status"
      aria-live="polite"
    >
      <motion.div
        animate={{ scale: [0.95, 1.08, 0.95], y: [0, -6, 0] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        className="relative mb-4 flex h-16 w-16 items-center justify-center"
      >
        <div className="absolute inset-0 rounded-full bg-marigold/30 blur-lg" />
        <svg viewBox="0 0 64 64" className="relative h-14 w-14">
          <path d="M32 50V24" stroke="#4C9A5B" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M32 34C22 34 16 27 16 18C25 18 32 24 32 34Z" fill="#4C9A5B" />
          <path d="M32 28C42 28 48 21 48 12C39 12 32 18 32 28Z" fill="#74BC80" />
          <circle cx="32" cy="49" r="5" fill="#F59E0B" />
        </svg>
      </motion.div>
      <p className="mb-3 text-sm font-medium text-forest">{t('common.loadingSeed')}</p>
      <div className="h-1.5 w-44 overflow-hidden rounded-full bg-forest/15">
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-leaf to-marigold"
          initial={{ width: '15%' }}
          animate={{ width: `${Math.min(100, Math.max(20, progress))}%` }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        />
      </div>
    </div>
  );
}
