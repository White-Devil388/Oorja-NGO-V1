import { Link, useParams, Navigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ArrowLeft, MapPin } from 'lucide-react';
import { PageHeader3D } from '../components/PageHeader3D';
import { ProgressRing } from '../components/ProgressRing';
import { DonationBox } from '../components/DonationBox';
import { usePageMeta } from '../hooks/usePageMeta';
import campaignsData from '../data/campaigns.json';

export default function CampaignDetailPage() {
  const { id } = useParams();
  const { i18n, t } = useTranslation();
  const isHi = i18n.language === 'hi';

  const camp = campaignsData.find((c) => c.id === id);
  usePageMeta(camp ? camp.titleEn : 'Campaign Detail', camp ? camp.summaryEn : 'Campaign detail view.');

  if (!camp) {
    return <Navigate to="/campaigns" replace />;
  }

  const pct = (camp.raisedAmount / camp.goalAmount) * 100;

  return (
    <div>
      <PageHeader3D
        eyebrow={camp.status}
        title={isHi ? camp.titleHi : camp.titleEn}
        subtitle={isHi ? camp.summaryHi : camp.summaryEn}
        theme="camp"
      />

      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <Link to="/campaigns" className="mb-6 inline-flex items-center gap-1.5 text-sm font-semibold text-forest hover:text-saffron">
          <ArrowLeft className="h-4 w-4" /> {t('cta.backToList')}
        </Link>

        <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="space-y-6">
            <div className="glass-card overflow-hidden">
              <img
                src={camp.image}
                alt={isHi ? camp.titleHi : camp.titleEn}
                className="h-60 w-full object-cover sm:h-72"
              />
              <div className="p-6 sm:p-8">
              <div className="mb-5 flex items-center gap-5">
                <ProgressRing percent={pct} size={76} stroke={7} />
                <div>
                  <p className="text-2xl font-bold text-forest">₹{camp.raisedAmount.toLocaleString('en-IN')}</p>
                  <p className="text-xs text-ink-muted">
                    Placeholder goal: ₹{camp.goalAmount.toLocaleString('en-IN')}
                  </p>
                  <p className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-leaf">
                    <MapPin className="h-3.5 w-3.5" /> {camp.location}
                  </p>
                </div>
              </div>
              <p className="leading-relaxed text-ink-muted">{isHi ? camp.detailsHi : camp.detailsEn}</p>
              </div>
            </div>
          </div>

          <DonationBox defaultCampaignId={camp.id} compact />
        </div>
      </section>
    </div>
  );
}
