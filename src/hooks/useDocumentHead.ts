import { useEffect } from 'react';
import { brandConfig } from '../config/brand';

export interface DocumentHeadOptions {
  title?: string;
  description?: string;
  ogImage?: string;
  canonicalPath?: string;
  jsonLd?: Record<string, any>;
}

export function useDocumentHead({
  title,
  description,
  ogImage,
  canonicalPath = '',
  jsonLd,
}: DocumentHeadOptions) {
  useEffect(() => {
    const defaultTitle = `${brandConfig.name} | Architectural Design & Custom Homes Chicagoland`;
    const finalTitle = title ? `${title} | ${brandConfig.name}` : defaultTitle;
    document.title = finalTitle;

    const defaultDesc = "Local custom home building, architectural design, renovation and remodeling serving Chicagoland, Western Suburbs, and the North Shore.";
    const finalDesc = description || defaultDesc;

    // Meta description
    let metaDesc = document.querySelector('meta[name="description"]');
    if (!metaDesc) {
      metaDesc = document.createElement('meta');
      metaDesc.setAttribute('name', 'description');
      document.head.appendChild(metaDesc);
    }
    metaDesc.setAttribute('content', finalDesc);

    // Canonical link
    const canonicalUrl = `${brandConfig.siteUrl}${canonicalPath.startsWith('/') ? canonicalPath : `/${canonicalPath}`}`;
    let linkCanonical = document.querySelector('link[rel="canonical"]');
    if (!linkCanonical) {
      linkCanonical = document.createElement('link');
      linkCanonical.setAttribute('rel', 'canonical');
      document.head.appendChild(linkCanonical);
    }
    linkCanonical.setAttribute('href', canonicalUrl);

    // Open Graph meta tags
    const ogTags: Record<string, string> = {
      'og:title': finalTitle,
      'og:description': finalDesc,
      'og:url': canonicalUrl,
      'og:type': 'website',
      'og:site_name': brandConfig.name,
      ...(ogImage ? { 'og:image': ogImage } : {}),
    };

    Object.entries(ogTags).forEach(([property, content]) => {
      let ogMeta = document.querySelector(`meta[property="${property}"]`);
      if (!ogMeta) {
        ogMeta = document.createElement('meta');
        ogMeta.setAttribute('property', property);
        document.head.appendChild(ogMeta);
      }
      ogMeta.setAttribute('content', content);
    });

    // JSON-LD LocalBusiness Structured Data
    const localBusinessLd = {
      '@context': 'https://schema.org',
      '@type': 'HomeAndConstructionBusiness',
      name: brandConfig.name,
      url: brandConfig.siteUrl,
      ...(brandConfig.phone ? { telephone: brandConfig.phone } : {}),
      ...(brandConfig.email ? { email: brandConfig.email } : {}),
      ...(brandConfig.address ? {
        address: {
          '@type': 'PostalAddress',
          streetAddress: brandConfig.address,
          addressRegion: 'IL',
          addressCountry: 'US',
        },
      } : {}),
      areaServed: brandConfig.serviceAreas.map((area) => ({
        '@type': 'City',
        name: area,
        containedInPlace: { '@type': 'State', name: 'Illinois' },
      })),
      priceRange: '$$$$',
      ...(jsonLd || {}),
    };

    let scriptLd = document.getElementById('json-ld-localbusiness');
    if (!scriptLd) {
      scriptLd = document.createElement('script');
      scriptLd.setAttribute('type', 'application/ld+json');
      scriptLd.setAttribute('id', 'json-ld-localbusiness');
      document.head.appendChild(scriptLd);
    }
    scriptLd.textContent = JSON.stringify(localBusinessLd);
  }, [title, description, ogImage, canonicalPath, jsonLd]);
}
