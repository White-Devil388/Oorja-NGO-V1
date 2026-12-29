import { useCallback, useMemo, useState } from 'react';
import { Download, Lock } from 'lucide-react';
import { usePageMeta } from '../hooks/usePageMeta';
import { usePagination } from '../hooks/usePagination';
import { useDebouncedValue } from '../hooks/useDebouncedValue';
import { PaginationControls } from '../components/PaginationControls';
import donationsData from '../data/donations.json';
import campaignsData from '../data/campaigns.json';

const SECTIONS = ['Text & Banners', 'Campaigns', 'Gallery', 'News & Reports', 'Donations'];

export default function AdminMockPage() {
  const [section, setSection] = useState('Donations');
  const [campaignFilter, setCampaignFilter] = useState('all');
  const [dateFilter, setDateFilter] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const debouncedSearch = useDebouncedValue(searchQuery, 200);

  usePageMeta('Admin Panel Mock', 'No-3D admin UI mock showing content management placeholders and filterable donation table.');

  const rows = useMemo(() => {
    const q = debouncedSearch.trim().toLowerCase();
    return donationsData.filter((d) => {
      const matchCamp = campaignFilter === 'all' || d.campaignId === campaignFilter;
      const matchDate = !dateFilter || d.date >= dateFilter;
      const matchQ =
        !q ||
        d.id.toLowerCase().includes(q) ||
        d.campaign.toLowerCase().includes(q) ||
        d.method.toLowerCase().includes(q);
      return matchCamp && matchDate && matchQ;
    });
  }, [campaignFilter, dateFilter, debouncedSearch]);

  const pagination = usePagination(rows, 5);

  const handleCampaignChange = useCallback(
    (e) => {
      setCampaignFilter(e.target.value);
      pagination.resetPage();
    },
    [pagination]
  );

  const handleDateChange = useCallback(
    (e) => {
      setDateFilter(e.target.value);
      pagination.resetPage();
    },
    [pagination]
  );

  const totalAmount = useMemo(
    () => rows.reduce((sum, r) => sum + r.amount, 0),
    [rows]
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-forest/15 pb-5">
        <div>
          <span className="badge-placeholder mb-2">UI Mock Only · No 3D · Needs Backend</span>
          <h1 className="font-display text-3xl font-bold text-forest">Admin Panel Mock</h1>
          <p className="text-sm text-ink-muted">Changes are local preview only and cannot be saved until a backend is connected.</p>
        </div>
        <button
          type="button"
          disabled
          className="inline-flex cursor-not-allowed items-center gap-2 rounded-xl border border-forest/20 bg-forest/5 px-4 py-2 text-xs font-bold text-ink-muted"
        >
          <Download className="h-4 w-4" /> Export CSV (needs backend)
        </button>
      </div>

      <div className="grid gap-6 lg:grid-cols-[220px_1fr]">
        <nav className="flex flex-wrap gap-2 lg:flex-col">
          {SECTIONS.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setSection(s)}
              className={`rounded-xl px-4 py-2.5 text-left text-sm font-semibold transition ${
                section === s ? 'bg-forest text-cream' : 'bg-cream/85 text-forest hover:bg-forest/5'
              }`}
            >
              {s}
            </button>
          ))}
        </nav>

        <div className="glass-card p-6">
          {section === 'Donations' ? (
            <>
              <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="font-display text-xl font-bold text-forest">Donations Table (Sample)</h2>
                  <p className="text-xs font-semibold text-leaf">Filtered Total: ₹{totalAmount.toLocaleString('en-IN')}</p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search ref/method..."
                    className="rounded-lg border border-forest/20 bg-cream/90 px-3 py-1.5 text-xs"
                  />
                  <input
                    type="date"
                    value={dateFilter}
                    onChange={handleDateChange}
                    className="rounded-lg border border-forest/20 bg-cream/90 px-3 py-1.5 text-xs"
                  />
                  <select
                    value={campaignFilter}
                    onChange={handleCampaignChange}
                    className="rounded-lg border border-forest/20 bg-cream/90 px-3 py-1.5 text-xs"
                  >
                    <option value="all">All Campaigns</option>
                    {campaignsData.map((c) => (
                      <option key={c.id} value={c.id}>{c.titleEn}</option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[600px] text-left text-sm">
                  <thead>
                    <tr className="border-b border-forest/15 text-xs uppercase text-ink-muted">
                      <th className="py-2.5 pr-4">ID</th>
                      <th className="py-2.5 pr-4">Date</th>
                      <th className="py-2.5 pr-4">Donor</th>
                      <th className="py-2.5 pr-4">Campaign</th>
                      <th className="py-2.5 pr-4">Amount</th>
                      <th className="py-2.5">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {pagination.paginatedItems.map((r) => (
                      <tr key={r.id} className="border-b border-forest/10 last:border-0">
                        <td className="py-2.5 pr-4 font-mono text-xs">{r.id}</td>
                        <td className="py-2.5 pr-4 text-xs">{r.date}</td>
                        <td className="py-2.5 pr-4 text-xs">{r.donorName}</td>
                        <td className="py-2.5 pr-4 text-xs">{r.campaign}</td>
                        <td className="py-2.5 pr-4 font-bold text-forest">₹{r.amount.toLocaleString('en-IN')}</td>
                        <td className="py-2.5"><span className="badge-placeholder">{r.status}</span></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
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
          ) : (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-xl font-bold text-forest">Manage {section}</h2>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-ink-muted">
                  <Lock className="h-3.5 w-3.5" /> Read-only mock (needs backend)
                </span>
              </div>
              <input
                defaultValue={`[Editable ${section} heading placeholder]`}
                className="w-full rounded-xl border border-forest/20 bg-cream px-4 py-2.5 text-sm"
              />
              <textarea
                rows={4}
                defaultValue={`Use this panel to edit ${section.toLowerCase()}, upload verified photographs, and publish updates once connected to a database/CMS.`}
                className="w-full rounded-xl border border-forest/20 bg-cream px-4 py-2.5 text-sm"
              />
              <div className="flex gap-3">
                <button type="button" disabled className="cursor-not-allowed rounded-xl bg-forest/20 px-5 py-2 text-xs font-bold text-forest/60">
                  Save changes (needs backend)
                </button>
                <button type="button" disabled className="cursor-not-allowed rounded-xl border border-forest/20 px-5 py-2 text-xs font-bold text-ink-muted">
                  Export (needs backend)
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
