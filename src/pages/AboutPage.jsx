import { useTranslation } from 'react-i18next';
import { Sprout, Heart, ShieldCheck, Compass } from 'lucide-react';
import { PageHeader3D } from '../components/PageHeader3D';
import { TiltCard } from '../components/TiltCard';
import { usePageMeta } from '../hooks/usePageMeta';
import site from '../data/site.json';

export default function AboutPage() {
  const { t, i18n } = useTranslation();
  const isHi = i18n.language === 'hi';

  usePageMeta('About Us', 'Learn about Oorja Health Care Foundation, our vision, mission, and hopeful community approach.');

  return (
    <div>
      <PageHeader3D
        eyebrow={isHi ? 'हमारे बारे में' : 'About Oorja'}
        title={isHi ? 'बीज से ऊर्जा: हमारी कहानी' : 'Beej se Oorja: Our Story'}
        subtitle={
          isHi
            ? 'सुलभ, सम्मानजनक और आशाजनक सामुदायिक स्वास्थ्य की एक निरंतर पहल।'
            : 'A calm, hopeful approach to preventive community healthcare, awareness, and environmental wellbeing.'
        }
        theme="seed"
        cta={{ label: t('nav.volunteer'), to: '/volunteer', variant: 'forest' }}
      />

      <section className="mx-auto max-w-6xl space-y-12 px-4 py-14 sm:px-6 lg:px-8">
        <div className="glass-card p-7 sm:p-10">
          <h2 className="font-display text-2xl font-bold text-forest sm:text-3xl">
            {isHi ? 'हम कौन हैं' : 'Who We Are'}
          </h2>
          <p className="mt-4 max-w-3xl leading-relaxed text-ink-muted">
            {isHi
              ? 'ऊर्जा हेल्थ केयर फाउंडेशन की कल्पना इस विचार पर आधारित है कि स्वास्थ्य सेवा करुणा या भय पर नहीं, बल्कि सम्मान, जागरूकता और विश्वास पर टिकी होनी चाहिए। हम ग्रामीण और स्थानीय समुदायों में स्वास्थ्य शिविर, संवाद सत्र, महिला व बाल कल्याण, हर्बल शिक्षा और वृक्षारोपण को जोड़ने पर कार्य करते हैं।'
              : 'Oorja Health Care Foundation is built on the belief that community healthcare should feel dignified, hopeful, and calm—never driven by pity or fear. Our concept, “Beej se Oorja” (from a seed, energy), reflects how small seeds of preventive care grow into resilient, thriving communities.'}
          </p>
          <div className="mt-6 flex flex-wrap gap-3 text-xs font-semibold text-forest">
            <span className="badge-placeholder">Reg: {site.registrationNo}</span>
            <span className="badge-placeholder">Darpan: {site.darpanId}</span>
            <span className="badge-placeholder">80G: {site.reg80G}</span>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <TiltCard className="glass-card p-7 sm:p-9">
            <Sprout className="mb-3 h-7 w-7 text-leaf" />
            <h3 className="font-display text-2xl font-bold text-forest">{t('home.visionTitle')}</h3>
            <p className="mt-3 leading-relaxed text-ink-muted">{t('home.visionText')}</p>
          </TiltCard>
          <TiltCard className="glass-card p-7 sm:p-9">
            <Compass className="mb-3 h-7 w-7 text-saffron" />
            <h3 className="font-display text-2xl font-bold text-forest">{t('home.missionTitle')}</h3>
            <p className="mt-3 leading-relaxed text-ink-muted">{t('home.missionText')}</p>
          </TiltCard>
        </div>

        <div className="grid gap-5 sm:grid-cols-3">
          {[
            { icon: Heart, image: '/images/women-child.jpg', title: isHi ? 'सम्मानजनक देखभाल' : 'Dignified Care', desc: isHi ? 'हर व्यक्ति के प्रति संवेदनशीलता और सम्मान।' : 'Warm, hopeful programmes without pity-based imagery.' },
            { icon: Sprout, image: '/images/health-awareness.jpg', title: isHi ? 'निवारक दृष्टिकोण' : 'Preventive Focus', desc: isHi ? 'जागरूकता और प्रारंभिक जांच पर बल।' : 'Emphasis on awareness, hygiene, nutrition, and early screening.' },
            { icon: ShieldCheck, image: '/images/plantation.jpg', title: isHi ? 'पूर्ण पारदर्शिता' : 'Open Governance', desc: isHi ? 'सभी प्रमाणपत्र और रिपोर्ट सार्वजनिक रूप से उपलब्ध।' : 'Clear placeholders until verified certificates and reports are uploaded.' },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="glass-card overflow-hidden">
                <img src={item.image} alt={item.title} loading="lazy" className="h-40 w-full object-cover" />
                <div className="p-6">
                  <Icon className="mb-3 h-6 w-6 text-leaf" />
                  <h4 className="font-display text-lg font-bold text-forest">{item.title}</h4>
                  <p className="mt-2 text-sm text-ink-muted">{item.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
