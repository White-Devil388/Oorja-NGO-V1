import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  en: {
    translation: {
      brand: 'Oorja Health Care Foundation',
      brandShort: 'Oorja',
      tagline: 'Sehat ki Oorja, har ghar tak',
      concept: 'Beej se Oorja',
      nav: {
        home: 'Home',
        about: 'About',
        team: 'Team',
        work: 'Our Work',
        campaigns: 'Campaigns',
        gallery: 'Gallery',
        news: 'News & Events',
        blog: 'Blog',
        transparency: 'Transparency',
        contact: 'Contact',
        volunteer: 'Volunteer',
        donate: 'Donate',
        donorPortal: 'Donor Portal',
        admin: 'Admin Mock',
      },
      cta: {
        donateNow: 'Donate Now',
        volunteer: 'Volunteer',
        skipAnimation: 'Skip animation',
        learnMore: 'Explore programme',
        registerCamp: 'Register for a Camp',
        viewAll: 'View all',
        backToList: 'Back to list',
        downloadPlaceholder: 'Download (placeholder)',
        viewPreview: 'View preview',
      },
      demo: {
        banner: 'Front-end demo preview: no backend, database, or real payments connected.',
        donateButton: 'Demo only. No payment has been taken.',
        sampleWatermark: 'SAMPLE',
        needsBackend: 'needs backend',
      },
      hero: {
        eyebrow: 'Beej se Oorja · From a seed, energy',
        title: 'Sehat ki Oorja, har ghar tak',
        subtitle:
          'One continuous story of hopeful community healthcare — from a glowing seed of awareness to a thriving tree of wellness.',
        scrollHint: 'Scroll to grow the seed',
      },
      home: {
        aboutTitle: 'Rooted in care, growing with community',
        aboutText:
          'Oorja Health Care Foundation nurtures accessible, respectful, and preventive health initiatives. Like roots spreading quietly beneath the soil, lasting wellbeing begins with trust and everyday care.',
        visionTitle: 'Vision',
        visionText:
          'A hopeful, resilient community where every household has access to dignified preventive care, accurate health awareness, and a clean green environment.',
        missionTitle: 'Mission',
        missionText:
          'To bring health camps, awareness dialogues, women & child wellbeing, herbal education, and native plantation drives together under one calm, transparent roof.',
        campsTitle: 'Village & Community Health Camps',
        campsText:
          'Accessible checkup desks, welcoming volunteers, and clear referral support designed around dignity rather than urgency or pity.',
        awarenessTitle: 'Health Awareness',
        awarenessText:
          'Simple, science-informed conversations on hygiene, nutrition, seasonal care, and emotional wellbeing.',
        womenTitle: 'Women & Child Health',
        womenText:
          'Protective canopies of care focusing on maternal wellbeing, adolescent dignity, and early childhood nutrition.',
        herbalTitle: 'Ayurvedic / Herbal Wellness',
        herbalText:
          'Balanced education around Tulsi, Neem, and Aloe vera alongside responsible modern preventive healthcare.',
        plantationTitle: 'Plantation for Health',
        plantationText:
          'Cleaner air, shaded gathering spots, and native medicinal saplings cared for together by the community.',
        campaignsTitle: 'Sample Campaigns',
        campaignsSubtitle:
          'Preview cards showing how active drives appear once connected to a live backend. All figures are placeholders.',
        transparencyTitle: 'Open & Transparent',
        transparencyText:
          'Every certificate, registration, and annual report will live openly here. Placeholder documents are clearly marked until verified files are uploaded.',
        donateTitle: 'Help the seed keep growing',
        donateText:
          'Choose a sample amount below to preview the donation flow. No real payment is taken on this demo site.',
      },
      footer: {
        quickLinks: 'Explore',
        programs: 'Our Work',
        connect: 'Connect',
        disclaimer:
          'Front-end demo only. Placeholder details like [Registration No.] and [Phone] must be replaced before launch.',
        rights: 'Oorja Health Care Foundation. All placeholder content pending verification.',
      },
      common: {
        language: 'हिंदी',
        loadingSeed: 'Growing the seed...',
        reducedMotionNote: 'Reduced motion active: showing calm static scenes.',
        noWebGLNote: '2D illustrated scene active (WebGL unavailable).',
        whatsappLabel: 'Chat on WhatsApp',
      },
    },
  },
  hi: {
    translation: {
      brand: 'ऊर्जा हेल्थ केयर फाउंडेशन',
      brandShort: 'ऊर्जा',
      tagline: 'सेहत की ऊर्जा, हर घर तक',
      concept: 'बीज से ऊर्जा',
      nav: {
        home: 'मुख्य पृष्ठ',
        about: 'हमारे बारे में',
        team: 'टीम',
        work: 'हमारे कार्य',
        campaigns: 'अभियान',
        gallery: 'गैलरी',
        news: 'समाचार व कार्यक्रम',
        blog: 'ब्लॉग',
        transparency: 'पारदर्शिता',
        contact: 'संपर्क',
        volunteer: 'स्वयंसेवक बनें',
        donate: 'दान करें',
        donorPortal: 'दाता पोर्टल',
        admin: 'एडमिन डेमो',
      },
      cta: {
        donateNow: 'अभी दान करें',
        volunteer: 'स्वयंसेवक बनें',
        skipAnimation: 'एनीमेशन छोड़ें',
        learnMore: 'कार्यक्रम देखें',
        registerCamp: 'शिविर में पंजीकरण',
        viewAll: 'सभी देखें',
        backToList: 'सूची पर लौटें',
        downloadPlaceholder: 'डाउनलोड (प्लेसहोल्डर)',
        viewPreview: 'प्रीव्यू देखें',
      },
      demo: {
        banner: 'फ्रंट-एंड डेमो प्रीव्यू: कोई बैकएंड, डेटाबेस या वास्तविक भुगतान नहीं जुड़ा है।',
        donateButton: 'Demo only. No payment has been taken.',
        sampleWatermark: 'SAMPLE',
        needsBackend: 'बैकएंड आवश्यक',
      },
      hero: {
        eyebrow: 'बीज से ऊर्जा · एक निरंतर यात्रा',
        title: 'सेहत की ऊर्जा, हर घर तक',
        subtitle:
          'आशाजनक सामुदायिक स्वास्थ्य की एक निरंतर कहानी — जागरूकता के एक प्रकाश बीज से, कल्याण के एक हरे-भरे वृक्ष तक।',
        scrollHint: 'बीज को बढ़ाने के लिए स्क्रॉल करें',
      },
      home: {
        aboutTitle: 'सेवा में जड़ें, समुदाय के साथ विकास',
        aboutText:
          'ऊर्जा हेल्थ केयर फाउंडेशन सुलभ, सम्मानजनक और निवारक स्वास्थ्य पहलों को पोषित करता है। मिट्टी में फैलती जड़ों की तरह, स्थायी सेहत विश्वास और निरंतर देखभाल से शुरू होती है।',
        visionTitle: 'दृष्टि (Vision)',
        visionText:
          'एक आशाजनक और सशक्त समाज जहाँ हर परिवार को सम्मानजनक निवारक देखभाल, सही स्वास्थ्य जागरूकता और स्वच्छ हरा-भरा वातावरण मिले।',
        missionTitle: 'ध्येय (Mission)',
        missionText:
          'स्वास्थ्य शिविर, जागरूकता संवाद, महिला व बाल कल्याण, हर्बल शिक्षा और देसी वृक्षारोपण को एक पारदर्शी व शांत मंच पर जोड़ना।',
        campsTitle: 'ग्रामीण एवं सामुदायिक स्वास्थ्य शिविर',
        campsText:
          'सुलभ जांच डेस्क, सहयोगी स्वयंसेवक और सम्मानजनक रेफरल मार्गदर्शन।',
        awarenessTitle: 'स्वास्थ्य जागरूकता',
        awarenessText:
          'स्वच्छता, पोषण, मौसमी देखभाल और मानसिक स्वास्थ्य पर सरल व उपयोगी संवाद।',
        womenTitle: 'महिला एवं बाल स्वास्थ्य',
        womenText:
          'मातृ स्वास्थ्य, किशोर सम्मान और प्रारंभिक बाल पोषण पर केंद्रित सुरक्षात्मक पहल।',
        herbalTitle: 'आयुर्वेदिक / हर्बल जागरूकता',
        herbalText:
          'आधुनिक निवारक देखभाल के साथ तुलसी, नीम और एलोवेरा की संतुलित जानकारी।',
        plantationTitle: 'स्वास्थ्य के लिए वृक्षारोपण',
        plantationText:
          'स्वच्छ हवा, छायादार स्थान और समुदाय द्वारा देखभाल किए जाने वाले देसी पौधे।',
        campaignsTitle: 'नमूना अभियान',
        campaignsSubtitle:
          'यह कार्ड दर्शाते हैं कि बैकएंड जुड़ने पर अभियान कैसे दिखेंगे। सभी आंकड़े प्लेसहोल्डर हैं।',
        transparencyTitle: 'खुली और पारदर्शी संस्था',
        transparencyText:
          'सभी प्रमाणपत्र, पंजीकरण और वार्षिक रिपोर्ट यहाँ सार्वजनिक रहेंगी। सत्यापित फाइलें अपलोड होने तक प्लेसहोल्डर दिखाए गए हैं।',
        donateTitle: 'इस बीज को आगे बढ़ने में सहयोग दें',
        donateText:
          'दान प्रवाह देखने के लिए नीचे कोई नमूना राशि चुनें। इस डेमो साइट पर कोई वास्तविक भुगतान नहीं होता।',
      },
      footer: {
        quickLinks: 'एक्सप्लोर करें',
        programs: 'हमारे कार्य',
        connect: 'जुड़ें',
        disclaimer:
          'केवल फ्रंट-एंड डेमो। लॉन्च से पहले [Registration No.] और [Phone] जैसे प्लेसहोल्डर बदलें।',
        rights: 'ऊर्जा हेल्थ केयर फाउंडेशन। सभी प्लेसहोल्डर विवरण सत्यापन के अधीन।',
      },
      common: {
        language: 'English',
        loadingSeed: 'बीज अंकुरित हो रहा है...',
        reducedMotionNote: 'रिड्यूस्ड मोशन सक्रिय: शांत स्थिर दृश्य दिखाए जा रहे हैं।',
        noWebGLNote: '2D इलस्ट्रेटेड दृश्य सक्रिय (WebGL उपलब्ध नहीं)।',
        whatsappLabel: 'व्हाट्सऐप पर बात करें',
      },
    },
  },
};

i18n.use(initReactI18next).init({
  resources,
  lng: 'en',
  fallbackLng: 'en',
  interpolation: {
    escapeValue: false,
  },
});

export default i18n;
