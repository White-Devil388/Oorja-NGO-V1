import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { MapPin, Phone, Mail, MessageCircle, Info } from 'lucide-react';
import { PageHeader3D } from '../components/PageHeader3D';
import { usePageMeta } from '../hooks/usePageMeta';
import site from '../data/site.json';

export default function ContactPage() {
  const { i18n, t } = useTranslation();
  const isHi = i18n.language === 'hi';
  const [submitted, setSubmitted] = useState(false);

  usePageMeta('Contact Us', 'Reach out to Oorja Health Care Foundation via enquiry form, WhatsApp, or office address.');

  return (
    <div>
      <PageHeader3D
        eyebrow={t('nav.contact')}
        title={isHi ? 'हमसे संपर्क करें' : 'Contact Us'}
        subtitle={
          isHi
            ? 'स्वास्थ्य शिविर, साझेदारी या किसी भी प्रश्न के लिए बेझिझक लिखें।'
            : 'Reach out for health camp requests, volunteering, CSR inquiries, or general questions.'
        }
        theme="seed"
      />

      <section className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:px-6 lg:grid-cols-2 lg:px-8">
        <div className="space-y-6">
          <div className="glass-card p-6 sm:p-8">
            <h2 className="font-display text-2xl font-bold text-forest">
              {isHi ? 'संपर्क विवरण' : 'Foundation Details'}
            </h2>
            <ul className="mt-5 space-y-4 text-sm text-ink">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 text-leaf" />
                <span>{site.address}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-leaf" />
                <span>{site.phone}</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-leaf" />
                <span>{site.email}</span>
              </li>
            </ul>
            <a
              href={`https://wa.me/${site.whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 rounded-2xl bg-[#25D366] px-5 py-2.5 text-sm font-bold text-white shadow hover:brightness-95"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp ({site.whatsappDisplay})
            </a>
          </div>

          <div className="glass-card overflow-hidden">
            <iframe
              title="Foundation location map placeholder"
              src={site.mapEmbedUrl}
              className="h-64 w-full border-0"
              loading="lazy"
            />
            <p className="bg-cream px-4 py-2 text-[11px] text-ink-muted">{site.mapNote}</p>
          </div>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            setSubmitted(true);
          }}
          className="glass-card p-6 sm:p-8"
        >
          <h2 className="font-display text-2xl font-bold text-forest">
            {isHi ? 'संदेश भेजें (डेमो)' : 'Enquiry Form (Demo)'}
          </h2>
          <div className="mt-5 space-y-4">
            <input required placeholder="Full Name" className="w-full rounded-xl border border-forest/20 bg-cream px-4 py-2.5 text-sm" />
            <input required type="email" placeholder="Email Address" className="w-full rounded-xl border border-forest/20 bg-cream px-4 py-2.5 text-sm" />
            <input placeholder="Phone Number" className="w-full rounded-xl border border-forest/20 bg-cream px-4 py-2.5 text-sm" />
            <textarea required rows={4} placeholder="Your message..." className="w-full rounded-xl border border-forest/20 bg-cream px-4 py-2.5 text-sm" />
            <button type="submit" className="btn-forest w-full">Send Enquiry (Demo)</button>
          </div>
          {submitted && (
            <div className="mt-4 flex items-start gap-2 rounded-xl border border-marigold/50 bg-marigold/15 p-3.5 text-xs text-forest">
              <Info className="mt-0.5 h-4 w-4 shrink-0" />
              <p><strong>Demo notice:</strong> No message was actually sent or stored. Connect a backend/email service before launch.</p>
            </div>
          )}
        </form>
      </section>
    </div>
  );
}
