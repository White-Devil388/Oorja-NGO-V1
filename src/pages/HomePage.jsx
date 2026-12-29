import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import Lenis from 'lenis';
import {
  ArrowRight,
  Heart,
  Sprout,
  Stethoscope,
  MessageSquareHeart,
  ShieldCheck,
  Leaf,
  Trees,
  FileText,
  Users,
  SkipForward,
} from 'lucide-react';
import { useExperience } from '../hooks/useCapabilities';
import { usePageMeta } from '../hooks/usePageMeta';
import { ErrorBoundary } from '../components/ErrorBoundary';
import { Fallback2DScene } from '../components/Fallback2DScene';
import { SeedLoader } from '../components/SeedLoader';
import { TreeProgressIndicator } from '../components/TreeProgressIndicator';
import { TiltCard } from '../components/TiltCard';
import { MagneticButton } from '../components/MagneticButton';
import { ProgressRing } from '../components/ProgressRing';
import campaignsData from '../data/campaigns.json';
import transparencyData from '../data/transparency.json';

const SeedStoryScene = lazy(() => import('../three/SeedStoryScene'));

const donateAmounts = [500, 1000, 2500, 5000];

export default function HomePage() {
  const { t, i18n } = useTranslation();
  const isHi = i18n.language === 'hi';
  const { use3D, isMobile, prefersReducedMotion, skipAnimation, setSkipAnimation, hasWebGL } = useExperience();

  usePageMeta(
    'Beej se Oorja',
    'Oorja Health Care Foundation brings hopeful, preventive healthcare, health camps, awareness, women & child health, herbal wellness, and plantation drives.'
  );

  const storyRef = useRef(null);
  const progressRef = useRef(0);
  const [uiProgress, setUiProgress] = useState(0);
  const [canvasVisible, setCanvasVisible] = useState(true);
  const [selectedDonate, setSelectedDonate] = useState(1000);

  useEffect(() => {
    let lenis = null;
    let rafId = 0;
    let lastUiUpdate = 0;

    if (!prefersReducedMotion && !skipAnimation && !isMobile) {
      lenis = new Lenis({
        lerp: 0.1,
        smoothWheel: true,
        wheelMultiplier: 0.95,
      });
      const raf = (time) => {
        lenis?.raf(time);
        rafId = requestAnimationFrame(raf);
      };
      rafId = requestAnimationFrame(raf);
    }

    const updateScroll = () => {
      if (!storyRef.current) return;
      const rect = storyRef.current.getBoundingClientRect();
      const total = Math.max(1, storyRef.current.offsetHeight - window.innerHeight);
      const passed = Math.max(0, Math.min(total, -rect.top));
      const p = passed / total;
      // Zero-lag ref update for 3D scene every frame
      progressRef.current = p;

      // Throttle React state update for the tiny sidebar indicator (~12fps) so HomePage doesn't re-render every pixel!
      const now = performance.now();
      if (now - lastUiUpdate > 80 || p === 0 || p === 1) {
        lastUiUpdate = now;
        setUiProgress(p);
      }
      const nextVis = rect.bottom > -200 && rect.top < window.innerHeight + 200;
      setCanvasVisible((prev) => (prev === nextVis ? prev : nextVis));
    };

    updateScroll();
    window.addEventListener('scroll', updateScroll, { passive: true });
    window.addEventListener('resize', updateScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', updateScroll);
      window.removeEventListener('resize', updateScroll);
      if (rafId) cancelAnimationFrame(rafId);
      lenis?.destroy();
    };
  }, [prefersReducedMotion, skipAnimation, isMobile]);

  const headline = t('hero.title');
  const words = headline.split(' ');

  return (
    <div ref={storyRef} className="relative">
      {/* Sticky full-viewport 3D stage ABOVE body background (z-0) and BELOW glass cards (z-10) */}
      <div className="pointer-events-none sticky top-0 z-0 -mb-[100vh] h-screen w-full overflow-hidden">
        {use3D && canvasVisible ? (
          <ErrorBoundary fallback={<Fallback2DScene stage={uiProgress} />}>
            <Suspense fallback={<SeedLoader progress={68} />}>
              <SeedStoryScene progressRef={progressRef} isMobile={isMobile} />
            </Suspense>
          </ErrorBoundary>
        ) : (
          <Fallback2DScene stage={uiProgress} />
        )}
        <div className="absolute inset-0 bg-gradient-to-b from-cream/15 via-transparent to-cream/35" />
      </div>

      {/* All scroll story content floats cleanly above the 3D scene */}
      <div className="relative z-10">

      <TreeProgressIndicator progress={uiProgress} />

      {hasWebGL && !prefersReducedMotion && (
        <div className="fixed bottom-5 left-4 z-30 md:hidden">
          <button
            type="button"
            onClick={() => setSkipAnimation(!skipAnimation)}
            className="glass-card inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-xs font-semibold text-forest shadow-md"
          >
            <SkipForward className="h-3.5 w-3.5" />
            <span>{skipAnimation ? 'Enable 3D' : t('cta.skipAnimation')}</span>
          </button>
        </div>
      )}

      {(prefersReducedMotion || !hasWebGL) && (
        <div className="mx-auto max-w-4xl px-4 pt-4 text-center">
          <span className="inline-flex rounded-full border border-forest/15 bg-cream/90 px-3 py-1 text-xs font-medium text-forest">
            {!hasWebGL ? t('common.noWebGLNote') : t('common.reducedMotionNote')}
          </span>
        </div>
      )}

      {/* 1. HERO (extra compact so the glowing seed & sunrise shine clearly) */}
      <section className="relative flex min-h-[82vh] items-center px-3.5 py-12 sm:min-h-[88vh] sm:px-6 sm:py-16 md:pl-20 lg:px-8 lg:pl-24">
        <div className="mx-auto w-full max-w-6xl">
          <div className="glass-card max-w-sm p-5 sm:max-w-[430px] sm:p-6">
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="mb-2.5 inline-flex items-center gap-1.5 rounded-full bg-marigold/20 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-forest sm:mb-3 sm:px-3 sm:text-[11px]"
            >
              <Sprout className="h-3.5 w-3.5 text-leaf" />
              {t('hero.eyebrow')}
            </motion.span>

            <h1 className="font-display text-2xl font-bold leading-[1.15] text-forest sm:text-3xl lg:text-4xl">
              {words.map((word, idx) => (
                <motion.span
                  key={`${word}-${idx}`}
                  className="mr-1.5 inline-block sm:mr-2"
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
                >
                  {word}
                </motion.span>
              ))}
            </h1>

            <p className="mt-3 max-w-md text-xs leading-relaxed text-ink-muted sm:text-sm">
              {t('hero.subtitle')}
            </p>

            <div className="mt-5 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center">
              <MagneticButton className="w-full sm:w-auto">
                <Link to="/donate" className="btn-donate w-full px-4 py-2 text-xs sm:w-auto sm:px-5 sm:py-2.5 sm:text-sm">
                  <Heart className="h-4 w-4 fill-current" />
                  {t('cta.donateNow')}
                </Link>
              </MagneticButton>
              <Link to="/volunteer" className="btn-outline-forest w-full px-4 py-2 text-xs sm:w-auto sm:px-5 sm:py-2.5 sm:text-sm">
                <Users className="h-3.5 w-3.5" />
                {t('cta.volunteer')}
              </Link>
            </div>

            <p className="mt-4 flex items-center gap-2 text-[11px] font-semibold text-forest/80">
              <span className="inline-block h-1.5 w-1.5 animate-pulse rounded-full bg-marigold" />
              {t('hero.scrollHint')}
            </p>
          </div>
        </div>
      </section>

      {/* 2. ABOUT (compact card) */}
      <section className="flex min-h-[70vh] items-center px-3.5 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="mx-auto flex w-full max-w-6xl justify-end">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55 }}
            className="glass-card max-w-md p-5 sm:max-w-[475px] sm:p-7"
          >
            <span className="mb-2 inline-block text-[11px] font-bold uppercase tracking-wider text-leaf">
              02 · {t('nav.about')}
            </span>
            <h2 className="font-display text-2xl font-bold text-forest sm:text-3xl">
              {t('home.aboutTitle')}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-muted">{t('home.aboutText')}</p>
            <Link to="/about" className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold text-forest hover:text-saffron sm:text-sm">
              {t('cta.learnMore')} <ArrowRight className="h-4 w-4" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* 3. VISION & MISSION */}
      <section className="flex min-h-[75vh] items-center px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto w-full max-w-6xl">
          <div className="grid gap-6 md:grid-cols-2">
            <TiltCard className="glass-card p-7 sm:p-9">
              <span className="mb-3 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-leaf/15 text-leaf">
                <Sprout className="h-6 w-6" />
              </span>
              <h2 className="font-display text-2xl font-bold text-forest sm:text-3xl">
                {t('home.visionTitle')}
              </h2>
              <p className="mt-3 leading-relaxed text-ink-muted">{t('home.visionText')}</p>
            </TiltCard>
            <TiltCard className="glass-card p-7 sm:p-9">
              <span className="mb-3 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-marigold/20 text-forest">
                <Heart className="h-6 w-6" />
              </span>
              <h2 className="font-display text-2xl font-bold text-forest sm:text-3xl">
                {t('home.missionTitle')}
              </h2>
              <p className="mt-3 leading-relaxed text-ink-muted">{t('home.missionText')}</p>
            </TiltCard>
          </div>
        </div>
      </section>

      {/* 4. HEALTH CAMPS */}
      <section className="flex min-h-[65vh] items-center px-3.5 py-14 sm:min-h-[70vh] sm:px-6 sm:py-20 md:pl-20 lg:px-8 lg:pl-24">
        <div className="mx-auto w-full max-w-6xl">
          <div className="glass-card max-w-md p-5 sm:max-w-[480px] sm:p-7">
            <span className="mb-3 inline-flex items-center gap-2 rounded-full bg-leaf/15 px-3 py-1 text-[11px] font-bold text-forest sm:text-xs">
              <Stethoscope className="h-3.5 w-3.5 text-leaf sm:h-4 sm:w-4" />
              04 · {isHi ? 'स्वास्थ्य शिविर' : 'Health Camps'}
            </span>
            <h2 className="font-display text-2xl font-bold text-forest sm:text-3xl">
              {t('home.campsTitle')}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-muted">{t('home.campsText')}</p>
            <div className="mt-5 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap">
              <Link to="/volunteer?tab=camp" className="btn-forest w-full px-5 py-2.5 text-xs sm:w-auto sm:text-sm">
                {t('cta.registerCamp')}
              </Link>
              <Link to="/work/health-camps" className="btn-outline-forest w-full px-5 py-2.5 text-xs sm:w-auto sm:text-sm">
                {t('cta.learnMore')}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 5. HEALTH AWARENESS */}
      <section className="flex min-h-[65vh] items-center px-3.5 py-14 sm:min-h-[70vh] sm:px-6 sm:py-20 md:pl-20 lg:px-8 lg:pl-24">
        <div className="mx-auto flex w-full max-w-6xl justify-end">
          <div className="glass-card max-w-md p-5 sm:max-w-[480px] sm:p-7">
            <span className="mb-3 inline-flex items-center gap-2 rounded-full bg-saffron/15 px-3 py-1 text-[11px] font-bold text-forest sm:text-xs">
              <MessageSquareHeart className="h-3.5 w-3.5 text-saffron sm:h-4 sm:w-4" />
              05 · {isHi ? 'स्वास्थ्य जागरूकता' : 'Health Awareness'}
            </span>
            <h2 className="font-display text-2xl font-bold text-forest sm:text-3xl">
              {t('home.awarenessTitle')}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-muted">{t('home.awarenessText')}</p>
            <div className="mt-4 flex flex-wrap gap-1.5 sm:gap-2">
              {(isHi
                ? ['स्वच्छता', 'पोषण', 'मौसमी देखभाल', 'मानसिक स्वास्थ्य']
                : ['Hygiene', 'Nutrition', 'Seasonal Care', 'Mental Wellbeing']
              ).map((topic) => (
                <span key={topic} className="rounded-full bg-forest/8 px-2.5 py-1 text-[11px] font-semibold text-forest sm:px-3 sm:text-xs">
                  {topic}
                </span>
              ))}
            </div>
            <Link to="/work/health-awareness" className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold text-forest hover:text-saffron sm:text-sm">
              {t('cta.learnMore')} <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 6. WOMEN & CHILD HEALTH */}
      <section className="flex min-h-[65vh] items-center px-3.5 py-14 sm:min-h-[70vh] sm:px-6 sm:py-20 md:pl-20 lg:px-8 lg:pl-24">
        <div className="mx-auto w-full max-w-6xl">
          <div className="glass-card max-w-md p-5 sm:max-w-[480px] sm:p-7">
            <span className="mb-3 inline-flex items-center gap-2 rounded-full bg-marigold/20 px-3 py-1 text-[11px] font-bold text-forest sm:text-xs">
              <Heart className="h-3.5 w-3.5 text-saffron sm:h-4 sm:w-4" />
              06 · {isHi ? 'महिला एवं बाल स्वास्थ्य' : 'Women & Child Health'}
            </span>
            <h2 className="font-display text-2xl font-bold text-forest sm:text-3xl">
              {t('home.womenTitle')}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-muted">{t('home.womenText')}</p>
            <Link to="/work/women-child-health" className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold text-forest hover:text-saffron sm:text-sm">
              {t('cta.learnMore')} <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 7. AYURVEDIC / HERBAL */}
      <section className="flex min-h-[65vh] items-center px-3.5 py-14 sm:min-h-[70vh] sm:px-6 sm:py-20 md:pl-20 lg:px-8 lg:pl-24">
        <div className="mx-auto flex w-full max-w-6xl justify-end">
          <div className="glass-card max-w-md p-5 sm:max-w-[480px] sm:p-7">
            <span className="mb-3 inline-flex items-center gap-2 rounded-full bg-leaf/15 px-3 py-1 text-[11px] font-bold text-forest sm:text-xs">
              <Leaf className="h-3.5 w-3.5 text-leaf sm:h-4 sm:w-4" />
              07 · {isHi ? 'आयुर्वेदिक / हर्बल' : 'Ayurvedic / Herbal'}
            </span>
            <h2 className="font-display text-2xl font-bold text-forest sm:text-3xl">
              {t('home.herbalTitle')}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-muted">{t('home.herbalText')}</p>
            <div className="mt-4 grid grid-cols-3 gap-1.5 text-center sm:gap-2.5">
              {(isHi ? ['तुलसी', 'नीम', 'एलोवेरा'] : ['Tulsi', 'Neem', 'Aloe Vera']).map((herb) => (
                <div key={herb} className="rounded-xl border border-leaf/25 bg-cream/90 px-1.5 py-2 text-[11px] font-bold text-forest sm:px-2 sm:py-2.5 sm:text-xs">
                  {herb}
                </div>
              ))}
            </div>
            <Link to="/work/ayurvedic-herbal" className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold text-forest hover:text-saffron sm:text-sm">
              {t('cta.learnMore')} <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 8. PLANTATION FOR HEALTH */}
      <section className="flex min-h-[65vh] items-center px-3.5 py-14 sm:min-h-[70vh] sm:px-6 sm:py-20 md:pl-20 lg:px-8 lg:pl-24">
        <div className="mx-auto w-full max-w-6xl">
          <div className="glass-card max-w-md p-5 sm:max-w-[480px] sm:p-7">
            <span className="mb-3 inline-flex items-center gap-2 rounded-full bg-forest/10 px-3 py-1 text-[11px] font-bold text-forest sm:text-xs">
              <Trees className="h-3.5 w-3.5 text-leaf sm:h-4 sm:w-4" />
              08 · {isHi ? 'वृक्षारोपण' : 'Plantation for Health'}
            </span>
            <h2 className="font-display text-2xl font-bold text-forest sm:text-3xl">
              {t('home.plantationTitle')}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-muted">{t('home.plantationText')}</p>
            <Link to="/work/plantation" className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold text-forest hover:text-saffron sm:text-sm">
              {t('cta.learnMore')} <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 9. CAMPAIGNS */}
      <section className="px-3.5 py-14 sm:px-6 sm:py-20 md:pl-20 lg:px-8 lg:pl-24">
        <div className="mx-auto max-w-6xl">
          <div className="glass-card mb-8 flex flex-col justify-between gap-4 p-6 sm:flex-row sm:items-end sm:p-8">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-leaf">09 · {t('nav.campaigns')}</span>
              <h2 className="mt-1 font-display text-3xl font-bold text-forest sm:text-4xl">
                {t('home.campaignsTitle')}
              </h2>
              <p className="mt-2 max-w-xl text-sm text-ink-muted">{t('home.campaignsSubtitle')}</p>
            </div>
            <Link to="/campaigns" className="btn-outline-forest shrink-0 text-sm">
              {t('cta.viewAll')}
            </Link>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {campaignsData.map((camp) => {
              const pct = (camp.raisedAmount / camp.goalAmount) * 100;
              return (
                <TiltCard key={camp.id} className="glass-card flex flex-col justify-between overflow-hidden">
                  <div>
                    <img
                      src={camp.image}
                      alt={isHi ? camp.titleHi : camp.titleEn}
                      loading="lazy"
                      className="h-36 w-full object-cover"
                    />
                    <div className="p-5 pb-0">
                    <div className="mb-3 flex items-center justify-between">
                      <span className="badge-placeholder">{camp.status}</span>
                      <ProgressRing percent={pct} size={48} stroke={5} />
                    </div>
                    <h3 className="font-display text-lg font-bold text-forest">
                      {isHi ? camp.titleHi : camp.titleEn}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-ink-muted">
                      {isHi ? camp.summaryHi : camp.summaryEn}
                    </p>
                    </div>
                  </div>
                  <div className="mt-4 border-t border-forest/10 p-5 pt-4">
                    <div className="mb-3 flex justify-between text-xs font-semibold text-forest">
                      <span>₹{camp.raisedAmount.toLocaleString('en-IN')}</span>
                      <span className="text-ink-muted">/ ₹{camp.goalAmount.toLocaleString('en-IN')}</span>
                    </div>
                    <Link
                      to={`/campaigns/${camp.id}`}
                      className="inline-flex w-full items-center justify-center rounded-xl bg-forest px-3 py-2 text-xs font-bold text-cream transition hover:bg-forest-soft"
                    >
                      {t('cta.learnMore')}
                    </Link>
                  </div>
                </TiltCard>
              );
            })}
          </div>
        </div>
      </section>

      {/* 10. TRANSPARENCY */}
      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="glass-card p-7 sm:p-10">
            <div className="grid items-center gap-8 lg:grid-cols-[1.1fr_0.9fr]">
              <div>
                <span className="mb-3 inline-flex items-center gap-2 rounded-full bg-marigold/20 px-3 py-1 text-xs font-bold text-forest">
                  <ShieldCheck className="h-4 w-4 text-forest" />
                  10 · {t('nav.transparency')}
                </span>
                <h2 className="font-display text-3xl font-bold text-forest sm:text-4xl">
                  {t('home.transparencyTitle')}
                </h2>
                <p className="mt-4 leading-relaxed text-ink-muted">{t('home.transparencyText')}</p>
                <Link to="/transparency" className="btn-forest mt-6">
                  {t('cta.viewAll')} {t('nav.transparency')}
                </Link>
              </div>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {transparencyData.slice(0, 4).map((doc, idx) => (
                  <Link
                    key={doc.id}
                    to="/transparency"
                    className="rounded-2xl border border-forest/15 bg-cream/90 p-4 shadow-sm transition hover:-translate-y-1 hover:border-marigold"
                    style={{ transform: `rotate(${idx % 2 === 0 ? -1 : 1}deg)` }}
                  >
                    <FileText className="mb-2 h-5 w-5 text-leaf" />
                    <p className="text-xs font-bold text-forest">{isHi ? doc.titleHi : doc.titleEn}</p>
                    <p className="mt-1 text-[11px] font-medium text-ink-muted">{doc.refNo}</p>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 11. DONATE */}
      <section className="px-4 pb-24 pt-12 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <div className="glass-card p-8 sm:p-12">
            <span className="mx-auto mb-3 inline-flex items-center gap-2 rounded-full bg-marigold/25 px-3.5 py-1 text-xs font-bold text-forest">
              <Heart className="h-4 w-4 text-saffron" />
              11 · {t('nav.donate')}
            </span>
            <h2 className="font-display text-3xl font-bold text-forest sm:text-4xl">
              {t('home.donateTitle')}
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-ink-muted sm:text-base">
              {t('home.donateText')}
            </p>

            <div className="mt-7 flex flex-wrap justify-center gap-2.5">
              {donateAmounts.map((amt) => (
                <button
                  key={amt}
                  type="button"
                  onClick={() => setSelectedDonate(amt)}
                  className={`rounded-2xl px-5 py-2.5 text-sm font-bold transition ${
                    selectedDonate === amt
                      ? 'bg-marigold text-forest shadow-glow'
                      : 'border border-forest/20 bg-cream text-forest hover:bg-forest/5'
                  }`}
                >
                  ₹{amt.toLocaleString('en-IN')}
                </button>
              ))}
            </div>

            <div className="mt-7">
              <MagneticButton>
                <Link
                  to={`/donate?amount=${selectedDonate}`}
                  className="btn-donate px-8 py-3.5 text-base"
                >
                  <Heart className="h-5 w-5 fill-current" />
                  {t('cta.donateNow')} · ₹{selectedDonate.toLocaleString('en-IN')}
                </Link>
              </MagneticButton>
            </div>
            <p className="mt-4 text-xs font-medium text-ink-muted">
              {t('demo.donateButton')}
            </p>
          </div>
        </div>
      </section>
      </div>
    </div>
  );
}
