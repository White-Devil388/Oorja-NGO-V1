import { useState } from 'react';
import { Lock, FileText, X } from 'lucide-react';
import { PageHeader3D } from '../components/PageHeader3D';
import { usePageMeta } from '../hooks/usePageMeta';
import donationsData from '../data/donations.json';

export default function DonorPortalPage() {
  const [signedIn, setSignedIn] = useState(false);
  const [receipt, setReceipt] = useState(null);

  usePageMeta('Donor Portal (Demo)', 'UI preview of the donor portal with sample history table and SAMPLE watermarked receipt preview.');

  return (
    <div>
      <PageHeader3D
        eyebrow="Donor Portal · UI Mock"
        title="Donor Portal (Demo)"
        subtitle="Preview the donor login, contribution history table, and SAMPLE watermarked receipt view."
        theme="shield"
      />

      <section className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
        {!signedIn ? (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setSignedIn(true);
            }}
            className="glass-card mx-auto max-w-md p-8 text-center"
          >
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-forest/10 text-forest">
              <Lock className="h-6 w-6" />
            </div>
            <h2 className="font-display text-2xl font-bold text-forest">Donor Sign In (Mock)</h2>
            <p className="mt-2 text-xs text-ink-muted">No real authentication yet. Enter anything to preview the dashboard.</p>
            <div className="mt-5 space-y-3 text-left">
              <input type="email" placeholder="donor@example.com" className="w-full rounded-xl border border-forest/20 bg-cream px-4 py-2.5 text-sm" />
              <input type="password" placeholder="••••••••" className="w-full rounded-xl border border-forest/20 bg-cream px-4 py-2.5 text-sm" />
            </div>
            <button type="submit" className="btn-forest mt-5 w-full">Open Demo Portal</button>
          </form>
        ) : (
          <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="font-display text-2xl font-bold text-forest">Sample Donation History</h2>
                <p className="text-xs text-ink-muted">Mock data from local JSON — requires backend for real accounts.</p>
              </div>
              <button type="button" onClick={() => setSignedIn(false)} className="btn-outline-forest px-4 py-2 text-xs">
                Sign out
              </button>
            </div>

            <div className="glass-card overflow-x-auto p-4">
              <table className="w-full min-w-[600px] text-left text-sm">
                <thead>
                  <tr className="border-b border-forest/15 text-xs uppercase tracking-wider text-ink-muted">
                    <th className="py-3 pr-4">Ref</th>
                    <th className="py-3 pr-4">Date</th>
                    <th className="py-3 pr-4">Campaign</th>
                    <th className="py-3 pr-4">Amount</th>
                    <th className="py-3 pr-4">Method</th>
                    <th className="py-3">Receipt</th>
                  </tr>
                </thead>
                <tbody>
                  {donationsData.map((d) => (
                    <tr key={d.id} className="border-b border-forest/10 last:border-0">
                      <td className="py-3 pr-4 font-mono text-xs font-bold text-forest">{d.id}</td>
                      <td className="py-3 pr-4 text-ink-muted">{d.date}</td>
                      <td className="py-3 pr-4">{d.campaign}</td>
                      <td className="py-3 pr-4 font-bold text-forest">₹{d.amount.toLocaleString('en-IN')}</td>
                      <td className="py-3 pr-4 text-xs">{d.method}</td>
                      <td className="py-3">
                        <button
                          type="button"
                          onClick={() => setReceipt(d)}
                          className="inline-flex items-center gap-1 rounded-lg bg-forest/10 px-2.5 py-1 text-xs font-semibold text-forest hover:bg-forest hover:text-cream"
                        >
                          <FileText className="h-3.5 w-3.5" /> Preview
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </section>

      {receipt && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-forest-deep/80 p-4" onClick={() => setReceipt(null)}>
          <div className="glass-card relative w-full max-w-md overflow-hidden p-8" onClick={(e) => e.stopPropagation()}>
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden">
              <span className="-rotate-45 select-none text-6xl font-black tracking-widest text-saffron/15">
                SAMPLE
              </span>
            </div>
            <button type="button" onClick={() => setReceipt(null)} className="absolute right-4 top-4 text-forest" aria-label="Close">
              <X className="h-5 w-5" />
            </button>
            <div className="relative z-10 space-y-3">
              <span className="badge-placeholder">SAMPLE RECEIPT PREVIEW — NOT VALID FOR TAX</span>
              <h3 className="font-display text-2xl font-bold text-forest">Oorja Health Care Foundation</h3>
              <p className="text-xs text-ink-muted">Ref: {receipt.id} · Date: {receipt.date}</p>
              <div className="rounded-xl border border-dashed border-forest/25 bg-cream/90 p-4 text-sm">
                <p><strong>Donor:</strong> {receipt.donorName}</p>
                <p><strong>Campaign:</strong> {receipt.campaign}</p>
                <p><strong>Amount:</strong> ₹{receipt.amount.toLocaleString('en-IN')} ({receipt.frequency})</p>
                <p><strong>Method:</strong> {receipt.method}</p>
              </div>
              <p className="text-[11px] text-ink-muted">Real 80G PDF receipts will be generated automatically once the backend is connected.</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
