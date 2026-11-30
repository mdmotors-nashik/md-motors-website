import businessData from '../data/business.json';
import inventoryData from '../data/inventory.json';
import { faqItems } from '../data/faq';
import { buyingGuides } from '../data/guides';
import { InventoryData, Vehicle } from '../types/vehicle';

const SITE_URL = 'https://mdmotors.aclclouds.online';
const inventory = inventoryData as InventoryData;

export interface RouteSeoData {
  title: string;
  description: string;
  canonicalUrl: string;
  ogImage: string;
  ogType: 'website' | 'product' | 'article';
  jsonLd: Record<string, unknown>[];
}

export function getAutoDealerSchema(): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': ['AutoDealer', 'LocalBusiness'],
    name: 'MD Motors – The Best Used Car Mall in Nashik',
    alternateName: 'MD Motors – The Car’s Nation',
    description: businessData.description,
    telephone: '+91-7498265885',
    url: SITE_URL,
    priceRange: '₹₹',
    logo: `${SITE_URL}${businessData.logos.lightBg}`,
    image: `${SITE_URL}/src/assets/images/hero_md_motors_showroom_clean_1795694237803.jpg`,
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

export function parseOwnersCount(ownership: string): number {
  const match = ownership.match(/\d+/);
  if (match) return Number(match[0]);
  if (ownership.toLowerCase().includes('single')) return 1;
  return 1;
}

export function getVehicleFaqs(vehicle: Vehicle) {
  return [
    {
      question: `What is the service history and mechanical condition of this ${vehicle.year} ${vehicle.brand} ${vehicle.model}?`,
      answer: `${vehicle.description} Every vehicle at MD Motors Nashik undergoes a thorough multi-point inspection prior to listing, and buyers can inspect service history and arrange an independent mechanic check at our showroom.`,
    },
    {
      question: `Are MH15 Nashik RTO RC transfer and used car loan / EMI available for this ${vehicle.brand} ${vehicle.model}?`,
      answer: `Yes. MD Motors assists with complete MH15 Nashik RTO ownership transfer (Form 29, Form 30, and KYC processing) as well as used car finance and flexible EMI options for eligible Nashik buyers.`,
    },
    {
      question: `How can I book a test drive for this ${vehicle.year} ${vehicle.brand} ${vehicle.model} at MD Motors Nandur Naka?`,
      answer: `Call or WhatsApp +91 74982 65885 to schedule a test drive at our showroom on Aurangabad Road, Nandur Naka, Nashik 422003.`,
    },
  ];
}

export function formatVehicleAlt(vehicle: Vehicle, angleCaption: string): string {
  return `${vehicle.year} ${vehicle.brand} ${vehicle.model} ${angleCaption} for sale at MD Motors Nashik`;
}

export function getRouteSeo(pathname: string, originOverride?: string): RouteSeoData {
  const origin = originOverride || SITE_URL;
  const cleanPath = pathname === '/' ? '/' : pathname.replace(/\/+$/, '');
  const autoDealer = getAutoDealerSchema();

  if (cleanPath === '/') {
    return {
      title: 'MD Motors Nashik | Best Used Car Showroom & Second Hand Cars in Nashik',
      description:
        'Buy certified second hand cars in Nashik at MD Motors, Aurangabad Road, Nandur Naka. Inspected 1st-owner hatchbacks, sedans & SUVs with verified service history. Call +91 74982 65885.',
      canonicalUrl: `${origin}/`,
      ogImage: `${origin}/src/assets/images/hero_md_motors_showroom_clean_1795694237803.jpg`,
      ogType: 'website',
      jsonLd: [autoDealer],
    };
  }

  if (cleanPath === '/inventory') {
    return {
      title: 'Used Cars for Sale in Nashik | Second Hand Hatchbacks & SUVs – MD Motors',
      description:
        'Browse live stock of used diesel & petrol cars for sale in Nashik at MD Motors. Compare prices, verified kilometers, 1st-owner history & book a test drive.',
      canonicalUrl: `${origin}/inventory`,
      ogImage: `${origin}${businessData.logos.darkBg}`,
      ogType: 'website',
      jsonLd: [autoDealer],
    };
  }

  if (cleanPath === '/about') {
    return {
      title: 'About MD Motors Nashik | Trusted Pre-Owned Car Dealer on Aurangabad Road',
      description:
        'Learn why Nashik car buyers trust MD Motors at Nandur Naka for transparent pricing, RC transfer support, car finance/EMI assistance, and inspected used vehicles.',
      canonicalUrl: `${origin}/about`,
      ogImage: `${origin}/src/assets/images/showroom_inspection_clean_1795694237087.jpg`,
      ogType: 'website',
      jsonLd: [autoDealer],
    };
  }

  if (cleanPath === '/contact') {
    return {
      title: 'Contact MD Motors Nashik | Showroom Address, Map & Test Drive Booking',
      description:
        'Visit MD Motors at Aurangabad Road, Nandur Naka, Nashik 422003 or WhatsApp +91 74982 65885 to book a test drive or check live used car availability.',
      canonicalUrl: `${origin}/contact`,
      ogImage: `${origin}${businessData.logos.darkBg}`,
      ogType: 'website',
      jsonLd: [autoDealer],
    };
  }

  if (cleanPath === '/faq') {
    return {
      title:
        'Frequently Asked Questions | Used Car Buying, Finance & MH15 RC Transfer – MD Motors Nashik',
      description:
        'Answers to common questions about buying inspected second hand cars in Nashik, MH15 RTO RC transfer, used car loans/EMI, car exchange, and test drives at MD Motors.',
      canonicalUrl: `${origin}/faq`,
      ogImage: `${origin}${businessData.logos.darkBg}`,
      ogType: 'website',
      jsonLd: [
        autoDealer,
        {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: faqItems.map((item) => ({
            '@type': 'Question',
            name: item.question,
            acceptedAnswer: {
              '@type': 'Answer',
              text: item.answer,
            },
          })),
        },
      ],
    };
  }

  if (cleanPath === '/guides') {
    return {
      title: 'Nashik Used Car Buying Guides & MH15 RTO Tips | MD Motors',
      description:
        'Local car buying guides for Nashik buyers: MH15 RC transfer checklist, best used diesel cars under ₹7 lakhs, and top used SUVs under ₹12 lakhs at MD Motors.',
      canonicalUrl: `${origin}/guides`,
      ogImage: `${origin}${businessData.logos.darkBg}`,
      ogType: 'website',
      jsonLd: [autoDealer],
    };
  }

  if (cleanPath.startsWith('/guides/')) {
    const slug = cleanPath.replace('/guides/', '');
    const guide = buyingGuides.find((g) => g.slug === slug);
    if (guide) {
      const canonicalUrl = `${origin}/guides/${guide.slug}`;
      return {
        title: guide.metaTitle,
        description: guide.metaDescription,
        canonicalUrl,
        ogImage: `${origin}${businessData.logos.darkBg}`,
        ogType: 'article',
        jsonLd: [
          autoDealer,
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
              url: SITE_URL,
            },
            publisher: {
              '@type': 'Organization',
              name: 'MD Motors – The Best Used Car Mall in Nashik',
              logo: {
                '@type': 'ImageObject',
                url: `${origin}${businessData.logos.lightBg}`,
              },
            },
            mainEntityOfPage: canonicalUrl,
          },
          {
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: guide.faqs.map((faq) => ({
              '@type': 'Question',
              name: faq.question,
              acceptedAnswer: {
                '@type': 'Answer',
                text: faq.answer,
              },
            })),
          },
        ],
      };
    }
  }

  if (cleanPath.startsWith('/cars/')) {
    const slug = cleanPath.replace('/cars/', '');
    const vehicle = inventory.vehicles.find((v) => v.slug === slug);
    if (vehicle) {
      const canonicalUrl = `${origin}/cars/${vehicle.slug}/`;
      const mileageFormatted = `${vehicle.kilometres.toLocaleString('en-IN')} km`;
      const vehicleFaqs = getVehicleFaqs(vehicle);

      return {
        title: `Used ${vehicle.year} ${vehicle.brand} ${vehicle.model} ${vehicle.fuelType} in Nashik | Price & Specs – MD Motors`,
        description: `Buy ${vehicle.year} ${vehicle.brand} ${vehicle.model} (${vehicle.fuelType}, ${vehicle.transmission}) in Nashik at MD Motors. ${vehicle.ownership}, ${mileageFormatted}, verified condition. Offer price ${vehicle.priceDisplay}. Book test drive on WhatsApp.`,
        canonicalUrl,
        ogImage: `${origin}${vehicle.images[0]?.src ?? businessData.logos.darkBg}`,
        ogType: 'product',
        jsonLd: [
          autoDealer,
          {
            '@context': 'https://schema.org',
            '@type': ['Vehicle', 'Car'],
            name: `${vehicle.year} ${vehicle.brand} ${vehicle.model} ${vehicle.fuelType}`,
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
            numberOfPreviousOwners: parseOwnersCount(vehicle.ownership),
            mileageFromOdometer: {
              '@type': 'QuantitativeValue',
              value: vehicle.kilometres,
              unitCode: 'KMT',
            },
            itemCondition: 'https://schema.org/UsedCondition',
            image: vehicle.images.map((img) => `${origin}${img.src}`),
            url: canonicalUrl,
            offers: {
              '@type': 'Offer',
              price: vehicle.priceINR,
              priceCurrency: 'INR',
              availability: 'https://schema.org/InStock',
              itemCondition: 'https://schema.org/UsedCondition',
              url: canonicalUrl,
              seller: {
                '@type': 'AutoDealer',
                name: 'MD Motors – The Best Used Car Mall in Nashik',
                telephone: '+91-7498265885',
              },
            },
          },
          {
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: vehicleFaqs.map((faq) => ({
              '@type': 'Question',
              name: faq.question,
              acceptedAnswer: {
                '@type': 'Answer',
                text: faq.answer,
              },
            })),
          },
        ],
      };
    }
  }

  return {
    title: 'MD Motors Nashik | Best Used Car Showroom & Second Hand Cars in Nashik',
    description:
      'Buy certified second hand cars in Nashik at MD Motors, Aurangabad Road, Nandur Naka.',
    canonicalUrl: `${origin}${cleanPath}`,
    ogImage: `${origin}${businessData.logos.darkBg}`,
    ogType: 'website',
    jsonLd: [autoDealer],
  };
}
