import { memo, useCallback, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Grid, Layers, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { PageHeader3D } from '../components/PageHeader3D';
import { usePageMeta } from '../hooks/usePageMeta';
import { useInfiniteScroll } from '../hooks/useInfiniteScroll';
import galleryData from '../data/gallery.json';

const GalleryGridCard = memo(function GalleryGridCard({ item, idx, isHi, onOpen }) {
  return (
    <button
      type="button"
      onClick={() => onOpen(idx)}
      className="group overflow-hidden rounded-2xl border border-forest/15 bg-cream/85 text-left shadow-soft transition hover:-translate-y-1"
    >
      <div className="relative h-52 overflow-hidden">
        <img
          src={item.image}
          alt={isHi ? item.titleHi : item.titleEn}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-forest-deep/80 via-transparent to-transparent p-5">
          <span className="mb-1.5 inline-block w-fit rounded-full bg-cream/90 px-2.5 py-0.5 text-[10px] font-bold text-forest">
            {item.category}
          </span>
          <h3 className="font-display text-lg font-bold text-white drop-shadow">
            {isHi ? item.titleHi : item.titleEn}
          </h3>
        </div>
      </div>
      <div className="p-4">
        <p className="text-xs text-ink-muted">{item.captionEn}</p>
      </div>
    </button>
  );
});

export default function GalleryPage() {
  const { i18n, t } = useTranslation();
  const isHi = i18n.language === 'hi';
  const [view, setView] = useState('grid');
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightbox, setLightbox] = useState(null);

  usePageMeta('Gallery', 'Gallery with infinite scroll grid, 3D-style carousel, and lightbox.');

  const { visibleItems, hasMore, sentinelRef, loadMore, visibleCount, totalCount } = useInfiniteScroll(
    galleryData,
    3,
    3
  );

  const prev = useCallback(
    () => setActiveIndex((i) => (i - 1 + galleryData.length) % galleryData.length),
    []
  );
  const next = useCallback(
    () => setActiveIndex((i) => (i + 1) % galleryData.length),
    []
  );
  const openLightbox = useCallback((idx) => setLightbox(idx), []);
  const closeLightbox = useCallback(() => setLightbox(null), []);

  return (
    <div>
      <PageHeader3D
        eyebrow={t('nav.gallery')}
        title={isHi ? 'चित्र दीर्घा (गैलरी)' : 'Gallery'}
        subtitle={
          isHi
            ? 'ग्रिड व्यू में इनफिनिट स्क्रॉल और 3D कैरोसेल के बीच स्विच करें।'
            : 'Switch between the infinite-scroll grid (IntersectionObserver) and the 3D perspective carousel.'
        }
        theme="tree"
      />

      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-3">
          <span className="badge-placeholder">
            Showing {view === 'grid' ? visibleCount : galleryData.length} of {totalCount}
          </span>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setView('grid')}
              className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold transition ${
                view === 'grid' ? 'bg-forest text-cream' : 'border border-forest/20 bg-cream/85 text-forest'
              }`}
            >
              <Grid className="h-4 w-4" /> Grid (Infinite Scroll)
            </button>
            <button
              type="button"
              onClick={() => setView('carousel')}
              className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold transition ${
                view === 'carousel' ? 'bg-forest text-cream' : 'border border-forest/20 bg-cream/85 text-forest'
              }`}
            >
              <Layers className="h-4 w-4" /> 3D Carousel
            </button>
          </div>
        </div>

        {view === 'carousel' ? (
          <div className="relative flex flex-col items-center">
            <div className="perspective-1000 relative flex h-64 w-full items-center justify-center overflow-hidden sm:h-80 md:h-96">
              {galleryData.map((item, idx) => {
                const offset = idx - activeIndex;
                const wrapped =
                  offset > galleryData.length / 2
                    ? offset - galleryData.length
                    : offset < -galleryData.length / 2
                    ? offset + galleryData.length
                    : offset;
                if (Math.abs(wrapped) > 2) return null;

                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => (wrapped === 0 ? openLightbox(idx) : setActiveIndex(idx))}
                    className="absolute w-64 overflow-hidden rounded-2xl border border-forest/15 shadow-soft transition-all duration-500 sm:w-80 md:w-96"
                    style={{
                      transform: `translateX(${wrapped * 62}%) scale(${wrapped === 0 ? 1 : 0.8}) rotateY(${wrapped * -24}deg)`,
                      opacity: wrapped === 0 ? 1 : 0.55,
                      zIndex: 10 - Math.abs(wrapped),
                    }}
                  >
                    <div className="relative h-56 overflow-hidden sm:h-64">
                      <img
                        src={item.image}
                        alt={isHi ? item.titleHi : item.titleEn}
                        loading="lazy"
                        className="h-full w-full object-cover"
                      />
                      <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-forest-deep/80 via-forest-deep/20 to-transparent p-5 text-left">
                        <span className="mb-2 inline-block w-fit rounded-full bg-cream/90 px-2.5 py-0.5 text-[10px] font-bold text-forest">
                          {item.category}
                        </span>
                        <h3 className="font-display text-lg font-bold text-white drop-shadow">
                          {isHi ? item.titleHi : item.titleEn}
                        </h3>
                        <p className="mt-1 text-xs text-white/90">{item.captionEn}</p>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="mt-4 flex items-center gap-4">
              <button
                type="button"
                onClick={prev}
                className="rounded-full border border-forest/20 bg-cream p-2.5 text-forest hover:bg-forest hover:text-cream"
                aria-label="Previous image"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <span className="text-xs font-bold text-forest">
                {activeIndex + 1} / {galleryData.length}
              </span>
              <button
                type="button"
                onClick={next}
                className="rounded-full border border-forest/20 bg-cream p-2.5 text-forest hover:bg-forest hover:text-cream"
                aria-label="Next image"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>
        ) : (
          <>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {visibleItems.map((item, idx) => (
                <GalleryGridCard
                  key={item.id}
                  item={item}
                  idx={idx}
                  isHi={isHi}
                  onOpen={openLightbox}
                />
              ))}
            </div>

            {/* Infinite scroll sentinel */}
            {hasMore && (
              <div ref={sentinelRef} className="mt-8 flex justify-center">
                <button
                  type="button"
                  onClick={loadMore}
                  className="btn-outline-forest px-6 py-2.5 text-xs"
                >
                  Load more images ({totalCount - visibleCount} remaining)
                </button>
              </div>
            )}
          </>
        )}
      </section>

      {lightbox !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-forest-deep/85 p-4 backdrop-blur-sm"
          onClick={closeLightbox}
        >
          <div
            className="glass-card relative w-full max-w-2xl overflow-hidden bg-cream/95"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={closeLightbox}
              className="absolute right-3 top-3 rounded-full bg-cream/90 p-2 text-forest shadow hover:bg-marigold"
              aria-label="Close lightbox"
            >
              <X className="h-5 w-5" />
            </button>
            <img
              src={galleryData[lightbox].image}
              alt={isHi ? galleryData[lightbox].titleHi : galleryData[lightbox].titleEn}
              className="h-72 w-full object-cover sm:h-96"
            />
            <div className="p-6">
              <h3 className="font-display text-2xl font-bold text-forest">
                {isHi ? galleryData[lightbox].titleHi : galleryData[lightbox].titleEn}
              </h3>
              <p className="mt-2 text-sm text-ink-muted">{galleryData[lightbox].captionEn}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
