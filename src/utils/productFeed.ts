import inventoryData from '../data/inventory.json';
import businessData from '../data/business.json';
import { InventoryData, ProductFeedItem, Vehicle } from '../types/vehicle';

export const inventory: InventoryData = inventoryData as InventoryData;

export function buildProductFeed(baseUrl?: string): {
  generated_at: string;
  merchant: string;
  disclaimer: string;
  items: ProductFeedItem[];
} {
  const origin =
    baseUrl ||
    (typeof window !== 'undefined' ? window.location.origin : businessData.siteUrl);

  const items: ProductFeedItem[] = inventory.vehicles.map((vehicle: Vehicle) => ({
    id: vehicle.id,
    title: `${vehicle.year} ${vehicle.brand} ${vehicle.model} ${vehicle.variant}`,
    description: vehicle.description,
    link: `${origin}/cars/${vehicle.slug}/`,
    image_link: `${origin}${vehicle.images[0]?.src ?? ''}`,
    price: `${vehicle.priceINR} INR`,
    availability: vehicle.feedAvailability,
    brand: vehicle.brand,
    condition: vehicle.condition,
    vehicle_year: vehicle.year,
    mileage: `${vehicle.kilometres} km`,
    fuel_type: vehicle.fuelType.toLowerCase(),
    transmission: vehicle.transmission.toLowerCase(),
    vehicle_model: vehicle.model,
    is_demo_sample: vehicle.isDemoSample,
  }));

  return {
    generated_at: new Date().toISOString(),
    merchant: businessData.fullTitle,
    disclaimer:
      'Sample demonstration feed structure prepared for future ChatGPT Business Profile Products integration. Replace sample records in src/data/inventory.json with verified live stock before publishing.',
    items,
  };
}
