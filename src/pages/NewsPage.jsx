import { useCallback, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Calendar, MapPin, X } from 'lucide-react';
import { PageHeader3D } from '../components/PageHeader3D';
import { PaginationControls } from '../components/PaginationControls';
import { usePageMeta } from '../hooks/usePageMeta';
import { usePagination } from '../hooks/usePagination';
import newsData from '../data/news.json';

export default function NewsPage() {
  const { i18n, t } = useTranslation();
  const isHi = i18n.language === 'hi';
  const [selected, setSelected] = useState(null);

  usePageMeta('News & Events', 'Placeholder announcements and upcoming community health events.');

  const pagination = usePagination(newsData, 2);

  const handleOpen = useCallback((item) => setSelected(item), []);
  const handleClose = useCallback(() => setSelected(null), []);

  return (
    <div>
      <PageHeader3D
        eyebrow={t('nav.news')}
        title={isHi ? 'समाचार एवं कार्यक्रम' : 'News & Events'}
        subtitle={
          isHi
            ? 'आगामी शिविरों और सामुदायिक अपडेट के लिए नमूना सूचनाएं।'
            : 'Template announcements for upcoming health camps and community drives with pagination.'
        }
        theme="camp"
      />

      <section className="mx-auto max-w-5xl space-y-5 px-4 py-12 sm:px-6 lg:px-8">
        {pagination.paginatedItems.map((n) => (
          <article key={n.id} className="glass-card flex flex-col overflow-hidden sm:flex-row sm:items-center">
            <img
              src={n.image}
              alt={isHi ? n.titleHi : n.titleEn}
              loading="lazy"
              className="h-44 w-full shrink-0 object-cover sm:h-36 sm:w-52"
            />
            <div className="flex flex-1 flex-col justify-between gap-4 p-6 sm:flex-row sm:items-center">
              <div>
                <div className="mb-2 flex flex-wrap items-center gap-2 text-xs font-semibold text-leaf">
                  <span className="badge-placeholder">{n.type}</span>
                  <span className="inline-flex items-center gap-1"><Calendar className="h-3.5 w-3.5" /> {n.date}</span>
                  <span className="inline-flex items-center gap-1"><MapPin className="h-3.5 w-3.5" /> {n.location}</span>
                </div>
                <h2 className="font-display text-xl font-bold text-forest">{isHi ? n.titleHi : n.titleEn}</h2>
                <p className="mt-1.5 text-sm text-ink-muted">{isHi ? n.summaryHi : n.summaryEn}</p>
              </div>
              <button type="button" onClick={() => handleOpen(n)} className="btn-outline-forest shrink-0 px-4 py-2 text-xs">
                Read details
              </button>
            </div>
          </article>
        ))}

        <PaginationControls
          currentPage={pagination.currentPage}
          totalPages={pagination.totalPages}
          hasPrev={pagination.hasPrev}
          hasNext={pagination.hasNext}
          onPageChange={pagination.goToPage}
          onPrev={pagination.prevPage}
          onNext={pagination.nextPage}
        />
      </section>

      {selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-forest-deep/75 p-4" onClick={handleClose}>
          <div className="glass-card relative w-full max-w-lg overflow-hidden bg-cream/95" onClick={(e) => e.stopPropagation()}>
            <img src={selected.image} alt={selected.titleEn} className="h-44 w-full object-cover" />
            <div className="p-7">
              <button type="button" onClick={handleClose} className="absolute right-4 top-4 rounded-full bg-cream/90 p-1.5 text-forest hover:text-saffron" aria-label="Close">
                <X className="h-5 w-5" />
              </button>
              <span className="badge-placeholder mb-3">{selected.type} · {selected.date}</span>
              <h3 className="font-display text-2xl font-bold text-forest">{isHi ? selected.titleHi : selected.titleEn}</h3>
              <p className="mt-2 text-xs font-semibold text-leaf">{selected.location}</p>
              <p className="mt-4 text-sm leading-relaxed text-ink-muted">{selected.bodyEn}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
