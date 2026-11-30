import { useEffect } from 'react';
import { business } from '../utils/links';

interface SeoHeadProps {
  title: string;
  description: string;
  canonicalPath: string;
  ogImage?: string;
  ogType?: 'website' | 'product' | 'article';
  structuredData?: Record<string, unknown> | Record<string, unknown>[];
}

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export default function SeoHead({
  title,
  description,
  canonicalPath,
  ogImage = business.logos.darkBg,
  ogType = 'website',
  structuredData,
}: SeoHeadProps) {
  useEffect(() => {
    const origin =
      typeof window !== 'undefined' && window.location.origin.startsWith('http')
        ? window.location.origin
        : business.siteUrl;
    const normalizedPath = canonicalPath.startsWith('/') ? canonicalPath : `/${canonicalPath}`;
    const fullUrl = `${origin}${normalizedPath}`;
    const fullImage = ogImage.startsWith('http') ? ogImage : `${origin}${ogImage}`;

    document.title = title;
    upsertMeta('name', 'description', description);
    upsertMeta('property', 'og:title', title);
    upsertMeta('property', 'og:description', description);
    upsertMeta('property', 'og:type', ogType);
    upsertMeta('property', 'og:url', fullUrl);
    upsertMeta('property', 'og:image', fullImage);
    upsertMeta('name', 'twitter:title', title);
    upsertMeta('name', 'twitter:description', description);
    upsertMeta('name', 'twitter:image', fullImage);

    let canonicalEl = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonicalEl) {
      canonicalEl = document.createElement('link');
      canonicalEl.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalEl);
    }
    canonicalEl.setAttribute('href', fullUrl);

    // Clear previously injected dynamic JSON-LD nodes
    document.querySelectorAll('script[data-mdm-jsonld="true"]').forEach((n) => n.remove());

    const schemas = structuredData
      ? Array.isArray(structuredData)
        ? structuredData
        : [structuredData]
      : [];

    schemas.forEach((schema, index) => {
      const script = document.createElement('script');
      script.id = `mdm-dynamic-jsonld-${index}`;
      script.setAttribute('data-mdm-jsonld', 'true');
      script.type = 'application/ld+json';
      script.textContent = JSON.stringify(schema);
      document.head.appendChild(script);
    });

    return () => {
      document.querySelectorAll('script[data-mdm-jsonld="true"]').forEach((n) => n.remove());
    };
  }, [title, description, canonicalPath, ogImage, ogType, structuredData]);

  return null;
}
