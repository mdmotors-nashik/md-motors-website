import businessData from '../data/business.json';
import { BusinessConfig } from '../types/vehicle';

export const business: BusinessConfig = businessData;

export function getWhatsAppUrl(message?: string): string {
  const defaultMsg =
    'Hello MD Motors, I am interested in exploring pre-owned cars at your Nashik showroom.';
  const text = encodeURIComponent(message || defaultMsg);
  return `https://wa.me/${business.contact.whatsappNumber}?text=${text}`;
}

export function getVehicleWhatsAppUrl(vehicleTitle: string, year: number, isDemoSample: boolean): string {
  const prefix = isDemoSample ? 'regarding the sample listing' : 'regarding';
  const msg = `Hello MD Motors Nashik, I would like to enquire ${prefix} "${year} ${vehicleTitle}" and check current showroom availability.`;
  return getWhatsAppUrl(msg);
}

export function getPhoneHref(): string {
  return `tel:${business.contact.phoneHref}`;
}

export function getGoogleMapsDirectionsUrl(): string {
  return `https://www.google.com/maps/search/?api=1&query=${business.contact.googleMapsQuery}`;
}

export function getGoogleMapsEmbedUrl(): string {
  return `https://maps.google.com/maps?q=${business.contact.googleMapsEmbedQuery}&t=&z=15&ie=UTF8&iwloc=&output=embed`;
}

export function formatKilometres(km: number): string {
  return `${km.toLocaleString('en-IN')} km`;
}

export function getVehiclePublicPath(slug: string): string {
  return `/cars/${slug}/`;
}
