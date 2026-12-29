import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { MapPin, Phone, Mail } from 'lucide-react';
import site from '../data/site.json';
import workData from '../data/work.json';

export function Footer() {
  const { t, i18n } = useTranslation();

  return (
    <footer className="relative overflow-hidden bg-forest-deep text-cream">
      {/* Subtle night-sky fireflies */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden opacity-70" aria-hidden="true">
        <span className="absolute left-[12%] top-[24%] h-1.5 w-1.5 animate-pulse rounded-full bg-marigold blur-[1px]" />
        <span className="absolute left-[38%] top-[16%] h-1 w-1 animate-pulse rounded-full bg-marigold-soft" />
        <span className="absolute left-[68%] top-[32%] h-2 w-2 animate-pulse rounded-full bg-marigold/80 blur-[1px]" />
        <span className="absolute left-[84%] top-[20%] h-1.5 w-1.5 animate-pulse rounded-full bg-marigold-soft" />
        <span className="absolute left-[52%] top-[74%] h-1 w-1 animate-pulse rounded-full bg-marigold" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <div className="mb-4 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-forest-soft">
                <svg viewBox="0 0 64 64" className="h-7 w-7" aria-hidden="true">
                  <path d="M32 50V24" stroke="#74BC80" strokeWidth="4" strokeLinecap="round" />
                  <path d="M32 34C22 34 16 27 16 18C25 18 32 24 32 34Z" fill="#4C9A5B" />
                  <path d="M32 28C42 28 48 21 48 12C39 12 32 18 32 28Z" fill="#74BC80" />
                  <circle cx="32" cy="49" r="5.5" fill="#F59E0B" />
                </svg>
              </div>
              <div>
                <h2 className="font-display text-lg font-bold text-cream">{t('brandShort')}</h2>
                <p className="text-xs text-cream/70">{t('concept')}</p>
              </div>
            </div>
            <p className="mb-4 text-sm text-cream/80">{t('tagline')}</p>
            <div className="space-y-1 text-xs text-cream/65">
              <p>Reg: {site.registrationNo}</p>
              <p>80G: {site.reg80G}</p>
              <p>12A: {site.reg12A}</p>
            </div>
          </div>

          {/* Explore */}
          <div>
            <h3 className="mb-4 font-display text-base font-semibold text-marigold-soft">{t('footer.quickLinks')}</h3>
            <ul className="space-y-2 text-sm text-cream/80">
              <li><Link to="/about" className="hover:text-marigold">{t('nav.about')}</Link></li>
              <li><Link to="/team" className="hover:text-marigold">{t('nav.team')}</Link></li>
              <li><Link to="/campaigns" className="hover:text-marigold">{t('nav.campaigns')}</Link></li>
              <li><Link to="/gallery" className="hover:text-marigold">{t('nav.gallery')}</Link></li>
              <li><Link to="/news" className="hover:text-marigold">{t('nav.news')}</Link></li>
              <li><Link to="/blog" className="hover:text-marigold">{t('nav.blog')}</Link></li>
              <li><Link to="/transparency" className="hover:text-marigold">{t('nav.transparency')}</Link></li>
            </ul>
          </div>

          {/* Programs */}
          <div>
            <h3 className="mb-4 font-display text-base font-semibold text-marigold-soft">{t('footer.programs')}</h3>
            <ul className="space-y-2 text-sm text-cream/80">
              {workData.map((w) => (
                <li key={w.id}>
                  <Link to={`/work/${w.slug}`} className="hover:text-marigold">
                    {i18n.language === 'hi' ? w.titleHi : w.titleEn}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-4 font-display text-base font-semibold text-marigold-soft">{t('footer.connect')}</h3>
            <ul className="space-y-2.5 text-sm text-cream/80">
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-marigold" />
                <span>{site.address}</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 shrink-0 text-marigold" />
                <span>{site.phone}</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 shrink-0 text-marigold" />
                <span>{site.email}</span>
              </li>
            </ul>
            <div className="mt-5 flex flex-wrap gap-2">
              <Link to="/donor-portal" className="rounded-lg border border-cream/25 px-3 py-1.5 text-xs font-medium text-cream/90 hover:bg-cream/10">
                {t('nav.donorPortal')}
              </Link>
              <Link to="/admin" className="rounded-lg border border-cream/25 px-3 py-1.5 text-xs font-medium text-cream/90 hover:bg-cream/10">
                {t('nav.admin')}
              </Link>
              <Link to="/volunteer" className="rounded-lg bg-marigold px-3 py-1.5 text-xs font-bold text-forest hover:bg-amber-400">
                {t('nav.volunteer')}
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-cream/15 pt-6 text-center text-xs text-cream/65">
          <p className="mb-1">{t('footer.disclaimer')}</p>
          <p>© {new Date().getFullYear()} {t('footer.rights')}</p>
        </div>
      </div>
    </footer>
  );
}
