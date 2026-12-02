import { PRODUCT_REFERENCES } from './product-selection';

type JsonLd = Record<string, unknown>;

const supplier = {
  '@type': 'Organization',
  name: 'ARCLIFT Equipment Co., Ltd.',
  email: 'leelogly120@gmail.com',
  telephone: '+86 15515922444',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Xinxiang',
    addressRegion: 'Henan',
    addressCountry: 'CN',
  },
};

const brand = { '@type': 'Brand', name: 'ARCLIFT' };

const CATEGORY_MAP: Record<string, string> = {
  'crawler-roll-forming-lifts': 'Crawler High-Altitude Roof Panel Roll Former Lift Platform',
  'truck-mounted-roll-forming-lifts': 'Truck-Mounted High-Altitude Roof Panel Roll Former Lift Platform',
  'crawler-ceiling-platforms': 'Crawler Large-Deck Reverse Ceiling Work Platform',
  'roll-forming-machines': 'Roof Panel & Standing-Seam Roll Forming Machine',
};

export function catalogProductJsonLd(slug: string): JsonLd | undefined {
  const ref = PRODUCT_REFERENCES.find(item => item.slug === slug);
  if (!ref) return undefined;

  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: ref.headline,
    model: ref.model,
    sku: ref.model,
    description: `${ref.headline}. ${ref.cardSummary}. ${ref.scopeStatement}`,
    brand,
    manufacturer: supplier,
    image: ref.gallery.map(img => `https://www.arclifteq.com${img.src}`),
    url: `https://www.arclifteq.com/products/${ref.slug}/`,
    category: CATEGORY_MAP[ref.familyId] ?? 'High-Altitude Roll Forming Lift Equipment',
    additionalProperty: ref.catalogSpecs.map(row => ({
      '@type': 'PropertyValue',
      name: row.field,
      value: row.value,
    })),
  };
}
