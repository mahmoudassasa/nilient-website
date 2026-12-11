import { createContext, useContext, useEffect, ReactNode } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Language, translations } from '../i18n/translations';

interface LanguageContextType {
  lang: Language;
  t: typeof translations['en'];
  toggleLang: () => void;
}

const LanguageContext = createContext<LanguageContextType | null>(null);

const LANG_KEY = 'nilient-lang';
const SITE = 'https://nilient.com';

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertLink(rel: string, href: string, hreflang?: string) {
  const selector = hreflang
    ? `link[rel="${rel}"][hreflang="${hreflang}"]`
    : `link[rel="${rel}"]`;
  let el = document.head.querySelector(selector) as HTMLLinkElement | null;
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    if (hreflang) el.setAttribute('hreflang', hreflang);
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const location = useLocation();
  const navigate = useNavigate();

  const lang: Language = location.pathname.startsWith('/ar') ? 'ar' : 'en';
  const t = translations[lang];

  // Restore the persisted language choice when landing on '/'.
  useEffect(() => {
    if (location.pathname === '/') {
      try {
        if (localStorage.getItem(LANG_KEY) === 'ar') {
          navigate('/ar', { replace: true });
        }
      } catch {
        // storage unavailable; stay on current route
      }
    }
  }, [location.pathname, navigate]);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = t.dir;
    document.body.className = t.fontClass;
    try {
      localStorage.setItem(LANG_KEY, lang);
    } catch {
      // ignore
    }

    const isRoutina = location.pathname.includes('/apps/routina');
    const pageMeta = isRoutina ? t.routinaPage.meta : t.meta;
    const base = lang === 'ar' ? `${SITE}/ar` : SITE;
    const url = isRoutina ? `${base}/apps/routina` : `${base}/`;
    const enUrl = isRoutina ? `${SITE}/apps/routina` : `${SITE}/`;
    const arUrl = isRoutina ? `${SITE}/ar/apps/routina` : `${SITE}/ar`;

    document.title = pageMeta.title;
    upsertMeta('name', 'description', pageMeta.description);
    upsertMeta('property', 'og:title', pageMeta.title);
    upsertMeta('property', 'og:description', pageMeta.description);
    upsertMeta('property', 'og:url', url);
    upsertMeta('property', 'og:locale', lang === 'ar' ? 'ar_EG' : 'en_US');
    upsertMeta('name', 'twitter:title', pageMeta.title);
    upsertMeta('name', 'twitter:description', pageMeta.description);
    upsertLink('canonical', url);
    upsertLink('alternate', enUrl, 'en');
    upsertLink('alternate', arUrl, 'ar');
    upsertLink('alternate', enUrl, 'x-default');

    // Page-scoped SoftwareApplication JSON-LD (Routina product page only).
    const ldId = 'routina-jsonld';
    const existingLd = document.getElementById(ldId);
    if (isRoutina) {
      const script = existingLd ?? document.createElement('script');
      script.id = ldId;
      script.type = 'application/ld+json';
      script.textContent = JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'SoftwareApplication',
        name: 'Routina',
        alternateName: 'Routina App',
        operatingSystem: 'Android',
        applicationCategory: 'Productivity',
        url,
        inLanguage: lang === 'ar' ? 'ar' : 'en',
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      });
      if (!existingLd) document.head.appendChild(script);
    } else if (existingLd) {
      existingLd.remove();
    }
  }, [lang, t, location.pathname]);

  // Cairo is loaded only on the Arabic route.
  useEffect(() => {
    const id = 'cairo-font';
    const existing = document.getElementById(id);
    if (lang === 'ar' && !existing) {
      const link = document.createElement('link');
      link.id = id;
      link.rel = 'stylesheet';
      link.href = 'https://fonts.googleapis.com/css2?family=Cairo:wght@400;500;600;700&display=swap';
      document.head.appendChild(link);
    } else if (lang !== 'ar' && existing) {
      existing.remove();
    }
  }, [lang]);

  const toggleLang = () => {
    const next: Language = lang === 'en' ? 'ar' : 'en';
    try {
      localStorage.setItem(LANG_KEY, next);
    } catch {
      // ignore
    }
    const suffix = location.pathname.includes('/apps/routina') ? '/apps/routina' : '';
    navigate(next === 'ar' ? `/ar${suffix}` : suffix || '/');
  };

  return (
    <LanguageContext.Provider value={{ lang, t, toggleLang }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLang() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLang must be used within LanguageProvider');
  return ctx;
}
