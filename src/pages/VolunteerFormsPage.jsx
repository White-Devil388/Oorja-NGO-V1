import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'framer-motion';
import { Info, Check } from 'lucide-react';
import { PageHeader3D } from '../components/PageHeader3D';
import { usePageMeta } from '../hooks/usePageMeta';

const TABS = [
  { id: 'volunteer', labelEn: 'Volunteer', labelHi: 'स्वयंसेवक' },
  { id: 'camp', labelEn: 'Health Camp Registration', labelHi: 'स्वास्थ्य शिविर पंजीकरण' },
  { id: 'csr', labelEn: 'CSR / Corporate', labelHi: 'CSR / कॉर्पोरेट साझेदारी' },
  { id: 'membership', labelEn: 'Membership', labelHi: 'सदस्यता' },
];

export default function VolunteerFormsPage() {
  const [params] = useSearchParams();
  const initialTab = TABS.some((x) => x.id === params.get('tab'))
    ? params.get('tab')
    : 'volunteer';

  const { i18n } = useTranslation();
  const isHi = i18n.language === 'hi';

  const [tab, setTab] = useState(initialTab);
  const [step, setStep] = useState(1);
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [detail, setDetail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  usePageMeta('Get Involved & Forms', 'Multi-step demo forms for Volunteer, Health Camp Registration, CSR Partnership, and Membership.');

  const switchTab = (next) => {
    setTab(next);
    setStep(1);
    setSubmitted(false);
  };

  return (
    <div>
      <PageHeader3D
        eyebrow="Participate"
        title={isHi ? 'ऊर्जा के साथ जुड़ें' : 'Get Involved'}
        subtitle={
          isHi
            ? 'स्वयंसेवक, स्वास्थ्य शिविर पंजीकरण, CSR साझेदारी या सदस्यता के लिए मल्टी-स्टेप डेमो फ़ॉर्म।'
            : 'Animated multi-step forms with clear demo notices. No data leaves your browser.'
        }
        theme="canopy"
      />

      <section className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="mb-6 flex flex-wrap gap-2">
          {TABS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => switchTab(item.id)}
              className={`rounded-full px-4 py-2 text-xs font-bold transition sm:text-sm ${
                tab === item.id ? 'bg-forest text-cream' : 'border border-forest/20 bg-cream text-forest hover:bg-forest/5'
              }`}
            >
              {isHi ? item.labelHi : item.labelEn}
            </button>
          ))}
        </div>

        <div className="glass-card p-6 sm:p-9">
          <div className="mb-7 flex items-center justify-between">
            {[1, 2, 3].map((s) => (
              <div key={s} className="flex flex-1 items-center gap-2 last:flex-none">
                <div
                  className={`flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold ${
                    step > s
                      ? 'bg-leaf text-white'
                      : step === s
                      ? 'bg-marigold text-forest'
                      : 'bg-forest/10 text-ink-muted'
                  }`}
                >
                  {step > s ? <Check className="h-4 w-4" /> : s}
                </div>
                {s < 3 && <div className="h-1 flex-1 rounded bg-forest/10" />}
              </div>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.form
              key={`${tab}-${step}`}
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -16 }}
              transition={{ duration: 0.25 }}
              onSubmit={(e) => {
                e.preventDefault();
                if (step < 3) setStep(step + 1);
                else setSubmitted(true);
              }}
              className="space-y-4"
            >
              {step === 1 && (
                <>
                  <h2 className="font-display text-xl font-bold text-forest">Step 1: Basic Details</h2>
                  <input
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={tab === 'csr' ? 'Organisation / Contact Name' : 'Full Name'}
                    className="w-full rounded-xl border border-forest/20 bg-cream px-4 py-2.5 text-sm"
                  />
                  <input
                    required
                    value={contact}
                    onChange={(e) => setContact(e.target.value)}
                    placeholder="Phone or Email"
                    className="w-full rounded-xl border border-forest/20 bg-cream px-4 py-2.5 text-sm"
                  />
                </>
              )}

              {step === 2 && (
                <>
                  <h2 className="font-display text-xl font-bold text-forest">Step 2: Participation Details</h2>
                  <textarea
                    required
                    rows={4}
                    value={detail}
                    onChange={(e) => setDetail(e.target.value)}
                    placeholder={
                      tab === 'volunteer'
                        ? 'Preferred area (Health Camps, Awareness, Plantation) and availability'
                        : tab === 'camp'
                        ? 'Village/locality and preferred camp date'
                        : tab === 'csr'
                        ? 'Proposed partnership scope or initiative'
                        : 'Reason for joining as a member'
                    }
                    className="w-full rounded-xl border border-forest/20 bg-cream px-4 py-2.5 text-sm"
                  />
                </>
              )}

              {step === 3 && (
                <>
                  <h2 className="font-display text-xl font-bold text-forest">Step 3: Review & Demo Submit</h2>
                  <div className="rounded-xl bg-forest/5 p-4 text-sm text-ink">
                    <p><strong>Form:</strong> {TABS.find((x) => x.id === tab)?.labelEn}</p>
                    <p><strong>Name:</strong> {name || '—'}</p>
                    <p><strong>Contact:</strong> {contact || '—'}</p>
                    <p><strong>Details:</strong> {detail || '—'}</p>
                  </div>
                </>
              )}

              <div className="flex justify-between pt-3">
                <button
                  type="button"
                  disabled={step === 1}
                  onClick={() => setStep((s) => Math.max(1, s - 1))}
                  className="btn-outline-forest px-5 py-2 text-sm disabled:opacity-40"
                >
                  Back
                </button>
                <button type="submit" className="btn-forest px-6 py-2 text-sm">
                  {step < 3 ? 'Next Step' : 'Submit (Demo Only)'}
                </button>
              </div>
            </motion.form>
          </AnimatePresence>

          {submitted && (
            <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-marigold/60 bg-marigold/15 p-4 text-xs text-forest sm:text-sm">
              <Info className="mt-0.5 h-4 w-4 shrink-0" />
              <p><strong>Demo submission preview only.</strong> No record was saved or transmitted. Connect a backend API later.</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
