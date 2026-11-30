import businessData from '../data/business.json';
import inventoryData from '../data/inventory.json';
import faqData from '../data/faqs.json';
import guidesData from '../data/guides.json';
import { Vehicle } from '../types/vehicle';
import { BuyingGuide, FaqItem } from '../types/seo';

export interface RouteSeoMeta {
  title: string;
  description: string;
  canonicalUrl: string;
  ogType: 'website' | 'product' | 'article';
  ogImage: string;
  structuredData: Record<string, unknown>[];
}

const SITE_URL = businessData.siteUrl.replace(/\/+$/, '');

export function getAutoDealerSchema(): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': ['AutoDealer', 'LocalBusiness'],
    name: 'MD Motors – The Best Used Car Mall in Nashik',
    alternateName: "MD Motors – The Car's Nation",
    description: businessData.description,
    telephone: '+91-7498265885',
    url: SITE_URL,
    logo: `${SITE_URL}${businessData.logos.lightBg}`,
    image: `${SITE_URL}/src/assets/images/hero_md_motors_showroom_clean_1795694237803.jpg`,
    priceRange: '₹₹',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Aurangabad Road, Nandur Naka',
      addressLocality: 'Nashik',
      addressRegion: 'Maharashtra',
      postalCode: '422003',
      addressCountry: 'IN',
    },
    areaServed: {
      '@type': 'City',
      name: 'Nashik',
    },
  };
}

export function getVehicleFaqs(vehicle: Vehicle): { question: string; answer: string }[] {
  const mileageFormatted = `${vehicle.kilometres.toLocaleString('en-IN')} km`;
  return [
    {
      question: `What is the service history and condition of this ${vehicle.year} ${vehicle.brand} ${vehicle.model} in Nashik?`,
      answer: `This ${vehicle.year} ${vehicle.brand} ${vehicle.model} (${vehicle.fuelType}, ${vehicle.transmission}) is a ${vehicle.ownership} vehicle with ${mileageFormatted} driven. ${vehicle.description}`,
    },
    {
      question: `Does MD Motors support MH15 RC transfer and used car finance/EMI for the ${vehicle.year} ${vehicle.brand} ${vehicle.model}?`,
      answer: `Yes. MD Motors assists Nashik buyers with end-to-end Maharashtra RTO / MH15 RC ownership transfer paperwork and guides eligible salaried or self-employed buyers on used car loan and EMI financing options based on down payment and tenure.`,
    },
    {
      question: `Where can I inspect and test drive this ${vehicle.year} ${vehicle.brand} ${vehicle.model} in Nashik?`,
      answer: `You can inspect and test drive this vehicle at MD Motors, Aurangabad Road, Nandur Naka, Nashik, Maharashtra 422003. Message or call +91 74982 65885 on WhatsApp to confirm live availability and book a test drive slot.`,
    },
  ];
}

export function getVehicleStructuredData(vehicle: Vehicle): Record<string, unknown>[] {
  const canonicalPath = `/cars/${vehicle.slug}/`;
  const canonicalUrl = `${SITE_URL}${canonicalPath}`;
  const ownersCount = vehicle.ownership.includes('1st') || vehicle.ownership.toLowerCase().includes('single')
    ? 1
    : 2;
  const faqs = getVehicleFaqs(vehicle);

  const vehicleSchema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': ['Vehicle', 'Car', 'Product'],
    name: `${vehicle.year} ${vehicle.brand} ${vehicle.model} ${vehicle.variant}`,
    description: vehicle.description,
    brand: {
      '@type': 'Brand',
      name: vehicle.brand,
    },
    model: vehicle.model,
    vehicleModelDate: String(vehicle.year),
    fuelType: vehicle.fuelType,
    vehicleTransmission: vehicle.transmission,
    bodyType: vehicle.bodyType,
    color: vehicle.color,
    numberOfPreviousOwners: ownersCount,
    mileageFromOdometer: {
      '@type': 'QuantitativeValue',
      value: vehicle.kilometres,
      unitCode: 'KMT',
    },
    itemCondition: 'https://schema.org/UsedCondition',
    image: vehicle.images.map((img) => `${SITE_URL}${img.src}`),
    url: canonicalUrl,
    offers: {
      '@type': 'Offer',
      price: vehicle.priceINR,
      priceCurrency: 'INR',
      availability:
        vehicle.feedAvailability === 'out_of_stock'
          ? 'https://schema.org/OutOfStock'
          : 'https://schema.org/InStock',
      itemCondition: 'https://schema.org/UsedCondition',
      url: canonicalUrl,
      seller: {
        '@type': 'AutoDealer',
        name: 'MD Motors – The Best Used Car Mall in Nashik',
        telephone: '+91-7498265885',
      },
    },
  };

  const faqSchema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };

  return [vehicleSchema, faqSchema];
}

export function getRouteSeoMeta(pathname: string, originOverride?: string): RouteSeoMeta {
  const origin = (originOverride || SITE_URL).replace(/\/+$/, '');
  const cleanPath = pathname === '/' ? '/' : pathname.replace(/\/+$/, '');

  const makeUrl = (p: string) => `${origin}${p}`;
  const defaultImage = makeUrl('/src/assets/images/hero_md_motors_showroom_clean_1795694237803.jpg');
  const dealerSchema = getAutoDealerSchema();

  if (cleanPath === '/') {
    return {
      title: 'MD Motors Nashik | Best Used Car Showroom & Second Hand Cars in Nashik',
      description:
        'Buy certified second hand cars in Nashik at MD Motors, Aurangabad Road, Nandur Naka. Inspected 1st-owner hatchbacks, sedans & SUVs with verified service history. Call +91 74982 65885.',
      canonicalUrl: makeUrl('/'),
      ogType: 'website',
      ogImage: defaultImage,
      structuredData: [dealerSchema],
    };
  }

  if (cleanPath === '/inventory') {
    return {
      title: 'Used Cars for Sale in Nashik | Second Hand Hatchbacks & SUVs – MD Motors',
      description:
        'Browse live stock of used diesel & petrol cars for sale in Nashik at MD Motors. Compare prices, verified kilometers, 1st-owner history & book a test drive.',
      canonicalUrl: makeUrl('/inventory'),
      ogType: 'website',
      ogImage: defaultImage,
      structuredData: [dealerSchema],
    };
  }

  if (cleanPath === '/about') {
    return {
      title: 'About MD Motors Nashik | Trusted Pre-Owned Car Dealer on Aurangabad Road',
      description:
        'Learn why Nashik car buyers trust MD Motors at Nandur Naka for transparent pricing, RC transfer support, car finance/EMI assistance, and inspected used vehicles.',
      canonicalUrl: makeUrl('/about'),
      ogType: 'website',
      ogImage: makeUrl('/src/assets/images/showroom_inspection_clean_1795694237087.jpg'),
      structuredData: [dealerSchema],
    };
  }

  if (cleanPath === '/contact') {
    return {
      title: 'Contact MD Motors Nashik | Showroom Address, Map & Test Drive Booking',
      description:
        'Visit MD Motors at Aurangabad Road, Nandur Naka, Nashik 422003 or WhatsApp +91 74982 65885 to book a test drive or check live used car availability.',
      canonicalUrl: makeUrl('/contact'),
      ogType: 'website',
      ogImage: defaultImage,
      structuredData: [dealerSchema],
    };
  }

  if (cleanPath === '/faq') {
    const faqs = faqData.faqs as FaqItem[];
    return {
      title: faqData.title,
      description: faqData.description,
      canonicalUrl: makeUrl('/faq'),
      ogType: 'website',
      ogImage: defaultImage,
      structuredData: [
        dealerSchema,
        {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: faqs.map((f) => ({
            '@type': 'Question',
            name: f.question,
            acceptedAnswer: {
              '@type': 'Answer',
              text: f.answer,
            },
          })),
        },
      ],
    };
  }

  if (cleanPath === '/guides') {
    return {
      title: 'Used Car Buying Guides for Nashik | MH15 RC Transfer & Comparisons – MD Motors',
      description:
        'Practical Nashik car buying guides covering MH15 RTO RC transfer, best used diesel cars under ₹7 lakhs, and top used SUVs under ₹12 lakhs at MD Motors.',
      canonicalUrl: makeUrl('/guides'),
      ogType: 'website',
      ogImage: defaultImage,
      structuredData: [dealerSchema],
    };
  }

  if (cleanPath.startsWith('/guides/')) {
    const slug = cleanPath.replace('/guides/', '');
    const guide = (guidesData.guides as BuyingGuide[]).find((g) => g.slug === slug);
    if (guide) {
      const guideUrl = makeUrl(`/guides/${guide.slug}`);
      return {
        title: guide.metaTitle || `${guide.title} | MD Motors Nashik`,
        description: guide.metaDescription,
        canonicalUrl: guideUrl,
        ogType: 'article',
        ogImage: defaultImage,
        structuredData: [
          dealerSchema,
          {
            '@context': 'https://schema.org',
            '@type': 'Article',
            headline: guide.title,
            description: guide.metaDescription,
            datePublished: guide.publishedDate,
            dateModified: guide.publishedDate,
            author: {
              '@type': 'Organization',
              name: 'MD Motors – The Best Used Car Mall in Nashik',
            },
            publisher: {
              '@type': 'Organization',
              name: 'MD Motors – The Best Used Car Mall in Nashik',
              logo: {
                '@type': 'ImageObject',
                url: `${SITE_URL}${businessData.logos.lightBg}`,
              },
            },
            mainEntityOfPage: guideUrl,
          },
          {
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: guide.faqs.map((f) => ({
              '@type': 'Question',
              name: f.question,
              acceptedAnswer: {
                '@type': 'Answer',
                text: f.answer,
              },
            })),
          },
        ],
      };
    }
  }

  if (cleanPath.startsWith('/cars/')) {
    const slug = cleanPath.replace('/cars/', '');
    const vehicle = (inventoryData.vehicles as Vehicle[]).find((v) => v.slug === slug);
    if (vehicle) {
      const mileageStr = `${vehicle.kilometres.toLocaleString('en-IN')} km`;
      return {
        title: `Used ${vehicle.year} ${vehicle.brand} ${vehicle.model} ${vehicle.fuelType} in Nashik | Price & Specs – MD Motors`,
        description: `Buy ${vehicle.year} ${vehicle.brand} ${vehicle.model} (${vehicle.fuelType}, ${vehicle.transmission}) in Nashik at MD Motors. ${vehicle.ownership}, ${mileageStr}, verified condition. Offer price ${vehicle.priceDisplay}. Book test drive on WhatsApp.`,
        canonicalUrl: makeUrl(`/cars/${vehicle.slug}/`),
        ogType: 'product',
        ogImage: makeUrl(vehicle.images[0]?.src ?? '/assets/aistudio/black-bg-logo_0caab726.png'),
        structuredData: [dealerSchema, ...getVehicleStructuredData(vehicle)],
      };
    }
  }

  if (cleanPath === '/feed-schema') {
    return {
      title: 'Product Feed Export Schema | MD Motors Nashik',
      description:
        'Live vehicle feed preview and JSON export for MD Motors Nashik showroom inventory.',
      canonicalUrl: makeUrl('/feed-schema'),
      ogType: 'website',
      ogImage: defaultImage,
      structuredData: [dealerSchema],
    };
  }

  return {
    title: 'MD Motors Nashik | Best Used Car Showroom & Second Hand Cars in Nashik',
    description:
      'Buy certified second hand cars in Nashik at MD Motors, Aurangabad Road, Nandur Naka.',
    canonicalUrl: makeUrl('/'),
    ogType: 'website',
    ogImage: defaultImage,
    structuredData: [dealerSchema],
  };
}
