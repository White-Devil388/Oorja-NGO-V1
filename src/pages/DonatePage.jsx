import { useSearchParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ShieldCheck } from 'lucide-react';
import { PageHeader3D } from '../components/PageHeader3D';
import { DonationBox } from '../components/DonationBox';
import { usePageMeta } from '../hooks/usePageMeta';
import site from '../data/site.json';

export default function DonatePage() {
  const { i18n } = useTranslation();
  const isHi = i18n.language === 'hi';
  const [params] = useSearchParams();
  const amountParam = Number(params.get('amount') || 1000);
  const campaignParam = params.get('campaign') || '';

  usePageMeta('Donate (Demo)', 'Front-end donation flow preview for Oorja Health Care Foundation. No real payment is taken.');

  return (
    <div>
      <PageHeader3D
        eyebrow="Beej se Oorja · Demo Flow"
        title={isHi ? 'दान प्रवाह (केवल डेमो)' : 'Donate (Demo Preview)'}
        subtitle={
          isHi
            ? 'यह पृष्ठ केवल फ्रंट-एंड दान इंटरफ़ेस दर्शाता है। इस डेमो पर कोई वास्तविक भुगतान नहीं लिया जाता।'
            : 'Preview our calm, transparent donation experience. No payment gateway or backend is connected on this demo.'
        }
        theme="tree"
      />

      <section className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:px-6 lg:grid-cols-[1.35fr_0.65fr] lg:px-8">
        <DonationBox defaultAmount={amountParam} defaultCampaignId={campaignParam} />

        <aside className="space-y-5">
          <div className="glass-card p-6">
            <div className="mb-3 flex items-center gap-2 text-forest">
              <ShieldCheck className="h-5 w-5 text-leaf" />
              <h3 className="font-display text-lg font-bold">Transparency Placeholders</h3>
            </div>
            <ul className="space-y-2 text-sm text-ink-muted">
              <li><strong className="text-forest">Registration:</strong> {site.registrationNo}</li>
              <li><strong className="text-forest">12A:</strong> {site.reg12A}</li>
              <li><strong className="text-forest">80G:</strong> {site.reg80G}</li>
              <li><strong className="text-forest">PAN:</strong> {site.pan}</li>
            </ul>
            <p className="mt-4 text-xs text-ink-muted">
              International payments (PayPal / Stripe) remain hidden until FCRA registration is confirmed ({site.fcraStatus}).
            </p>
          </div>
          <div className="rounded-2xl border border-marigold/40 bg-marigold/15 p-5 text-xs leading-relaxed text-forest">
            <strong>Notice:</strong> Payment gateway integration, automated 80G PDF receipts, and email/WhatsApp delivery require a backend later.
          </div>
        </aside>
      </section>
    </div>
  );
}
