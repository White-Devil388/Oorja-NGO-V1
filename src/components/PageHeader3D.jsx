import { lazy, Suspense } from 'react';
import { Link } from 'react-router-dom';
import { useExperience } from '../hooks/useCapabilities';
import { ErrorBoundary } from './ErrorBoundary';
import { Fallback2DScene } from './Fallback2DScene';

const MiniHeaderScene = lazy(() => import('../three/MiniHeaderScene'));

export function PageHeader3D({ eyebrow, title, subtitle, theme = 'tree', cta }) {
  const { use3D } = useExperience();

  return (
    <section className="relative overflow-hidden border-b border-forest/15 bg-gradient-to-r from-[#f8d791]/85 via-[#fcebc6]/85 to-[#b8d8b2]/80">
      <div className="mx-auto grid max-w-7xl items-center gap-5 px-4 py-9 sm:gap-6 sm:px-6 sm:py-12 md:grid-cols-[1.35fr_0.65fr] lg:px-8 lg:py-16">
        <div className="relative z-10">
          {eyebrow && (
            <span className="mb-3 inline-flex items-center rounded-full bg-forest/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-forest sm:text-xs">
              {eyebrow}
            </span>
          )}
          <h1 className="font-display text-2xl font-bold leading-tight text-forest sm:text-4xl lg:text-5xl">
            {title}
          </h1>
          {subtitle && (
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-muted sm:mt-4 sm:text-base lg:text-lg">
              {subtitle}
            </p>
          )}
          {cta && (
            <div className="mt-5 sm:mt-6">
              <Link
                to={cta.to}
                className={cta.variant === 'forest' ? 'btn-forest w-full sm:w-auto' : 'btn-donate w-full sm:w-auto'}
              >
                {cta.label}
              </Link>
            </div>
          )}
        </div>

        <div className="relative h-40 w-full overflow-hidden rounded-2xl border border-forest/10 bg-cream/60 shadow-soft sm:h-48 md:h-52">
          {use3D ? (
            <ErrorBoundary fallback={<Fallback2DScene stage={0.75} />}>
              <Suspense fallback={<Fallback2DScene stage={0.5} />}>
                <MiniHeaderScene theme={theme} />
              </Suspense>
            </ErrorBoundary>
          ) : (
            <Fallback2DScene stage={0.75} />
          )}
        </div>
      </div>
    </section>
  );
}
