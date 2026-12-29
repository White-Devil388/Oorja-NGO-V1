import { memo, useMemo } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

function PaginationControlsInner({
  currentPage,
  totalPages,
  onPageChange,
  onPrev,
  onNext,
  hasPrev,
  hasNext,
}) {
  const pages = useMemo(
    () => Array.from({ length: totalPages }, (_, i) => i + 1),
    [totalPages]
  );

  if (totalPages <= 1) return null;

  return (
    <nav
      className="mt-8 flex flex-wrap items-center justify-center gap-1.5 sm:gap-2"
      aria-label="Pagination"
    >
      <button
        type="button"
        onClick={onPrev}
        disabled={!hasPrev}
        className="inline-flex items-center gap-1 rounded-xl border border-forest/20 bg-cream/85 px-3 py-2 text-xs font-semibold text-forest transition hover:bg-forest hover:text-cream disabled:cursor-not-allowed disabled:opacity-40"
        aria-label="Previous page"
      >
        <ChevronLeft className="h-4 w-4" /> Prev
      </button>

      {pages.map((page) => (
        <button
          key={page}
          type="button"
          onClick={() => onPageChange(page)}
          aria-current={page === currentPage ? 'page' : undefined}
          className={`h-9 w-9 rounded-xl text-xs font-bold transition ${
            page === currentPage
              ? 'bg-forest text-cream shadow-sm'
              : 'border border-forest/20 bg-cream/80 text-forest hover:bg-marigold/30'
          }`}
        >
          {page}
        </button>
      ))}

      <button
        type="button"
        onClick={onNext}
        disabled={!hasNext}
        className="inline-flex items-center gap-1 rounded-xl border border-forest/20 bg-cream/85 px-3 py-2 text-xs font-semibold text-forest transition hover:bg-forest hover:text-cream disabled:cursor-not-allowed disabled:opacity-40"
        aria-label="Next page"
      >
        Next <ChevronRight className="h-4 w-4" />
      </button>
    </nav>
  );
}

export const PaginationControls = memo(PaginationControlsInner);
