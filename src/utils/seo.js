const SITE_URL = 'https://www.jtown.id';
const DEFAULT_TITLE =
  'JTown Food & Entertainment Center Jatinegara | Kuliner, Padel Rooftop & EV Charging Jakarta Timur';
const DEFAULT_DESCRIPTION =
  "JTown Food & Entertainment Center di Jl. Raya Jatinegara Timur No. 60, Bali Mester, Jakarta Timur (eks Jatinegara X'tainment). Pusat kuliner & hangout terbuka dengan Yoshinoya, Solaria, Fore Coffee, Anytime Fitness 24 Jam, Padeleon Rooftop Padel, dan Ultra Fast EV Charging 240kW pertama di Jakarta Timur.";
const DEFAULT_IMAGE = `${SITE_URL}/BG-Homepage.jpeg`;

const upsertMeta = (selector, attrName, attrValue, content) => {
  if (!content) return;
  let el = document.head.querySelector(selector);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
};

const upsertCanonical = (href) => {
  let link = document.head.querySelector('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
};

export const toAbsoluteUrl = (pathOrUrl) => {
  if (!pathOrUrl) return DEFAULT_IMAGE;
  if (/^https?:\/\//i.test(pathOrUrl)) return pathOrUrl;
  const clean = pathOrUrl.startsWith('/') ? pathOrUrl : `/${pathOrUrl}`;
  return `${SITE_URL}${clean}`;
};

export const applyPageSeo = ({
  title = DEFAULT_TITLE,
  description = DEFAULT_DESCRIPTION,
  path = '/',
  image = DEFAULT_IMAGE,
  robots = 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
} = {}) => {
  const canonicalUrl = `${SITE_URL}${path === '/' ? '/' : path}`;
  const absoluteImage = toAbsoluteUrl(image);

  document.title = title;
  upsertCanonical(canonicalUrl);
  upsertMeta('meta[name="description"]', 'name', 'description', description);
  upsertMeta('meta[name="robots"]', 'name', 'robots', robots);

  upsertMeta('meta[property="og:title"]', 'property', 'og:title', title);
  upsertMeta('meta[property="og:description"]', 'property', 'og:description', description);
  upsertMeta('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
  upsertMeta('meta[property="og:image"]', 'property', 'og:image', absoluteImage);

  upsertMeta('meta[name="twitter:title"]', 'name', 'twitter:title', title);
  upsertMeta('meta[name="twitter:description"]', 'name', 'twitter:description', description);
  upsertMeta('meta[name="twitter:url"]', 'name', 'twitter:url', canonicalUrl);
  upsertMeta('meta[name="twitter:image"]', 'name', 'twitter:image', absoluteImage);
};

export const setDynamicJsonLd = (schemaObject) => {
  const id = 'jtown-dynamic-jsonld';
  let script = document.getElementById(id);
  if (!schemaObject) {
    script?.remove();
    return;
  }
  if (!script) {
    script = document.createElement('script');
    script.id = id;
    script.type = 'application/ld+json';
    document.head.appendChild(script);
  }
  script.textContent = JSON.stringify(schemaObject);
};

export const clearDynamicJsonLd = () => {
  document.getElementById('jtown-dynamic-jsonld')?.remove();
};
