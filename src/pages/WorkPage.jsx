import { Link, useParams, Navigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import { PageHeader3D } from '../components/PageHeader3D';
import { usePageMeta } from '../hooks/usePageMeta';
import workData from '../data/work.json';

const THEME_MAP = {
  'health-camps': 'camp',
  'health-awareness': 'heart',
  'women-child-health': 'canopy',
  'ayurvedic-herbal': 'herbal',
  plantation: 'tree',
};

const IMAGE_MAP = {
  'health-camps': '/images/health-camps.jpg',
  'health-awareness': '/images/health-awareness.jpg',
  'women-child-health': '/images/women-child.jpg',
  'ayurvedic-herbal': '/images/ayurvedic-herbal.jpg',
  plantation: '/images/plantation.jpg',
};

export default function WorkPage() {
  const { slug } = useParams();
  const { t, i18n } = useTranslation();
  const isHi = i18n.language === 'hi';

  const item = workData.find((w) => w.slug === slug);
  usePageMeta(item ? item.titleEn : 'Our Work', item ? item.shortEn : 'Explore our five pillars of community health.');

  if (!item) {
    return <Navigate to="/work/health-camps" replace />;
  }

  return (
    <div>
      <PageHeader3D
        eyebrow={isHi ? 'हमारे कार्य' : 'Our Work'}
        title={isHi ? item.titleHi : item.titleEn}
        subtitle={isHi ? item.shortHi : item.shortEn}
        theme={THEME_MAP[item.slug] || 'tree'}
        cta={{
          label: item.slug === 'health-camps' ? t('cta.registerCamp') : t('cta.donateNow'),
          to: item.slug === 'health-camps' ? '/volunteer?tab=camp' : '/donate',
          variant: item.slug === 'health-camps' ? 'forest' : 'donate',
        }}
      />

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[1.35fr_0.65fr]">
          <div className="space-y-6">
            <div className="glass-card overflow-hidden">
              <img
                src={IMAGE_MAP[item.slug] || '/images/plantation.jpg'}
                alt={isHi ? item.titleHi : item.titleEn}
                className="h-56 w-full object-cover sm:h-72"
              />
              <div className="p-7 sm:p-9">
              <h2 className="font-display text-2xl font-bold text-forest">
                {isHi ? 'कार्यक्रम का उद्देश्य' : 'Programme Overview'}
              </h2>
              <p className="mt-4 leading-relaxed text-ink-muted">
                {isHi ? item.descriptionHi : item.descriptionEn}
              </p>
              </div>
            </div>

            <div className="glass-card p-7 sm:p-9">
              <h3 className="font-display text-xl font-bold text-forest">
                {isHi ? 'प्रमुख गतिविधियाँ' : 'Key Focus Areas'}
              </h3>
              <ul className="mt-4 space-y-3">
                {(isHi ? item.highlightsHi : item.highlightsEn).map((h) => (
                  <li key={h} className="flex items-start gap-2.5 text-sm text-ink">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-leaf" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <aside className="space-y-5">
            <div className="glass-card p-6">
              <h3 className="mb-3 font-display text-lg font-bold text-forest">
                {isHi ? 'अन्य कार्य क्षेत्र' : 'Explore All Five Areas'}
              </h3>
              <div className="space-y-2">
                {workData.map((w) => (
                  <Link
                    key={w.id}
                    to={`/work/${w.slug}`}
                    className={`flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium transition ${
                      w.slug === item.slug
                        ? 'bg-forest text-cream'
                        : 'bg-forest/5 text-forest hover:bg-forest/10'
                    }`}
                  >
                    <span>{isHi ? w.titleHi : w.titleEn}</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
