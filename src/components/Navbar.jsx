import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Menu, X, ChevronDown, Heart } from 'lucide-react';
import { GoogleTranslateWidget } from './GoogleTranslateWidget';
import workData from '../data/work.json';

export function Navbar() {
  const { t, i18n } = useTranslation();
  const [open, setOpen] = useState(false);
  const [workOpen, setWorkOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setOpen(false);
    setWorkOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navLinkClass = ({ isActive }) =>
    `text-sm font-medium transition-colors duration-200 hover:text-saffron ${
      isActive ? 'text-forest font-semibold underline decoration-marigold decoration-2 underline-offset-8' : 'text-ink'
    }`;

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-forest/10 bg-cream/92 shadow-sm backdrop-blur-md'
          : 'bg-cream/75 backdrop-blur-md'
      }`}
    >
      <div className="bg-forest px-4 py-1.5 text-center text-[11px] font-medium text-cream/95 sm:text-xs">
        <span>{t('demo.banner')}</span>
      </div>

      <nav className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-3 py-2.5 sm:px-6 sm:py-3 lg:px-8" aria-label="Main navigation">
        <Link to="/" className="flex shrink-0 items-center gap-2 group sm:gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-forest shadow-sm transition-transform duration-300 group-hover:scale-105 sm:h-10 sm:w-10">
            <svg viewBox="0 0 64 64" className="h-7 w-7" aria-hidden="true">
              <path d="M32 50V24" stroke="#74BC80" strokeWidth="4" strokeLinecap="round" />
              <path d="M32 34C22 34 16 27 16 18C25 18 32 24 32 34Z" fill="#4C9A5B" />
              <path d="M32 28C42 28 48 21 48 12C39 12 32 18 32 28Z" fill="#74BC80" />
              <circle cx="32" cy="49" r="5.5" fill="#F59E0B" />
            </svg>
          </div>
          <div className="leading-tight">
            <span className="block font-display text-lg font-bold text-forest">{t('brandShort')}</span>
            <span className="hidden text-[11px] font-medium text-ink-muted sm:block">Health Care Foundation</span>
          </div>
        </Link>

        <div className="hidden items-center gap-5 lg:flex">
          <NavLink to="/" end className={navLinkClass}>
            {t('nav.home')}
          </NavLink>
          <NavLink to="/about" className={navLinkClass}>
            {t('nav.about')}
          </NavLink>
          <NavLink to="/team" className={navLinkClass}>
            {t('nav.team')}
          </NavLink>

          <div
            className="relative"
            onMouseEnter={() => setWorkOpen(true)}
            onMouseLeave={() => setWorkOpen(false)}
          >
            <button
              type="button"
              onClick={() => setWorkOpen((v) => !v)}
              className="flex items-center gap-1 text-sm font-medium text-ink transition-colors hover:text-saffron"
              aria-expanded={workOpen}
            >
              {t('nav.work')}
              <ChevronDown className={`h-4 w-4 transition-transform ${workOpen ? 'rotate-180' : ''}`} />
            </button>
            {workOpen && (
              <div className="absolute left-0 top-full pt-2">
                <div className="glass-card w-64 p-2 shadow-glass">
                  {workData.map((w) => (
                    <Link
                      key={w.id}
                      to={`/work/${w.slug}`}
                      className="block rounded-xl px-3 py-2 text-sm font-medium text-ink transition-colors hover:bg-forest/5 hover:text-forest"
                    >
                      {i18n.language === 'hi' ? w.titleHi : w.titleEn}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          <NavLink to="/campaigns" className={navLinkClass}>
            {t('nav.campaigns')}
          </NavLink>
          <NavLink to="/gallery" className={navLinkClass}>
            {t('nav.gallery')}
          </NavLink>
          <NavLink to="/transparency" className={navLinkClass}>
            {t('nav.transparency')}
          </NavLink>
          <NavLink to="/contact" className={navLinkClass}>
            {t('nav.contact')}
          </NavLink>
        </div>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2.5">
          <GoogleTranslateWidget />

          <Link
            to="/donate"
            className="inline-flex items-center gap-1 rounded-2xl bg-saffron px-3 py-1.5 text-xs font-bold text-white shadow-soft transition-all hover:bg-saffron-dark hover:-translate-y-0.5 sm:gap-1.5 sm:px-5 sm:py-2 sm:text-sm"
          >
            <Heart className="h-3.5 w-3.5 fill-current sm:h-4 sm:w-4" />
            <span>{t('nav.donate')}</span>
          </Link>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="rounded-xl p-1.5 text-forest hover:bg-forest/10 sm:p-2 lg:hidden"
            aria-label="Toggle menu"
          >
            {open ? <X className="h-5 w-5 sm:h-6 sm:w-6" /> : <Menu className="h-5 w-5 sm:h-6 sm:w-6" />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="max-h-[calc(100vh-110px)] overflow-y-auto border-t border-forest/10 bg-cream px-4 pb-6 pt-3 shadow-lg lg:hidden">
          <div className="flex flex-col gap-2">
            <Link to="/" className="rounded-xl px-3 py-2 text-sm font-medium hover:bg-forest/5">{t('nav.home')}</Link>
            <Link to="/about" className="rounded-xl px-3 py-2 text-sm font-medium hover:bg-forest/5">{t('nav.about')}</Link>
            <Link to="/team" className="rounded-xl px-3 py-2 text-sm font-medium hover:bg-forest/5">{t('nav.team')}</Link>
            <div className="px-3 py-1">
              <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-ink-muted">{t('nav.work')}</p>
              <div className="flex flex-col gap-1 border-l-2 border-leaf/40 pl-3">
                {workData.map((w) => (
                  <Link key={w.id} to={`/work/${w.slug}`} className="py-1 text-sm text-ink hover:text-forest">
                    {i18n.language === 'hi' ? w.titleHi : w.titleEn}
                  </Link>
                ))}
              </div>
            </div>
            <Link to="/campaigns" className="rounded-xl px-3 py-2 text-sm font-medium hover:bg-forest/5">{t('nav.campaigns')}</Link>
            <Link to="/gallery" className="rounded-xl px-3 py-2 text-sm font-medium hover:bg-forest/5">{t('nav.gallery')}</Link>
            <Link to="/news" className="rounded-xl px-3 py-2 text-sm font-medium hover:bg-forest/5">{t('nav.news')}</Link>
            <Link to="/blog" className="rounded-xl px-3 py-2 text-sm font-medium hover:bg-forest/5">{t('nav.blog')}</Link>
            <Link to="/transparency" className="rounded-xl px-3 py-2 text-sm font-medium hover:bg-forest/5">{t('nav.transparency')}</Link>
            <Link to="/volunteer" className="rounded-xl px-3 py-2 text-sm font-medium hover:bg-forest/5">{t('nav.volunteer')}</Link>
            <Link to="/contact" className="rounded-xl px-3 py-2 text-sm font-medium hover:bg-forest/5">{t('nav.contact')}</Link>
            <div className="mt-2 flex gap-2 border-t border-forest/10 pt-3">
              <Link to="/donor-portal" className="flex-1 rounded-xl border border-forest/20 py-2 text-center text-xs font-semibold text-forest">{t('nav.donorPortal')}</Link>
              <Link to="/admin" className="flex-1 rounded-xl border border-forest/20 py-2 text-center text-xs font-semibold text-forest">{t('nav.admin')}</Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
