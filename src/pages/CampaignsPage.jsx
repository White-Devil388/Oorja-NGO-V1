import { memo, useCallback, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Search } from 'lucide-react';
import { PageHeader3D } from '../components/PageHeader3D';
import { TiltCard } from '../components/TiltCard';
import { ProgressRing } from '../components/ProgressRing';
import { PaginationControls } from '../components/PaginationControls';
import { usePageMeta } from '../hooks/usePageMeta';
import { usePagination } from '../hooks/usePagination';
import { useDebouncedValue } from '../hooks/useDebouncedValue';
import campaignsData from '../data/campaigns.json';

const FILTERS = [
  { id: 'all', labelEn: 'All', labelHi: 'सभी' },
  { id: 'health-camps', labelEn: 'Health Camps', labelHi: 'स्वास्थ्य शिविर' },
  { id: 'women-child-health', labelEn: 'Women & Child', labelHi: 'महिला व बाल' },
  { id: 'health-awareness', labelEn: 'Awareness', labelHi: 'जागरूकता' },
  { id: 'plantation', labelEn: 'Plantation', labelHi: 'वृक्षारोपण' },
];

const CampaignCard = memo(function CampaignCard({ camp, isHi, learnMoreLabel }) {
  const pct = (camp.raisedAmount / camp.goalAmount) * 100;
  return (
    <TiltCard className="glass-card flex flex-col justify-between overflow-hidden">
      <div>
        <img
          src={camp.image}
          alt={isHi ? camp.titleHi : camp.titleEn}
          loading="lazy"
          className="h-48 w-full object-cover"
        />
        <div className="p-6 pb-0">
          <div className="mb-4 flex items-center justify-between">
            <span className="badge-placeholder">{camp.status}</span>
            <ProgressRing percent={pct} size={58} stroke={5} />
          </div>
          <h2 className="font-display text-2xl font-bold text-forest">
            {isHi ? camp.titleHi : camp.titleEn}
          </h2>
          <p className="mt-1 text-xs font-semibold text-leaf">{camp.location}</p>
          <p className="mt-3 text-sm leading-relaxed text-ink-muted">
            {isHi ? camp.summaryHi : camp.summaryEn}
          </p>
        </div>
      </div>

      <div className="mt-6 flex items-center justify-between border-t border-forest/10 p-6 pt-4">
        <div className="text-sm font-bold text-forest">
          ₹{camp.raisedAmount.toLocaleString('en-IN')}{' '}
          <span className="text-xs font-normal text-ink-muted">
            / ₹{camp.goalAmount.toLocaleString('en-IN')}
          </span>
        </div>
        <Link to={`/campaigns/${camp.id}`} className="btn-forest px-4 py-2 text-xs">
          {learnMoreLabel}
        </Link>
      </div>
    </TiltCard>
  );
});

export default function CampaignsPage() {
  const { i18n, t } = useTranslation();
  const isHi = i18n.language === 'hi';
  const [filter, setFilter] = useState('all');
  const [query, setQuery] = useState('');
  const debouncedQuery = useDebouncedValue(query, 200);

  usePageMeta('Projects & Campaigns', 'Sample community health campaigns for Oorja Health Care Foundation.');

  const filtered = useMemo(() => {
    const q = debouncedQuery.trim().toLowerCase();
    return campaignsData.filter((c) => {
      const matchCat = filter === 'all' || c.category === filter;
      const matchQuery =
        !q ||
        c.titleEn.toLowerCase().includes(q) ||
        c.titleHi.includes(q) ||
        c.summaryEn.toLowerCase().includes(q);
      return matchCat && matchQuery;
    });
  }, [filter, debouncedQuery]);

  const pagination = usePagination(filtered, 2);

  const handleFilterChange = useCallback(
    (nextFilter) => {
      setFilter(nextFilter);
      pagination.resetPage();
    },
    [pagination]
  );

  const handleSearchChange = useCallback(
    (e) => {
      setQuery(e.target.value);
      pagination.resetPage();
    },
    [pagination]
  );

  return (
    <div>
      <PageHeader3D
        eyebrow={t('nav.campaigns')}
        title={isHi ? 'परियोजनाएँ एवं अभियान' : 'Projects & Campaigns'}
        subtitle={
          isHi
            ? 'ये सभी नमूना अभियान हैं। वास्तविक लक्ष्य और आंकड़े बैकएंड जुड़ने के बाद अपडेट होंगे।'
            : 'Filter and search sample campaigns. Pagination keeps the view fast even as campaigns grow.'
        }
        theme="tree"
      />

      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap gap-2">
            {FILTERS.map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => handleFilterChange(f.id)}
                className={`rounded-full px-4 py-2 text-xs font-bold transition sm:text-sm ${
                  filter === f.id
                    ? 'bg-forest text-cream shadow-sm'
                    : 'border border-forest/20 bg-cream/85 text-forest hover:bg-forest/5'
                }`}
              >
                {isHi ? f.labelHi : f.labelEn}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-72">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" />
            <input
              type="search"
              value={query}
              onChange={handleSearchChange}
              placeholder={isHi ? 'अभियान खोजें...' : 'Search campaigns...'}
              className="w-full rounded-full border border-forest/20 bg-cream/85 py-2 pl-10 pr-4 text-sm text-ink focus:border-leaf focus:outline-none focus:ring-2 focus:ring-marigold/40"
            />
          </div>
        </div>

        {pagination.paginatedItems.length === 0 ? (
          <div className="glass-card p-10 text-center text-sm text-ink-muted">
            {isHi ? 'कोई अभियान नहीं मिला।' : 'No matching campaigns found.'}
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2">
            {pagination.paginatedItems.map((camp) => (
              <CampaignCard
                key={camp.id}
                camp={camp}
                isHi={isHi}
                learnMoreLabel={t('cta.learnMore')}
              />
            ))}
          </div>
        )}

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
    </div>
  );
}
