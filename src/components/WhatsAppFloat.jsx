import { MessageCircle } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import site from '../data/site.json';

export function WhatsAppFloat() {
  const { t } = useTranslation();
  const href = `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(
    'Hello Oorja Health Care Foundation, I would like to learn more.'
  )}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t('common.whatsappLabel')}
      className="fixed bottom-4 right-4 z-40 inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-transform duration-300 hover:scale-110 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-marigold sm:bottom-5 sm:right-5 sm:h-14 sm:w-14"
      title={`${t('common.whatsappLabel')} (${site.whatsappDisplay})`}
    >
      <MessageCircle className="h-6 w-6 sm:h-7 sm:w-7" />
    </a>
  );
}
