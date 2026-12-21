import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

interface SEOProps {
  title?: string;
  description?: string;
  keywords?: string[];
  image?: string;
  imageAlt?: string;
  type?: 'website' | 'profile' | 'article';
  noIndex?: boolean;
  structuredData?: Record<string, unknown>;
}

const DEFAULT_TITLE = 'Ayub Alam | Senior Full-Stack Software Engineer';
const DEFAULT_DESC =
  'Senior Full-Stack Engineer with 5+ years shipping scalable Flutter, React 19, Tauri, and Node.js systems across mobile, desktop, and web.';
const DEFAULT_KEYWORDS = [
  'Ayub Alam',
  'Senior Software Engineer',
  'Full-Stack Developer',
  'Flutter Developer',
  'React 19',
  'Tauri',
  'Node.js',
  'TypeScript',
  'SQLite',
  'Distributed Systems',
  'Bengaluru',
  'Nepal',
];
const PRIMARY_ORIGIN = 'https://ayub.pages.dev';
const KNOWN_ORIGINS = [PRIMARY_ORIGIN, 'https://ayubalam.com.np'];

const ROUTE_LABELS: Record<string, string> = {
  '/about': 'About',
  '/projects': 'Projects',
  '/experience': 'Experience',
  '/skills': 'Skills & Stack',
  '/education': 'Education',
  '/contact': 'Contact',
};

export function SEO({
  title,
  description = DEFAULT_DESC,
  keywords = DEFAULT_KEYWORDS,
  image,
  imageAlt = 'Ayub Alam - Senior Full-Stack Software Engineer',
  type = 'website',
  noIndex = false,
  structuredData,
}: SEOProps) {
  const { pathname } = useLocation();
  const fullTitle = title ? `${title} | Ayub Alam` : DEFAULT_TITLE;

  const runtimeOrigin =
    typeof window !== 'undefined' && window.location.origin
      ? window.location.origin
      : PRIMARY_ORIGIN;

  // Use primary canonical domain when deployed on either official mirror to consolidate SEO authority
  const canonicalOrigin = KNOWN_ORIGINS.includes(runtimeOrigin)
    ? PRIMARY_ORIGIN
    : runtimeOrigin;

  const normalizedPath = pathname === '/' ? '/' : pathname.replace(/\/+$/, '');
  const canonicalUrl = `${canonicalOrigin}${normalizedPath}`;
  const resolvedImage = image || `${canonicalOrigin}/og-image.png`;

  useEffect(() => {
    document.documentElement.lang = 'en';
    document.title = fullTitle;

    const setMeta = (attrName: string, attrVal: string, content: string) => {
      let element = document.querySelector(`meta[${attrName}="${attrVal}"]`);
      if (!element) {
        element = document.createElement('meta');
        element.setAttribute(attrName, attrVal);
        document.head.appendChild(element);
      }
      element.setAttribute('content', content);
    };

    const removeMeta = (attrName: string, attrVal: string) => {
      const element = document.querySelector(`meta[${attrName}="${attrVal}"]`);
      if (element) element.remove();
    };

    // 1. Standard Search Meta
    setMeta('name', 'description', description);
    setMeta('name', 'keywords', keywords.join(', '));
    const robotsValue = noIndex
      ? 'noindex, nofollow'
      : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';
    setMeta('name', 'robots', robotsValue);
    setMeta('name', 'googlebot', robotsValue);

    // 2. Open Graph (LinkedIn, Facebook, Slack, Discord, iMessage)
    setMeta('property', 'og:title', fullTitle);
    setMeta('property', 'og:description', description);
    setMeta('property', 'og:url', canonicalUrl);
    setMeta('property', 'og:type', type);
    setMeta('property', 'og:image', resolvedImage);
    setMeta('property', 'og:image:secure_url', resolvedImage);
    setMeta('property', 'og:image:type', 'image/png');
    setMeta('property', 'og:image:width', '1200');
    setMeta('property', 'og:image:height', '630');
    setMeta('property', 'og:image:alt', imageAlt);
    setMeta('property', 'og:site_name', 'Ayub Alam Portfolio');
    setMeta('property', 'og:locale', 'en_US');

    if (type === 'profile') {
      setMeta('property', 'profile:first_name', 'Ayub');
      setMeta('property', 'profile:last_name', 'Alam');
      setMeta('property', 'profile:username', 'alamayub');
    } else {
      removeMeta('property', 'profile:first_name');
      removeMeta('property', 'profile:last_name');
      removeMeta('property', 'profile:username');
    }

    // 3. Twitter / X Cards
    setMeta('name', 'twitter:card', 'summary_large_image');
    setMeta('name', 'twitter:title', fullTitle);
    setMeta('name', 'twitter:description', description);
    setMeta('name', 'twitter:url', canonicalUrl);
    setMeta('name', 'twitter:image', resolvedImage);
    setMeta('name', 'twitter:image:alt', imageAlt);
    setMeta('name', 'twitter:site', '@alamayub85');
    setMeta('name', 'twitter:creator', '@alamayub85');

    // 4. Canonical Link Tag (omit on noindex routes)
    const canonicalLink = document.querySelector('link[rel="canonical"]');
    if (noIndex) {
      if (canonicalLink) canonicalLink.remove();
    } else if (canonicalLink) {
      canonicalLink.setAttribute('href', canonicalUrl);
    } else {
      const link = document.createElement('link');
      link.setAttribute('rel', 'canonical');
      link.setAttribute('href', canonicalUrl);
      document.head.appendChild(link);
    }

    // 5. Dynamic Page-Level Structured Data + BreadcrumbList JSON-LD
    const scriptId = 'page-specific-jsonld';
    let scriptTag = document.getElementById(scriptId) as HTMLScriptElement | null;

    if (noIndex) {
      if (scriptTag) scriptTag.remove();
      return;
    }

    const graphItems: Record<string, unknown>[] = [];
    if (structuredData) {
      graphItems.push(structuredData);
    }

    if (normalizedPath !== '/' && ROUTE_LABELS[normalizedPath]) {
      graphItems.push({
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: `${canonicalOrigin}/`,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: ROUTE_LABELS[normalizedPath],
            item: canonicalUrl,
          },
        ],
      });
    }

    if (graphItems.length > 0) {
      if (!scriptTag) {
        scriptTag = document.createElement('script');
        scriptTag.id = scriptId;
        scriptTag.type = 'application/ld+json';
        document.head.appendChild(scriptTag);
      }
      scriptTag.text = JSON.stringify(
        graphItems.length === 1
          ? graphItems[0]
          : {
              '@context': 'https://schema.org',
              '@graph': graphItems,
            }
      );
    } else if (scriptTag) {
      scriptTag.remove();
    }
  }, [
    fullTitle,
    description,
    canonicalUrl,
    keywords,
    resolvedImage,
    imageAlt,
    type,
    noIndex,
    structuredData,
    normalizedPath,
    canonicalOrigin,
  ]);

  return null;
}
