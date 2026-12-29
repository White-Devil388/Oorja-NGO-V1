import { memo, useCallback, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { FileText, Download, Eye, ShieldCheck, X } from 'lucide-react';
import { PageHeader3D } from '../components/PageHeader3D';
import { PaginationControls } from '../components/PaginationControls';
import { usePageMeta } from '../hooks/usePageMeta';
import { usePagination } from '../hooks/usePagination';
import transparencyData from '../data/transparency.json';

const TransparencyCard = memo(function TransparencyCard({
  doc,
  isHi,
  viewLabel,
  needsBackendLabel,
  onPreview,
}) {
  return (
    <div className="glass-card flex flex-col justify-between p-6">
      <div>
        <div className="mb-4 flex items-center justify-between">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-forest/10 text-forest">
            <FileText className="h-6 w-6" />
          </div>
          <span className="badge-placeholder">{doc.status}</span>
        </div>
        <h2 className="font-display text-lg font-bold text-forest">
          {isHi ? doc.titleHi : doc.titleEn}
        </h2>
        <p className="mt-1 text-xs font-bold text-leaf">
          {doc.refNo} · {doc.year}
        </p>
        <p className="mt-2.5 text-xs leading-relaxed text-ink-muted">
          {isHi ? doc.summaryHi : doc.summaryEn}
        </p>
      </div>
      <div className="mt-5 flex gap-2 border-t border-forest/10 pt-4">
        <button
          type="button"
          onClick={() => onPreview(doc)}
          className="btn-outline-forest flex-1 px-3 py-2 text-xs"
        >
          <Eye className="h-3.5 w-3.5" /> {viewLabel}
        </button>
        <button
          type="button"
          disabled
          title="Needs backend PDF file"
          className="inline-flex flex-1 cursor-not-allowed items-center justify-center gap-1 rounded-xl border border-forest/15 bg-forest/5 px-3 py-2 text-xs font-semibold text-ink-muted"
        >
          <Download className="h-3.5 w-3.5" /> PDF ({needsBackendLabel})
        </button>
      </div>
    </div>
  );
});

export default function TransparencyPage() {
  const { i18n, t } = useTranslation();
  const isHi = i18n.language === 'hi';
  const [previewDoc, setPreviewDoc] = useState(null);

  usePageMeta('Transparency & Reports', 'Registration, 12A, 80G, PAN, Audit Report, and Annual Report placeholder cards.');

  const pagination = usePagination(transparencyData, 3);
  const handlePreview = useCallback((doc) => setPreviewDoc(doc), []);
  const handleClose = useCallback(() => setPreviewDoc(null), []);

  return (
    <div>
      <PageHeader3D
        eyebrow={t('nav.transparency')}
        title={isHi ? 'पारदर्शिता एवं प्रमाणपत्र' : 'Transparency & Documents'}
        subtitle={
          isHi
            ? 'पंजीकरण, 12A, 80G, PAN, ऑडिट और वार्षिक रिपोर्ट। सत्यापित PDF फ़ाइलें अपलोड होने तक प्लेसहोल्डर दिखाए गए हैं।'
            : 'Public access cards for Registration, 12A, 80G, PAN, Audit Report, and Annual Report with pagination.'
        }
        theme="shield"
      />

      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="mb-8 flex items-start gap-3 rounded-2xl border border-marigold/40 bg-marigold/15 p-4 text-sm text-forest">
          <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0" />
          <p>
            <strong>Placeholder Documents:</strong> Replace `[Registration No.]`, `[12A No.]`, `[80G No.]`, and `[PAN No.]` with verified records and upload signed PDFs once the backend is connected.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {pagination.paginatedItems.map((doc) => (
            <TransparencyCard
              key={doc.id}
              doc={doc}
              isHi={isHi}
              viewLabel={t('cta.viewPreview')}
              needsBackendLabel={t('demo.needsBackend')}
              onPreview={handlePreview}
            />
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
      </section>

      {previewDoc && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-forest-deep/80 p-4" onClick={handleClose}>
          <div className="glass-card relative w-full max-w-md bg-cream/95 p-7 text-center" onClick={(e) => e.stopPropagation()}>
            <button type="button" onClick={handleClose} className="absolute right-4 top-4 text-forest" aria-label="Close">
              <X className="h-5 w-5" />
            </button>
            <p className="text-xs font-bold uppercase tracking-widest text-saffron">PLACEHOLDER PREVIEW</p>
            <h3 className="mt-2 font-display text-2xl font-bold text-forest">{previewDoc.titleEn}</h3>
            <p className="mt-3 rounded-xl border border-dashed border-forest/30 bg-cream p-8 text-sm font-semibold text-ink-muted">
              Reference: {previewDoc.refNo}
              <br />
              Validity: {previewDoc.year}
              <br />
              <span className="mt-2 block text-xs font-normal">Upload verified PDF to enable real download.</span>
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
