import { useEffect, useRef } from 'react';
import { Globe } from 'lucide-react';

const SCRIPT_ID = 'google-translate-script';

export function GoogleTranslateWidget() {
  const initializedRef = useRef(false);

  useEffect(() => {
    if (initializedRef.current) return;
    initializedRef.current = true;

    const initWidget = () => {
      const container = document.getElementById('google_translate_element');
      if (!container || container.childElementCount > 0) return;
      if (window.google && window.google.translate) {
        new window.google.translate.TranslateElement(
          {
            pageLanguage: 'en',
            includedLanguages: 'en,hi,mr,gu,bn,ta,te,kn,ml,pa,ur',
            autoDisplay: false,
          },
          'google_translate_element'
        );
      }
    };

    window.googleTranslateElementInit = initWidget;

    if (document.getElementById(SCRIPT_ID)) {
      initWidget();
      return;
    }

    const script = document.createElement('script');
    script.id = SCRIPT_ID;
    script.src = 'https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit';
    script.async = true;
    document.body.appendChild(script);
  }, []);

  return (
    <div
      className="google-translate-wrap inline-flex items-center gap-1 rounded-lg border border-forest/20 bg-cream px-1.5 py-0.5 text-forest shadow-sm"
      title="Translate page with Google Translate"
    >
      <Globe className="h-3 w-3 shrink-0 text-leaf" aria-hidden="true" />
      <div id="google_translate_element" className="w-[74px] overflow-hidden sm:w-[88px]" />
    </div>
  );
}
