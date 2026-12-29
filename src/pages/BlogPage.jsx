import { useCallback, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { BookOpen, ArrowLeft } from 'lucide-react';
import { PageHeader3D } from '../components/PageHeader3D';
import { PaginationControls } from '../components/PaginationControls';
import { usePageMeta } from '../hooks/usePageMeta';
import { usePagination } from '../hooks/usePagination';
import blogData from '../data/blog.json';

export default function BlogPage() {
  const { i18n, t } = useTranslation();
  const isHi = i18n.language === 'hi';
  const [active, setActive] = useState(null);

  usePageMeta('Blog & Health Reading', 'Educational placeholder articles with pagination.');

  const pagination = usePagination(blogData, 2);

  const handleOpen = useCallback((post) => setActive(post), []);
  const handleBack = useCallback(() => setActive(null), []);

  return (
    <div>
      <PageHeader3D
        eyebrow={t('nav.blog')}
        title={isHi ? 'ब्लॉग एवं स्वास्थ्य लेख' : 'Blog & Stories'}
        subtitle={
          isHi
            ? 'स्वास्थ्य जागरूकता, हर्बल देखभाल और पर्यावरण पर सरल पठनीय लेख।'
            : 'Calm, practical reading on preventive health, herbal awareness, and trees with clean pagination.'
        }
        theme="herbal"
      />

      <section className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
        {active ? (
          <article className="glass-card overflow-hidden">
            <img
              src={active.image}
              alt={isHi ? active.titleHi : active.titleEn}
              className="h-60 w-full object-cover sm:h-80"
            />
            <div className="p-7 sm:p-10">
              <button
                type="button"
                onClick={handleBack}
                className="mb-5 inline-flex items-center gap-1.5 text-sm font-semibold text-forest hover:text-saffron"
              >
                <ArrowLeft className="h-4 w-4" /> {t('cta.backToList')}
              </button>
              <div className="mb-3 flex flex-wrap items-center gap-2 text-xs text-ink-muted">
                <span className="badge-placeholder">{active.category}</span>
                <span>{active.author}</span>
                <span>· {active.date}</span>
                <span>· {active.readTime}</span>
              </div>
              <h2 className="font-display text-3xl font-bold text-forest">{isHi ? active.titleHi : active.titleEn}</h2>
              <div className="mt-6 space-y-4 text-sm leading-relaxed text-ink sm:text-base">
                {active.bodyEn.split('\n\n').map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>
            </div>
          </article>
        ) : (
          <>
            <div className="grid gap-6 md:grid-cols-2">
              {pagination.paginatedItems.map((post) => (
                <article key={post.id} className="glass-card flex flex-col justify-between overflow-hidden">
                  <div>
                    <img
                      src={post.image}
                      alt={isHi ? post.titleHi : post.titleEn}
                      loading="lazy"
                      className="h-48 w-full object-cover"
                    />
                    <div className="p-6 pb-0">
                      <span className="badge-placeholder mb-3">{post.category}</span>
                      <h2 className="font-display text-xl font-bold text-forest">{isHi ? post.titleHi : post.titleEn}</h2>
                      <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">{post.summaryEn}</p>
                    </div>
                  </div>
                  <div className="mt-5 flex items-center justify-between border-t border-forest/10 p-6 pt-4 text-xs">
                    <span className="text-ink-muted">{post.readTime}</span>
                    <button
                      type="button"
                      onClick={() => handleOpen(post)}
                      className="inline-flex items-center gap-1 font-bold text-forest hover:text-saffron"
                    >
                      <BookOpen className="h-3.5 w-3.5" /> Read
                    </button>
                  </div>
                </article>
              ))}
            </div>

            <PaginationControls
              currentPage={pagination.currentPage}
              totalPages={pagination.totalPages}
              hasPrev={pagination.hasPrev}
              hasNext={pagination.hasNext}
              onPageChange={pagination.goToPage}
              onPrev={pagination.prevPage}
              onNext={pagination.nextPage}
            />
          </>
        )}
      </section>
    </div>
  );
}
