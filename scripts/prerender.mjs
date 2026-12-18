import { readFileSync, mkdirSync, writeFileSync } from 'node:fs';

const ROOT = 'dist';
const TEMPLATE = readFileSync(`${ROOT}/index.html`, 'utf8');

const TITLE_TAG = '<title>Nilient — Modern Software Studio</title>';
const DESC_TAG = '<meta name="description" content="Nilient builds modern software, mobile experiences, and high-impact digital products with a developer-first, tech agency vibe." />';
const CANONICAL_TAG = '<link rel="canonical" href="https://nilient.com/" />';
const ALT_EN_TAG = '<link rel="alternate" hreflang="en" href="https://nilient.com/" />';
const ALT_AR_TAG = '<link rel="alternate" hreflang="ar" href="https://nilient.com/ar" />';
const ALT_X_TAG = '<link rel="alternate" hreflang="x-default" href="https://nilient.com/" />';
const OG_TITLE_TAG = '<meta property="og:title" content="Nilient Software Solutions" />';
const OG_DESC_TAG = '<meta property="og:description" content="Crafting world-class mobile apps that redefine digital experiences." />';
const OG_URL_TAG = '<meta property="og:url" content="https://nilient.com/" />';
const OG_IMAGE_TAG = '<meta property="og:image" content="https://nilient.com/og-image.jpg" />';
const OG_IMAGE_WIDTH_TAG = '<meta property="og:image:width" content="1200" />';
const OG_IMAGE_HEIGHT_TAG = '<meta property="og:image:height" content="630" />';
const OG_LOCALE_TAG = '<meta property="og:locale" content="en_US" />';
const TW_TITLE_TAG = '<meta name="twitter:title" content="Nilient Software Solutions" />';
const TW_DESC_TAG = '<meta name="twitter:description" content="Crafting world-class mobile apps that redefine digital experiences." />';
const TW_IMAGE_TAG = '<meta name="twitter:image" content="https://nilient.com/og-image.jpg" />';

function escRe(s) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}
function escRepl(s) {
  return s.replace(/\$/g, '$$$$');
}
function replaceTag(html, tag, value) {
  return html.replace(new RegExp(escRe(tag), 'g'), escRepl(value));
}

function softwareApplicationBlock(url) {
  return `        {
          "@type": "SoftwareApplication",
          "name": "Routina",
          "alternateName": "Routina App",
          "operatingSystem": "Android",
          "applicationCategory": "Productivity",
          "url": "${url}",
          "installUrl": "https://play.google.com/store/apps/details?id=com.routina.app",
          "image": "https://nilient.com/og-image.jpg",
          "publisher": { "@id": "https://nilient.com/#organization" },
          "offers": {
            "@type": "Offer",
            "price": "0",
            "priceCurrency": "USD"
          }
        }`;
}

const routes = [
  {
    out: 'apps/routina/index.html',
    lang: 'en',
    title: 'Routina: Habit Tracker — Free on Google Play',
    desc: 'Routina is a free habit tracker for Android with weekly progress charts, streaks, smart reminders and AI insights. Available in English and Arabic.',
    url: 'https://nilient.com/apps/routina/',
    locale: 'en_US',
    image: 'https://nilient.com/og-routina.png',
    alternates: { en: 'https://nilient.com/apps/routina/', ar: 'https://nilient.com/ar/apps/routina/', 'x-default': 'https://nilient.com/apps/routina/' },
    ld: true,
  },
  {
    out: 'ar/index.html',
    lang: 'ar',
    title: 'روتينا — تطبيق تتبع العادات من نيليينت',
    desc: 'روتينا تطبيق مجاني لتتبع العادات على أندرويد مع مخططات تقدم أسبوعية وسلاسل وتذكيرات ذكية ورؤى بالذكاء الاصطناعي. متوفر بالإنجليزية والعربية.',
    url: 'https://nilient.com/ar/',
    locale: 'ar_EG',
    image: 'https://nilient.com/og-image.jpg',
    alternates: { en: 'https://nilient.com/', ar: 'https://nilient.com/ar/', 'x-default': 'https://nilient.com/' },
    ld: false,
  },
  {
    out: 'ar/apps/routina/index.html',
    lang: 'ar',
    title: 'روتينا — تطبيق تتبع العادات من نيليينت',
    desc: 'روتينا تطبيق مجاني لتتبع العادات على أندرويد مع مخططات تقدم أسبوعية وسلاسل وتذكيرات ذكية ورؤى بالذكاء الاصطناعي. متوفر بالإنجليزية والعربية.',
    url: 'https://nilient.com/ar/apps/routina/',
    locale: 'ar_EG',
    image: 'https://nilient.com/og-routina.png',
    alternates: { en: 'https://nilient.com/apps/routina/', ar: 'https://nilient.com/ar/apps/routina/', 'x-default': 'https://nilient.com/apps/routina/' },
    ld: true,
  },
];

for (const route of routes) {
  let html = TEMPLATE;

  html = replaceTag(html, TITLE_TAG, `<title>${route.title}</title>`);
  html = replaceTag(html, DESC_TAG, `<meta name="description" content="${route.desc}" />`);
  html = replaceTag(html, CANONICAL_TAG, `<link rel="canonical" href="${route.url}" />`);
  html = replaceTag(html, ALT_EN_TAG, `<link rel="alternate" hreflang="en" href="${route.alternates.en}" />`);
  html = replaceTag(html, ALT_AR_TAG, `<link rel="alternate" hreflang="ar" href="${route.alternates.ar}" />`);
  html = replaceTag(html, ALT_X_TAG, `<link rel="alternate" hreflang="x-default" href="${route.alternates['x-default']}" />`);
  html = replaceTag(html, OG_TITLE_TAG, `<meta property="og:title" content="${route.title}" />`);
  html = replaceTag(html, OG_DESC_TAG, `<meta property="og:description" content="${route.desc}" />`);
  html = replaceTag(html, OG_URL_TAG, `<meta property="og:url" content="${route.url}" />`);
  html = replaceTag(html, OG_IMAGE_TAG, `<meta property="og:image" content="${route.image}" />`);
  html = replaceTag(html, OG_IMAGE_WIDTH_TAG, `<meta property="og:image:width" content="1200" />`);
  html = replaceTag(html, OG_IMAGE_HEIGHT_TAG, `<meta property="og:image:height" content="630" />`);
  html = replaceTag(html, OG_LOCALE_TAG, `<meta property="og:locale" content="${route.locale}" />`);
  html = replaceTag(html, TW_TITLE_TAG, `<meta name="twitter:title" content="${route.title}" />`);
  html = replaceTag(html, TW_DESC_TAG, `<meta name="twitter:description" content="${route.desc}" />`);
  html = replaceTag(html, TW_IMAGE_TAG, `<meta name="twitter:image" content="${route.image}" />`);

  if (route.lang === 'ar') {
    html = html.replace('<html lang="en">', '<html lang="ar" dir="rtl">');
  }

  if (route.ld) {
    html = html.replace('        }\n      ]', `        },\n${softwareApplicationBlock(route.url)}\n      ]`);
  }

  const outPath = `${ROOT}/${route.out}`;
  mkdirSync(outPath.substring(0, outPath.lastIndexOf('/')), { recursive: true });
  writeFileSync(outPath, html);
}
